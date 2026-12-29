# Changed — Bundle Modifications Report (Part 086 / 100)

- **Updated at**: `2026-12-30T01:02 JST`
- **Part**: `86 / 100` (**374** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 085](part-085.md) · [Part 087 →](part-087.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (1279 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074)

#### 860. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7978` → after: `L8456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8456) · [Before (L7978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7978)

```diff
-             return null !== fZ && (null === Dg || fZ < Dg) && (Dg = fZ, (0, Ms.g)((0, Cs.b)((0, Qs.o)(fZ), (0, Cs.i)()))), fZ
+             return null !== bh && (null === xo || bh < xo) && (xo = bh, (0, IV.g)((0, TV.c)((0, xV.r)(bh), (0, TV.h)()))), bh
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7980` → after: `L8458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8458) · [Before (L7980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7980)

```diff
-             1 === fZ ? (0, ys.reportMemoryShed)(ZZ, QZ, cg) : console.warn(`${ON} wasm memory: shed again (${ZZ}): shed ${fZ}`, QZ.wasmMemoryShed)
+             1 === bh ? (0, ZV.reportMemoryShed)(hh, Bh, qn) : console.warn(`${xn} wasm memory: shed again (${hh}): shed ${bh}`, Bh.wasmMemoryShed)
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7982` → after: `L8460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8460) · [Before (L7982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7982)

```diff
-           const ZZ = (0, na.qb)(TZ),
+           const hh = (0, Kx.bb)(rh),
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7984` → after: `L8462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8462) · [Before (L7984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7984)

```diff
-               storedChunks: () => RZ.SF(),
+               storedChunks: () => Uh.YM(),
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7987-L7988` → after: `L8465-L8466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8465-L8466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8465-L8466) · [Before (L7987-L7988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7987-L7988)

```diff
-                 (0, Ny.c)(ZZ);
-                 const QZ = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.mY()) && void 0 !== fZ ? fZ : 0;
+                 (0, tv.e)(hh);
+                 const Bh = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.Fy()) && void 0 !== bh ? bh : 0;
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7991` → after: `L8469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8469) · [Before (L7991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7991)

```diff
-                   null !== aZ && (0, uZ.E)(aZ)
+                   null !== xh && (0, th.G)(xh)
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7997` → after: `L8475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8475) · [Before (L7997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7997)

```diff
-           sf.setFootprint(fZ), (0, xp.l)({
+           Ob.setFootprint(bh), (0, Bv.j)({
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8000` → after: `L8478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8478) · [Before (L8000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8000)

```diff
-               return null !== (ZZ = null === (QZ = fZ.last()) || void 0 === QZ ? void 0 : QZ.totalBytes) && void 0 !== ZZ ? ZZ : null
+               return null !== (hh = null === (Bh = bh.last()) || void 0 === Bh ? void 0 : Bh.totalBytes) && void 0 !== hh ? hh : null
```

#### 868. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8003` → after: `L8481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8481) · [Before (L8003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8003)

```diff
-           }), (0, os.h)("wasm", sf, Su)
+           }), (0, wV.m)("wasm", Ob, Ut)
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8006-L8008` → after: `L8484-L8486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8484-L8486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8484-L8486) · [Before (L8006-L8008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8006-L8008)

```diff
-         const [Gf, pf] = (0, gs.g)(), yf = (0, xp.d)();
-         XC = (0, Cs.l)((ZZ => {
-           const fZ = (0, Cs.n)(ZZ, (0, Cs.i)());
+         const [vb, Zb] = (0, oV.f)(), Rb = (0, Bv.e)();
+         UW = (0, TV.i)((hh => {
+           const bh = (0, TV.m)(hh, (0, TV.h)());
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8010` → after: `L8488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8488) · [Before (L8010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8010)

```diff
-           const QZ = (0, lp.h)(fZ, yf.distanceCeiling());
+           const Bh = (0, bv.f)(bh, Rb.distanceCeiling());
```

#### 871. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8015-L8020` → after: `L8493-L8498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8493-L8498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8493-L8498) · [Before (L8015-L8020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8015-L8020)

```diff
-         }), lZ.setAmbientOcclusion(!0 !== FZ.j.getItem("disableAmbientOcclusion")), lZ.setPoseLod(!0 !== FZ.j.getItem(YZ.ab)), lZ.setReleaseHiddenDayNight(function(ZZ, fZ, QZ) {
-           return null !== QZ && void 0 !== QZ ? QZ : "ios" === ZZ || "rust_webgl1" === fZ
-         }((0, us.pageOperatingSystem)(), (0, gy.C)(), (0, Jr.f)())), lZ.setDebugLog(pa.hb.Look, !0), lZ.setDebugLog(pa.hb.CameraSet, !0), (0, Ry.startLookDebug)("wasm", {
-           look: () => lZ.takeDebugLog(pa.hb.Look),
-           cameraSets: () => lZ.takeDebugLog(pa.hb.CameraSet)
-         }), (0, BQ.B)((() => lZ.takeDebugLog(pa.hb.Break))), (0, KG.l)("remesh") && (lZ.setDebugLog(pa.hb.Remesh, !0), vr((() => lZ.takeDebugLog(pa.hb.Remesh))));
+         }), Mh.setAmbientOcclusion(!0 !== Gh.e.getItem("disableAmbientOcclusion")), Mh.setPoseLod(!0 !== Gh.e.getItem(jh.gb)), Mh.setReleaseHiddenDayNight(function(hh, bh, Bh) {
+           return null !== Bh && void 0 !== Bh ? Bh : "ios" === hh || "rust_webgl1" === bh
+         }((0, fV.pageOperatingSystem)(), (0, fv.K)(), (0, NZ.f)())), Mh.setDebugLog(Vx.ab.Look, !0), Mh.setDebugLog(Vx.ab.CameraSet, !0), (0, kZ.startLookDebug)("wasm", {
+           look: () => Mh.takeDebugLog(Vx.ab.Look),
+           cameraSets: () => Mh.takeDebugLog(Vx.ab.CameraSet)
+         }), (0, MB.A)((() => Mh.takeDebugLog(Vx.ab.Break))), (0, nk.m)("remesh") && (Mh.setDebugLog(Vx.ab.Remesh, !0), LZ((() => Mh.takeDebugLog(Vx.ab.Remesh))));
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8023-L8025` → after: `L8501-L8503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8501-L8503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8501-L8503) · [Before (L8023-L8025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8023-L8025)

```diff
-             GZ = ZZ => FZ.j.getItem(ZZ);
-           sZ.sync(GZ, fZ), (0, oQ.fb)();
-           const pZ = (0, rZ.p)("customBindingsChanged", (() => {
+             kh = hh => Gh.e.getItem(hh);
+           Vh.sync(kh, bh), (0, fB.T)();
+           const Oh = (0, Zh.m)("customBindingsChanged", (() => {
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8028` → after: `L8506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8506) · [Before (L8028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8028)

```diff
-           (0, ks.k)(fZ);
+           (0, qV.n)(bh);
```

#### 874. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8030` → after: `L8508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8508) · [Before (L8030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8030)

```diff
-             NZ = (0, RQ.x)((() => {
+             Rh = (0, GB.r)((() => {
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8032` → after: `L8510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8510) · [Before (L8032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8032)

```diff
-               yZ.size > 0 && (0, Vs.k)() && !0 === (null === (ZZ = (0, Zf.h)()) || void 0 === ZZ ? void 0 : ZZ.localPlayerAlive()) && rZ.l.jI("usedKeyboard")
+               vh.size > 0 && (0, zV.r)() && !0 === (null === (hh = (0, hb.h)()) || void 0 === hh ? void 0 : hh.localPlayerAlive()) && Zh.i.OW("usedKeyboard")
```

#### 876. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8034` → after: `L8512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8512) · [Before (L8034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8034)

```diff
-             gZ = OG.b.heldSizer((() => (0, mQ.m)(ZZ))),
+             nh = Uk.d.heldSizer((() => (0, yB.p)(hh))),
```

#### 877. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8036` → after: `L8514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8514) · [Before (L8036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8036)

```diff
-               prevents: ZZ => sZ.prevents(ZZ) && !(0, Vs.z)(),
+               prevents: hh => Vh.prevents(hh) && !(0, zV.H)(),
```

#### 878. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8038` → after: `L8516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8516) · [Before (L8038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8038)

```diff
-                 sZ.moves(ZZ) && (yZ.add(ZZ), (0, Vs.k)() ? rZ.l.jI("usedKeyboard") : Ps.g && (0, Kf.k)(Kf.e.get("gameState")) && !(0, Vs.s)() && rZ.l.jI(uZ.cb))
+                 Vh.moves(hh) && (vh.add(hh), (0, zV.r)() ? Zh.i.OW("usedKeyboard") : FV.i && (0, Tb.i)(Tb.d.get("gameState")) && !(0, zV.u)() && Zh.i.OW(th.vb))
```

#### 879. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8047` → after: `L8525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8525) · [Before (L8047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8047)

```diff
-                 fp.n.measure(ZZ.getBoundingClientRect()), (0, FG.u)()
+                 OO.j.measure(hh.getBoundingClientRect()), (0, Ak.y)()
```

#### 880. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8051-L8053` → after: `L8529-L8531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8529-L8531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8529-L8531) · [Before (L8051-L8053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8051-L8053)

```diff
-                 const QZ = (0, mQ.q)(ZZ, fZ),
-                   aZ = OG.b.onRelease(fZ),
-                   sZ = YG.e.onRelease(fZ);
+                 const Bh = (0, yB.t)(hh, bh),
+                   xh = Uk.d.onRelease(bh),
+                   Vh = rk.c.onRelease(bh);
```

#### 881. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8058` → after: `L8536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8536) · [Before (L8058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8058)

```diff
-               coverHeld: () => YG.e.isHeld(),
+               coverHeld: () => rk.c.isHeld(),
```

#### 882. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8060` → after: `L8538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8538) · [Before (L8060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8060)

```diff
-                 fp.n.measure(ZZ.getBoundingClientRect())
+                 OO.j.measure(hh.getBoundingClientRect())
```

#### 883. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8063-L8064` → after: `L8541-L8542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8541-L8542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8541-L8542) · [Before (L8063-L8064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8063-L8064)

```diff
-               touchUiShown: () => Kf.e.get("isTouchScreen"),
-               ctrlCombosAreGames: Vs.k,
+               touchUiShown: () => Tb.d.get("isTouchScreen"),
+               ctrlCombosAreGames: zV.r,
```

#### 884. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8072` → after: `L8550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8550) · [Before (L8072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8072)

```diff
-             pZ(), NZ(), (0, ks.k)(null), CZ(), IZ()
+             Oh(), Rh(), (0, qV.n)(null), Wh(), oh()
```

#### 885. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8077` → after: `L8555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8555) · [Before (L8077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8077)

```diff
-           })), !oI && (0, yp.f)(ZZ, sZ) && (0, yp.e)((() => {
+           })), !so && (0, WO.e)(hh, Vh) && (0, WO.d)((() => {
```

#### 886. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8088-L8089` → after: `L8566-L8567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8566-L8567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8566-L8567) · [Before (L8088-L8089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8088-L8089)

```diff
-         IK = (0, Df.S)((() => {
-           "call" === (0, Df.n)() && lZ.crash(Pa.r, (0, Df.j)())
+         JT = (0, zb.J)((() => {
+           "call" === (0, zb.l)() && Mh.crash(Fx.t, (0, zb.j)())
```

#### 887. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8091` → after: `L8569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8569) · [Before (L8091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8091)

```diff
-         const gf = (0, Pa.N)(lZ.rings.worker, (() => {
+         const tb = (0, Fx.P)(Mh.rings.worker, (() => {
```

#### 888. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8101` → after: `L8579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8579) · [Before (L8101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8101)

```diff
-             module: (0, Df.t)(),
+             module: (0, zb.q)(),
```

#### 889. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8103` → after: `L8581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8581) · [Before (L8103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8103)

```diff
-               const fZ = (0, Zf.r)();
+               const bh = (0, hb.q)();
```

#### 890. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8133-L8134` → after: `L8611-L8612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8611-L8612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8611-L8612) · [Before (L8133-L8134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8133-L8134)

```diff
-                   site: Pa.C,
-                   error: new Error(`a world-gen worker's load failed (${ZZ}): ${GZ}`),
+                   site: Fx.D,
+                   error: new Error(`a world-gen worker's load failed (${hh}): ${kh}`),
```

#### 891. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8149-L8150` → after: `L8627-L8628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8627-L8628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8627-L8628) · [Before (L8149-L8150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8149-L8150)

```diff
-                     build: (0, Ip.h)(),
-                     ageMs: (0, Ks.J)()
+                     build: (0, fO.i)(),
+                     ageMs: (0, HV.H)()
```

#### 892. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8160` → after: `L8638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8638) · [Before (L8160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8160)

```diff
-               (0, ys.reportWorkerStartTimeout)(Pa.C, ZZ, cg)
+               (0, ZV.reportWorkerStartTimeout)(Fx.D, hh, qn)
```

#### 893. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8175` → after: `L8653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8653) · [Before (L8175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8175)

```diff
-                 ZZ.rings.worker.writeWorkerRecord(QZ, aZ, sZ, 0, GZ, pZ) || ZZ.crash(Pa.C, `a world-gen record of kind ${aZ} did not fit the worker-in ring`)
+                 hh.rings.worker.writeWorkerRecord(Bh, xh, Vh, 0, kh, Oh) || hh.crash(Fx.D, `a world-gen record of kind ${xh} did not fit the worker-in ring`)
```

#### 894. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8181` → after: `L8659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8659) · [Before (L8181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8181)

```diff
-             module: (0, Df.t)(),
+             module: (0, zb.q)(),
```

#### 895. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8185` → after: `L8663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8663) · [Before (L8185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8185)

```diff
-               }, fZ] = await Promise.all([QZ.e(58).then((() => QZ(55982))), Promise.resolve().then((() => QZ(116))).then((ZZ => {
+               }, bh] = await Promise.all([Bh.e(59).then((() => Bh(56109))), Promise.resolve().then((() => Bh(87))).then((hh => {
```

#### 896. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8193-L8194` → after: `L8671-L8672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8671-L8672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8671-L8672) · [Before (L8193-L8194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8193-L8194)

```diff
-                 count: (0, IQ.c)(fZ),
-                 maxKeptLightStates: fZ || (0, gQ.m)() ? 1 : void 0
+                 count: (0, ZB.e)(bh),
+                 maxKeptLightStates: bh || (0, vB.l)() ? 1 : void 0
```

#### 897. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8198-L8199` → after: `L8676-L8677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8676-L8677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8676-L8677) · [Before (L8198-L8199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8198-L8199)

```diff
-               (0, FG.s)(), Fu(ZZ, (() => {
-                 ZZ.rings.worker.writeWorkerRecord(QZ, aZ, sZ, GZ, pZ, yZ) || ZZ.crash(Pa.n, `a meshing record of kind ${aZ} did not fit the worker-in ring`)
+               (0, Ak.x)(), Hf(hh, (() => {
+                 hh.rings.worker.writeWorkerRecord(Bh, xh, Vh, kh, Oh, vh) || hh.crash(Fx.p, `a meshing record of kind ${xh} did not fit the worker-in ring`)
```

#### 898. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8203` → after: `L8681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8681) · [Before (L8203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8203)

```diff
-               (0, ys.reportWorkerLost)(Pa.n, ZZ, cg)
+               (0, ZV.reportWorkerLost)(Fx.p, hh, qn)
```

#### 899. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8209` → after: `L8687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8687) · [Before (L8209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8209)

```diff
-               (0, ys.reportWorkerStartTimeout)(Pa.n, ZZ, cg)
+               (0, ZV.reportWorkerStartTimeout)(Fx.p, hh, qn)
```

#### 900. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8221` → after: `L8699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8699) · [Before (L8221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8221)

```diff
-                 ZZ.crash(Pa.n, void 0 === QZ ? fZ : new Error(fZ, {
+                 hh.crash(Fx.p, void 0 === Bh ? bh : new Error(bh, {
```

#### 901. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8226` → after: `L8704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8704) · [Before (L8226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8226)

```diff
-                 site: Pa.n,
+                 site: Fx.p,
```

#### 902. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8232` → after: `L8710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8710) · [Before (L8232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8232)

```diff
-         const vf = (0, mp.k)(yQ.clientSideServerUrls.staticUrl, {
+         const fb = (0, hv.s)(VB.clientSideServerUrls.staticUrl, {
```

#### 903. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8243` → after: `L8721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8721) · [Before (L8243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8243)

```diff
-               return null !== (fZ = null === (QZ = tv()) || void 0 === QZ ? void 0 : QZ.modelUrl(ZZ)) && void 0 !== fZ ? fZ : null
+               return null !== (bh = null === (Bh = ht()) || void 0 === Bh ? void 0 : Bh.modelUrl(hh)) && void 0 !== bh ? bh : null
```

#### 904. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8249` → after: `L8727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8727) · [Before (L8249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8249)

```diff
-               return null !== (aZ = null === (sZ = fZ()) || void 0 === sZ ? void 0 : sZ.drawnUrl(QZ)) && void 0 !== aZ ? aZ : ZZ.url(QZ)
+               return null !== (xh = null === (Vh = bh()) || void 0 === Vh ? void 0 : Vh.drawnUrl(Bh)) && void 0 !== xh ? xh : hh.url(Bh)
```

#### 905. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8251` → after: `L8729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8729) · [Before (L8251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8251)

```diff
-             return (0, Fp.i)((0, tp.j)(aZ), QZ)
+             return (0, MO.n)((0, cO.n)(xh), Bh)
```

#### 906. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8254-L8255` → after: `L8732-L8733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8732-L8733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8732-L8733) · [Before (L8254-L8255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8254-L8255)

```diff
-           zf = new tp.d(uf, (ZZ => {
-             console.warn(`${ON} image ${ZZ.key.kind}:${ZZ.key.index}:${ZZ.key.word} failed`, ZZ.error)
+           mb = new cO.f(Xb, (hh => {
+             console.warn(`${xn} image ${hh.key.kind}:${hh.key.index}:${hh.key.word} failed`, hh.error)
```

#### 907. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8260` → after: `L8738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8738) · [Before (L8260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8260)

```diff
-           void 0 === fZ ? console.warn(`${ON} ${ZZ}`) : Hv(ZZ, fZ)
+           void 0 === bh ? console.warn(`${xn} ${hh}`) : Bt(hh, bh)
```

#### 908. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8262` → after: `L8740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8740) · [Before (L8262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8262)

```diff
-         const hf = new Op.g(vf, function(ZZ, fZ) {
+         const wb = new AO.i(fb, function(hh, bh) {
```

#### 909. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8285` → after: `L8763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8763) · [Before (L8285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8285)

```diff
-             yZ = QZ.e(60).then((() => QZ(55989))).then((ZZ => {
+             vh = Bh.e(61).then((() => Bh(56115))).then((hh => {
```

#### 910. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8298-L8299` → after: `L8776-L8777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8776-L8777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8776-L8777) · [Before (L8298-L8299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8298-L8299)

```diff
-             return null !== (aZ = null === QZ || void 0 === QZ ? void 0 : QZ.build(ZZ, fZ)) && void 0 !== aZ ? aZ : (0, wp.q)(ZZ, "the model workers did not load")
-           })).then((ZZ => null !== GZ && (0, wp.h)(ZZ) ? GZ.then((() => ZZ)) : ZZ))
+             return null !== (xh = null === Bh || void 0 === Bh ? void 0 : Bh.build(hh, bh)) && void 0 !== xh ? xh : (0, xv.t)(hh, "the model workers did not load")
+           })).then((hh => null !== kh && (0, xv.j)(hh) ? kh.then((() => hh)) : hh))
```

#### 911. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8317` → after: `L8795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8795) · [Before (L8317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8317)

```diff
-             console.warn(`${ON} the texture pack's model file ${ZZ} failed: the shipped one loads`, fZ)
+             console.warn(`${xn} the texture pack's model file ${hh} failed: the shipped one loads`, bh)
```

#### 912. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8321-L8322` → after: `L8799-L8800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8799-L8800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8799-L8800) · [Before (L8321-L8322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8321-L8322)

```diff
-         const of = new Up.g(lZ);
-         ng = of, of.swap((ZZ => {
+         const lb = new GO.h(Mh);
+         Fn = lb, lb.swap((hh => {
```

#### 913. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8330` → after: `L8808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8808) · [Before (L8330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8330)

```diff
-             site: Pa.B,
+             site: Fx.A,
```

#### 914. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8337` → after: `L8815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8815) · [Before (L8337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8337)

```diff
-           null !== ZZ && (ZZ || lZ.isStopped || console.warn(`${ON} the core refused the terrain textures: terrain draws untextured`), yI(lZ))
+           null !== hh && (hh || Mh.isStopped || console.warn(`${xn} the core refused the terrain textures: terrain draws untextured`), io(Mh))
```

#### 915. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8340` → after: `L8818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8818) · [Before (L8340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8340)

```diff
-           console.warn(`${ON} ${ZZ}`, ...void 0 === fZ ? [] : [fZ])
+           console.warn(`${xn} ${hh}`, ...void 0 === bh ? [] : [bh])
```

#### 916. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8350` → after: `L8828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8828) · [Before (L8350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8350)

```diff
-               gZ = !0, null === (ZZ = NZ) || void 0 === ZZ || ZZ(), null === (fZ = yZ) || void 0 === fZ || fZ(), Tp.e.setSettled(null), null !== bg && AK.clear(bg)
+               nh = !0, null === (hh = Rh) || void 0 === hh || hh(), null === (bh = vh) || void 0 === bh || bh(), EO.b.setSettled(null), null !== zn && GT.clear(zn)
```

#### 917. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8354` → after: `L8832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8832) · [Before (L8354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8354)

```diff
-             null !== NZ && Promise.all([QZ.e(298), QZ.e(63)]).then((() => QZ(55953))).then((QZ => {
+             null !== Rh && Promise.all([Bh.e(300), Bh.e(64)]).then((() => Bh(56078))).then((Bh => {
```

#### 918. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8368` → after: `L8846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8846) · [Before (L8368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8368)

```diff
-                   (0, Fp.g)(sZ), pZ.feed((() => async function(ZZ) {
+                   (0, MO.m)(Vh), Oh.feed((() => async function(hh) {
```

#### 919. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8371-L8372` → after: `L8849-L8850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8849-L8850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8849-L8850) · [Before (L8371-L8372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8371-L8372)

```diff
-                   }(KZ.assets))), (0, Yp.m)(KZ.files()), GZ.refresh().then((ZZ => {
-                     null !== ZZ && console.info(`${ON} texture pack models: ${ZZ.resent} of ${ZZ.delivered} files written again, ${ZZ.refetched} refetched`)
+                   }(Th.assets))), (0, UO.n)(Th.files()), kh.refresh().then((hh => {
+                     null !== hh && console.info(`${xn} texture pack models: ${hh.resent} of ${hh.delivered} files written again, ${hh.refetched} refetched`)
```

#### 920. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8377` → after: `L8855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8855) · [Before (L8377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8377)

```diff
-                   (Tp.e.setSettled({
+                   (EO.b.setSettled({
```

#### 921. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8381` → after: `L8859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8859) · [Before (L8381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8381)

```diff
-                     const aZ = null === ZZ.gameSource && (0, rs.f)(ZZ.pack);
+                     const xh = null === hh.gameSource && (0, RV.h)(hh.pack);
```

#### 922. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8383` → after: `L8861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8861) · [Before (L8383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8383)

```diff
-                     const sZ = (0, ps.h)(fZ.error),
+                     const Vh = (0, vV.j)(bh.error),
```

#### 923. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8385` → after: `L8863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8863) · [Before (L8385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8385)

```diff
-                     rZ.l.jI(ps.e, {
+                     Zh.i.OW(vV.c, {
```

#### 924. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8393` → after: `L8871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8871) · [Before (L8393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8393)

```diff
-                       fZ && ZZ && console.info(`${ON} the texture pack's animations are in (${Object.keys(ZZ).length} files)`)
+                       bh && hh && console.info(`${xn} the texture pack's animations are in (${Object.keys(hh).length} files)`)
```

#### 925. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8398` → after: `L8876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8876) · [Before (L8398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8398)

```diff
-                   Tp.e.setSettled(null)
+                   EO.b.setSettled(null)
```

#### 926. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8401` → after: `L8879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8879) · [Before (L8401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8401)

```diff
-                 maxTextureSize: () => Promise.resolve((0, na.ac)(document.createElement("canvas")))
+                 maxTextureSize: () => Promise.resolve((0, Kx.Sb)(document.createElement("canvas")))
```

#### 927. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8405` → after: `L8883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8883) · [Before (L8405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8405)

```diff
-               console.warn(`${ON} the texture pack's terrain didn't load: the built atlas stays`, ZZ)
+               console.warn(`${xn} the texture pack's terrain didn't load: the built atlas stays`, hh)
```

#### 928. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8408` → after: `L8886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8886) · [Before (L8408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8408)

```diff
-         }(lZ, of, vZ, zf, hf, nf);
+         }(Mh, lb, Hh, mb, wb, Cb);
```

#### 929. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8413-L8414` → after: `L8891-L8892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8891-L8892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8891-L8892) · [Before (L8413-L8414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8413-L8414)

```diff
-             (0, GQ.b)().then((ZZ => {
-               lZ.setTextureLayers(ZZ) || lZ.isStopped || (console.warn(`${ON} the core refused the texture names: textured Boxes draw textureNotFound`), Jf())
+             (0, BB.c)().then((hh => {
+               Mh.setTextureLayers(hh) || Mh.isStopped || (console.warn(`${xn} the core refused the texture names: textured Boxes draw textureNotFound`), ib())
```

#### 930. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8422` → after: `L8900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8900) · [Before (L8422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8422)

```diff
-                 console.warn(`${ON} the texture names didn't load, so textured Boxes draw textureNotFound`, fZ), Jf()
+                 console.warn(`${xn} the texture names didn't load, so textured Boxes draw textureNotFound`, bh), ib()
```

#### 931. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8432-L8433` → after: `L8910-L8911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8910-L8911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8910-L8911) · [Before (L8432-L8433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8432-L8433)

```diff
-             const yZ = (0, na.qb)(QZ);
-             if (null === yZ) return ZZ.crash(TN, new Error(`this ${aZ} build has no openRenderer`)), !1;
+             const vh = (0, Kx.bb)(Bh);
+             if (null === vh) return hh.crash(kn, new Error(`this ${xh} build has no openRenderer`)), !1;
```

#### 932. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8435` → after: `L8913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8913) · [Before (L8435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8435)

```diff
-             KC = yZ, (0, JQ.f)(yZ);
+             JW = vh, (0, KB.e)(vh);
```

#### 933. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8438-L8439` → after: `L8916-L8917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8916-L8917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8916-L8917) · [Before (L8438-L8439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8438-L8439)

```diff
-               const pZ = null !== (NZ = null === (gZ = ug) || void 0 === gZ ? void 0 : gZ.pagePreviews()) && void 0 !== NZ ? NZ : null,
-                 KZ = null !== (IZ = null === (CZ = ug) || void 0 === CZ ? void 0 : CZ.previewModule(QZ)) && void 0 !== IZ ? IZ : null;
+               const Oh = null !== (Rh = null === (nh = Jn) || void 0 === nh ? void 0 : nh.pagePreviews()) && void 0 !== Rh ? Rh : null,
+                 Th = null !== (oh = null === (Wh = Jn) || void 0 === Wh ? void 0 : Wh.previewModule(Bh)) && void 0 !== oh ? oh : null;
```

#### 934. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8441-L8443` → after: `L8919-L8921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8919-L8921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8919-L8921) · [Before (L8441-L8443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8441-L8443)

```diff
-                 null === pZ || void 0 === pZ || pZ.endSession(!1), rZ = (0, mQ.f)().sampleCount, await (0, na.l)(fZ, yZ, GZ, dv, rZ, await sZ), uQ.b.noteOpened();
-                 const ZZ = (0, na.A)(QZ);
-                 null === ZZ && console.warn(`${ON} this ${aZ} build has no image registry: sky and model images won't show`), (0, Pp.g)(ZZ)
+                 null === Oh || void 0 === Oh || Oh.endSession(!1), Zh = (0, yB.f)().sampleCount, await (0, Kx.g)(bh, vh, kh, EH, Zh, await Vh), WB.e.noteOpened();
+                 const hh = (0, Kx.x)(Bh);
+                 null === hh && console.warn(`${xn} this ${xh} build has no image registry: sky and model images won't show`), (0, eO.i)(hh)
```

#### 935. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8445-L8446` → after: `L8923-L8924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8923-L8924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8923-L8924) · [Before (L8445-L8446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8445-L8446)

```diff
-                 (0, gy.f)() && await (0, Cf.f)();
-                 const QZ = (0, gy.F)();
+                 (0, fv.d)() && await (0, Wb.g)();
+                 const Bh = (0, fv.N)();
```

#### 936. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8448-L8449` → after: `L8926-L8927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8926-L8927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8926-L8927) · [Before (L8448-L8449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8448-L8449)

```diff
-                   const fZ = (0, ca.h)(yZ),
-                     aZ = `${QZ.why}${void 0===fZ?"":` (${fZ.message})`}`;
+                   const bh = (0, lx.k)(vh),
+                     xh = `${Bh.why}${void 0===bh?"":` (${bh.message})`}`;
```

#### 937. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8452` → after: `L8930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8930) · [Before (L8452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8452)

```diff
-                 rZ = await pZ.bindSession(KZ, fZ, (async ZZ => (0, na.O)(yZ, TN, GZ, ZZ, dv, await sZ)))
+                 Zh = await Oh.bindSession(Th, bh, (async hh => (0, Kx.G)(vh, kn, kh, hh, EH, await Vh)))
```

#### 938. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8455-L8459` → after: `L8933-L8939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8933-L8939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8933-L8939) · [Before (L8455-L8459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8455-L8459)

```diff
-               return function(ZZ) {
-                 if (!QK || !(0, Ja.j)(ZZ) || (0, gy.f)()) return !1;
-                 if (!(0, wf.l)()) return wf.v && (ZZ.message += Lv), !1;
-                 return (0, wf.A)(), (0, ys.reportGlOpenReload)(ZZ.message), ev(), Mv(`the renderer couldn't open (${ZZ.message})`), !0
-               }(xf) || ZZ.crash(TN, xf), !1
+               return (0, wx.k)(Eb) && !(0, fv.d)() && (0, ZV.noteGlOpenFailure)("webgl1" === xh ? "webgl" : "webgl2", (0, yB.f)().sampleCount > 1),
+                 function(hh) {
+                   if (!lT || !(0, wx.o)(hh) || (0, fv.d)()) return !1;
+                   if (!(0, Ub.i)()) return Ub.r && (hh.message += rH), !1;
+                   (0, Ub.v)(), (0, wx.k)(hh) && (0, mx.i)();
+                   return (0, ZV.reportGlOpenReload)(hh.message), UH(), AH(`the renderer couldn't open (${hh.message})`), !0
+                 }(Eb) ? !1 : (hh.crash(kn, Eb), !1)
```

#### 939. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8473` → after: `L8953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8953) · [Before (L8473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8473)

```diff
-                   return null !== (ZZ = sZ.call(QZ)) && void 0 !== ZZ ? ZZ : null
+                   return null !== (hh = Vh.call(Bh)) && void 0 !== hh ? hh : null
```

#### 940. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8477` → after: `L8957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8957) · [Before (L8477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8477)

```diff
-             })(fZ, rZ), JC = rZ, rC = !0;
+             })(bh, Zh), zW = Zh, (0, Fv.h)(Zh), QW = !0;
```

#### 941. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8479` → after: `L8959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8959) · [Before (L8479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8479)

```diff
-             return gC.boundAtMs = null !== (pZ = (0, gy.H)()) && void 0 !== pZ ? pZ : KZ, uI = KZ, gC.indirectHangs = (0, gy.z)(), gC.restoresSkipped = (0, gy.L)(), console.info(`${ON} ${aZ} renderer bound at ${Math.round(KZ)} ms`), !ZZ.isStopped
+             return pW.boundAtMs = null !== (Oh = (0, fv.R)()) && void 0 !== Oh ? Oh : Th, ao = Th, pW.indirectHangs = (0, fv.B)(), pW.restoresSkipped = (0, fv.Y)(), console.info(`${xn} ${xh} renderer bound at ${Math.round(Th)} ms`), !hh.isStopped
```

#### 942. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8481` → after: `L8961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8961) · [Before (L8481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8481)

```diff
-         QI = "webgl" === vZ ? (0, Py.e)(TZ) : null;
+         Xo = "webgl" === Hh ? (0, Gv.f)(rh) : null;
```

#### 943. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8483` → after: `L8963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8963) · [Before (L8483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8483)

```diff
-         null !== Af && (0, Uy.e)((() => Af.PJ()));
+         null !== pb && (0, yv.k)((() => pb.Jm()));
```

#### 944. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8485` → after: `L8965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8965) · [Before (L8485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8485)

```diff
-           console.warn(`${ON} WebGL2's ${oZ} look did not load: a join asks again`, ZZ)
+           console.warn(`${xn} WebGL2's ${mh} look did not load: a join asks again`, hh)
```

#### 945. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8487-L8489` → after: `L8967-L8969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8967-L8969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8967-L8969) · [Before (L8487-L8489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8487-L8489)

```diff
-         null !== vZ && null !== cZ && (AC = new LG(cZ, JZ !== nZ, {
-           runMid: ZZ => rK || oI ? pa.jc.Refused : lZ.renderMid(ZZ),
-           midRefusal: ZZ => rK || oI ? gI : lZ.midRefusal(ZZ),
+         null !== Hh && null !== Qh && (jW = new ak(Qh, wh, {
+           runMid: hh => pT || so ? Vx.bc.Refused : Mh.renderMid(hh),
+           midRefusal: hh => pT || so ? Lo : Mh.midRefusal(hh),
```

#### 946. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8494` → after: `L8974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8974) · [Before (L8494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8494)

```diff
-           (0, Rf.r)(vZ);
+           (0, Gb.o)(Hh);
```

#### 947. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8499` → after: `L8979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8979) · [Before (L8499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8499)

```diff
-               uC: QZ,
+               iW: Bh,
```

#### 948. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8501` → after: `L8981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8981) · [Before (L8501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8501)

```diff
-                 (0, ks.s)(pa.Ub.Resize, 0, ZZ / QZ, fZ / QZ, (0, ks.h)(QZ))
+                 (0, qV.w)(Vx.Kb.Resize, 0, hh / Bh, bh / Bh, (0, qV.j)(Bh))
```

#### 949. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8504-L8505` → after: `L8984-L8985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8984-L8985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8984-L8985) · [Before (L8504-L8505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8504-L8505)

```diff
-                 const fZ = (0, mQ.m)(ZZ);
-                 null !== fZ && (0, ks.s)(pa.Ub.Resize, 0, fZ.cssWidth, fZ.cssHeight, (0, ks.h)(fZ.renderScale))
+                 const bh = (0, yB.p)(hh);
+                 null !== bh && (0, qV.w)(Vx.Kb.Resize, 0, bh.cssWidth, bh.cssHeight, (0, qV.j)(bh.renderScale))
```

#### 950. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8512` → after: `L8992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8992) · [Before (L8512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8512)

```diff
-           NC = ZZ, QZ.e(284).then((() => QZ(39653))).then((fZ => {
+           LW = hh, Bh.e(286).then((() => Bh(39579))).then((bh => {
```

#### 951. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8518` → after: `L8998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8998) · [Before (L8518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8518)

```diff
-             console.warn(`${ON} the developer tools didn't load: no captures this session`, ZZ)
+             console.warn(`${xn} the developer tools didn't load: no captures this session`, hh)
```

#### 952. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8520` → after: `L9000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9000) · [Before (L8520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8520)

```diff
-           const fZ = "webgpu" === vZ && null !== (Lf = null === KZ || void 0 === KZ || null === (ef = KZ.adapter) || void 0 === ef ? void 0 : ef.vendor) && void 0 !== Lf ? Lf : null;
+           const bh = "webgpu" === Hh && null !== (db = null === Th || void 0 === Th || null === (Ib = Th.adapter) || void 0 === Ib ? void 0 : Ib.vendor) && void 0 !== db ? db : null;
```

#### 953. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8525` → after: `L9005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9005) · [Before (L8525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8525)

```diff
-             fallbackReason: null !== (Mf = null === KZ || void 0 === KZ ? void 0 : KZ.reason) && void 0 !== Mf ? Mf : null,
+             fallbackReason: null !== (Jb = null === Th || void 0 === Th ? void 0 : Th.reason) && void 0 !== Jb ? Jb : null,
```

#### 954. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8529` → after: `L9009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9009) · [Before (L8529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8529)

```diff
-             (0, FG.E)(vZ, JZ, fZ)
+             (0, Ak.J)(Hh, lh, bh)
```

#### 955. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8531` → after: `L9011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9011) · [Before (L8531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8531)

```diff
-             (0, FG.F)("start", xf), console.error(`${ON} the quality steps didn't start`, xf)
+             (0, Ak.K)("start", Eb), console.error(`${xn} the quality steps didn't start`, Eb)
```

#### 956. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8538` → after: `L9018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9018) · [Before (L8538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8538)

```diff
-         df && console.warn(`${ON} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
+         ab && console.warn(`${xn} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
```

#### 957. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8541` → after: `L9021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9021) · [Before (L8541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8541)

```diff
-           const sZ = null !== (aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.reason) && void 0 !== aZ ? aZ : "none";
+           const Vh = null !== (xh = null === hh || void 0 === hh ? void 0 : hh.reason) && void 0 !== xh ? xh : "none";
```

#### 958. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8555-L8556` → after: `L9035-L9036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9035-L9036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9035-L9036) · [Before (L8555-L8556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8555-L8556)

```diff
-         }(KZ, (0, qQ.k)(), (0, hQ.b)());
-         if ((0, KG.l)("webgpuloss")) {
+         }(Th, (0, TB.m)(), (0, tB.c)());
+         if ((0, nk.m)("webgpuloss")) {
```

#### 959. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8560-L8561` → after: `L9040-L9041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9040-L9041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9040-L9041) · [Before (L8560-L8561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8560-L8561)

```diff
-             reason: null !== (tf = null === KZ || void 0 === KZ ? void 0 : KZ.reason) && void 0 !== tf ? tf : null,
-             source: null !== (Pf = null === KZ || void 0 === KZ ? void 0 : KZ.source) && void 0 !== Pf ? Pf : null,
+             reason: null !== (Fb = null === Th || void 0 === Th ? void 0 : Th.reason) && void 0 !== Fb ? Fb : null,
+             source: null !== (sb = null === Th || void 0 === Th ? void 0 : Th.source) && void 0 !== sb ? sb : null,
```

#### 960. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8569-L8571` → after: `L9049-L9051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9049-L9051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9049-L9051) · [Before (L8569-L8571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8569-L8571)

```diff
-         const Uf = "webgpu" === vZ || "webgl" === vZ && (Hy.d || (0, iy.n)());
-         if (fI = (0, If.f)(Uf ? lZ : null, Uf && null !== (pZ = null === (yZ = ug) || void 0 === yZ ? void 0 : yZ.pagePreviews().VK) && void 0 !== pZ ? pZ : null, Ef, Hv, KZ, Uf ? QI : null), rK) return null;
-         if (sf.reserveAtJoin((0, dp.j)(null !== jZ && void 0 !== jZ ? jZ : Qs.f)), lZ.isStopped) return null;
+         const qb = "webgpu" === Hh || "webgl" === Hh && (ev.g || (0, jv.m)());
+         if (fo = (0, ob.f)(qb ? Mh : null, qb && null !== (Oh = null === (vh = Jn) || void 0 === vh ? void 0 : vh.pagePreviews().oH) && void 0 !== Oh ? Oh : null, gb, Bt, Th, qb ? Xo : null), pT) return null;
+         if (Ob.reserveAtJoin((0, qO.g)(null !== bb && void 0 !== bb ? bb : xV.l)), Mh.isStopped) return null;
```

#### 961. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8573` → after: `L9053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9053) · [Before (L8573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8573)

```diff
-             const ZZ = (0, Xy.h)();
+             const hh = (0, qv.l)();
```

#### 962. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8589` → after: `L9069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9069) · [Before (L8589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8589)

```diff
-                 if (nI++, DC.animationFrame(CI, "paced", aK), lZ.writePendingInput(), (0, RQ.e)(ZZ, fu), Fv(!1, ZZ), null !== bC) try {
+                 if (qo++, vT.animationFrame(Io, "paced", CT), Mh.writePendingInput(), (0, GB.g)(hh, lt), nt(!1, hh), null !== DW) try {
```

#### 963. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8596` → after: `L9076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9076) · [Before (L8596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8596)

```diff
-               Zu(lZ, aK, "budget", !0, "animationFrame") && (DC.animationFrame(CI, lZ.lastFrameKind, aK), (0, nQ.f)(lZ.lastFrameKind) && hu() && (0, RQ.e)(ZZ, fu), Fv(aK && xC, ZZ), BC.frame(lZ.lastFrameKind, aK && hu(), ZZ), ZK.frame(lZ.lastFrameKind, aK && hu()), (0, nQ.b)(lZ.l … [truncated]
+               wt(Mh, CT, "budget", !0, "animationFrame") && (vT.animationFrame(Io, Mh.lastFrameKind, CT), (0, XB.k)(Mh.lastFrameKind) && ct() && (0, GB.g)(hh, lt), nt(CT && tT, hh), KT.frame(Mh.lastFrameKind, CT && ct(), hh), mT.frame(Mh.lastFrameKind, CT && ct()), (0, XB.d)(Mh.l … [truncated]
```

#### 964. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8602-L8610` → after: `L9079-L9080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9079-L9080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9079-L9080) · [Before (L8602-L8610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8602-L8610)

```diff
-         ! function(ZZ, fZ) {
-           return function(ZZ, fZ, QZ) {
-             return "after_answer" === QZ && ZZ && "webgpu" !== fZ
-           }(ZZ, fZ, aQ.c.wasm_boot_after_matchmake_v1)
-         }(QK, vZ) ? Yf(): (0, fQ.j)(rg).then((() => {
-           rK || lZ.isStopped || Yf()
-         }));
-         0 === vK && function(ZZ) {
-           if (ZZ.has("inputLog") && (0, Zp.h)((ZZ => {
+         requestAnimationFrame(jb), Mh.warmBeforeJoin((0, XO.c)(null), mO.e.Home), 0 === NT && function(hh) {
+           if (hh.has("inputLog") && (0, kO.i)((hh => {
```

#### 965. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8616` → after: `L9086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9086) · [Before (L8616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8616)

```diff
-               console.info(`${Qp} input ${fZ} ${QZ?"down":"up"} press ${aZ} at ${performance.now().toFixed(1)}`)
+               console.info(`${vO} input ${bh} ${Bh?"down":"up"} press ${xh} at ${performance.now().toFixed(1)}`)
```

#### 966. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8640` → after: `L9110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9110) · [Before (L8640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8640)

```diff
-         (fZ(cg), eg(null !== ZZ), null !== ZZ ? (AZ = performance.now(), PZ("ok"), YC.reach("core_ready", performance.now())) : (HZ(), YC.done()), Wg(ZZ), null === ZZ) ? null === (QZ = ug) || void 0 === QZ || QZ.pagePreviews().endSession(null === (0, Df.n)()): pI("booted")
+         (bh(qn), Gn(null !== hh), null !== hh ? (Yh = performance.now(), sh("ok"), ZT.reach("core_ready", performance.now())) : (Fh(), ZT.done()), Dn(hh), null === hh) ? null === (Bh = Jn) || void 0 === Bh || Bh.pagePreviews().endSession(null === (0, zb.l)()): Co("booted")
```

#### 967. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8658` → after: `L9128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9128) · [Before (L8658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8658)

```diff
-         console.warn(`${ON} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, ZZ)
+         console.warn(`${xn} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, hh)
```

#### 968. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8676` → after: `L9146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9146) · [Before (L8676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8676)

```diff
-         if ((null === (aZ = this.held) || void 0 === aZ ? void 0 : aZ.module) === ZZ && (0, ua.fd)(this.held.files, fZ)) return !1;
+         if ((null === (xh = this.held) || void 0 === xh ? void 0 : xh.module) === hh && (0, Tx.Wc)(this.held.files, bh)) return !1;
```

#### 969. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8692` → after: `L9162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9162) · [Before (L8692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8692)

```diff
-                 ("error" === ZZ[fZ] ? console.error : console.warn)(`Animation for the texture pack: ${ZZ[fZ+1]}: ${ZZ[fZ+2]}`)
+                 ("error" === hh[bh] ? console.error : console.warn)(`Animation for the texture pack: ${hh[bh+1]}: ${hh[bh+2]}`)
```

#### 970. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8699-L8700` → after: `L9169-L9170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9169-L9170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9169-L9170) · [Before (L8699-L8700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8699-L8700)

```diff
-           const aZ = (null !== (pZ = this.deps.retryAfterMs) && void 0 !== pZ ? pZ : za)[QZ];
-           return void 0 === aZ || yZ instanceof ha || (0, qa.e)(ZZ) || setTimeout((() => {
+           const xh = (null !== (Oh = this.deps.retryAfterMs) && void 0 !== Oh ? Oh : tx)[Bh];
+           return void 0 === xh || vh instanceof fx || (0, Hx.h)(hh) || setTimeout((() => {
```

#### 971. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8707` → after: `L9177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9177) · [Before (L8707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8707)

```diff
-           return ZZ.RY(fZ)
+           return hh.Sy(bh)
```

#### 972. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8709` → after: `L9179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9179) · [Before (L8709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8709)

```diff
-           throw (0, qa.g)(ZZ, QZ), QZ
+           throw (0, Hx.l)(hh, Bh), Bh
```

#### 973. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8717` → after: `L9187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9187) · [Before (L8717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8717)

```diff
-         if (this.held = null, (null === fZ || void 0 === fZ ? void 0 : fZ.module) === ZZ && !(0, qa.e)(ZZ)) try {
+         if (this.held = null, (null === bh || void 0 === bh ? void 0 : bh.module) === hh && !(0, Hx.h)(hh)) try {
```

#### 974. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8722` → after: `L9192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9192) · [Before (L8722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8722)

```diff
-       compiler: Ia.b,
+       compiler: Rx.e,
```

#### 975. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8738` → after: `L9208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9208) · [Before (L8738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8738)

```diff
-           } = await QZ.e(159).then((() => QZ(55906)));
+           } = await Bh.e(160).then((() => Bh(56029)));
```

#### 976. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8761-L8763` → after: `L9231-L9233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9231-L9233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9231-L9233) · [Before (L8761-L8763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8761-L8763)

```diff
-       const IZ = Tp.e.rejoinHold();
-       iI = null, gu(), (0, qs.d)();
-       const CZ = (0, Ks.eb)("wasm", Vu);
+       const oh = EO.b.rejoinHold();
+       uo = null, Jt(), (0, XV.g)();
+       const Wh = (0, HV.hb)("wasm", nf);
```

#### 977. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8771` → after: `L9241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9241) · [Before (L8771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8771)

```diff
-           kind: "GZ"
+           kind: "Zh"
```

#### 978. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8776` → after: `L9246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9246) · [Before (L8776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8776)

```diff
-         if (vZ = performance.now(), !NZ()) ku(null !== (qZ = null === (zZ = ZZ.target.session) || void 0 === zZ ? void 0 : zZ.gameNameWithVariation) && void 0 !== qZ ? qZ : null);
+         if (Hh = performance.now(), !Rh()) Rf(null !== (fh = null === (Xh = hh.target.session) || void 0 === Xh ? void 0 : Xh.gameNameWithVariation) && void 0 !== fh ? fh : null);
```

#### 979. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8783` → after: `L9253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9253) · [Before (L8783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8783)

```diff
-             kind: "GZ"
+             kind: "Zh"
```

#### 980. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8789` → after: `L9259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9259) · [Before (L8789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8789)

```diff
-           kZ(), ZZ || eZ || null !== LZ && "ok" !== LZ || (eZ = !0, (0, uZ.ab)("wasm_boot_wait", performance.now(), `${SZ}:${fZ()}:${(0,oZ.f)()}`)), dZ++;
+           zh(), hh || dh || null !== ph && "ok" !== ph || (dh = !0, (0, th.rb)("wasm_boot_wait", performance.now(), `${Lh}:${bh()}:${(0,mh.f)()}`)), Sh++;
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8794` → after: `L9264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9264) · [Before (L8794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8794)

```diff
-         }(Ag, Yf.l), null === rZ || void 0 === rZ || rZ.addEventListener("abort", pZ, {
+         }(cn, cb.j), null === Zh || void 0 === Zh || Zh.addEventListener("abort", Oh, {
```

#### 982. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8804` → after: `L9274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9274) · [Before (L8804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8804)

```diff
-             if (nZ.b.markGameEngineConstructed(), WZ) return;
+             if (wh.c.markGameEngineConstructed(), Qh) return;
```

#### 983. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8806-L8808` → after: `L9276-L9278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9276-L9278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9276-L9278) · [Before (L8806-L8808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8806-L8808)

```diff
-             const aZ = Math.max(ZZ, null !== (fZ = cZ) && void 0 !== fZ ? fZ : ZZ);
-             (0, JZ.e)("ready", Math.max(0, (null !== (QZ = bZ) && void 0 !== QZ ? QZ : aZ) - aZ) / 1e3)
-           }(sZ), NZ() || (null !== bZ && null !== AZ ? (0, uZ.ab)("wasm_core_ready", AZ) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), ZZ.target.session && Pg(ZZ.target.session.gameNameWithVariation)), await aZ, !fZ() && !NZ()) null === … [truncated]
+             const xh = Math.max(hh, null !== (bh = Ch) && void 0 !== bh ? bh : hh);
+             (0, lh.f)("ready", Math.max(0, (null !== (Bh = ih) && void 0 !== Bh ? Bh : xh) - xh) / 1e3)
+           }(Vh), Rh() || (null !== ih && null !== Yh ? (0, th.rb)("wasm_core_ready", Yh) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), hh.target.session && un(hh.target.session.gameNameWithVariation)), await xh, !bh() && !Rh()) null === … [truncated]
```

#### 984. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8810` → after: `L9280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9280) · [Before (L8810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8810)

```diff
-           kind: "GZ"
+           kind: "Zh"
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8825` → after: `L9295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9295) · [Before (L8825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8825)

```diff
-             CZ = null !== (fZ = null === (QZ = ZZ.session) || void 0 === QZ ? void 0 : QZ.gameNameWithVariation) && void 0 !== fZ ? fZ : null;
+             Wh = null !== (bh = null === (Bh = hh.session) || void 0 === Bh ? void 0 : Bh.gameNameWithVariation) && void 0 !== bh ? bh : null;
```

#### 986. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8831` → after: `L9301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9301) · [Before (L8831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8831)

```diff
-             (0, rQ.l)(IZ, (0, rQ.h)(sZ))
+             (0, kB.m)(oh, (0, kB.i)(Vh))
```

#### 987. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8840-L8842` → after: `L9310-L9312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9310-L9312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9310-L9312) · [Before (L8840-L8842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8840-L8842)

```diff
-             const QZ = (0, Cp.b)(null !== (vZ = null === (qZ = ZZ.session) || void 0 === qZ ? void 0 : qZ.gameNameWithVariation) && void 0 !== vZ ? vZ : null);
-             let aZ = LK(null !== (zZ = null === pZ || void 0 === pZ ? void 0 : pZ.answered()) && void 0 !== zZ ? zZ : null);
-             if (fZ.warmBeforeJoin(QZ, Pa.i.Play, aZ), ZZ.session && null !== fI) {
+             const Bh = (0, XO.c)(null !== (Hh = null === (fh = hh.session) || void 0 === fh ? void 0 : fh.gameNameWithVariation) && void 0 !== Hh ? Hh : null);
+             let xh = rT(null !== (Xh = null === Oh || void 0 === Oh ? void 0 : Oh.answered()) && void 0 !== Xh ? Xh : null);
+             if (bh.warmBeforeJoin(Bh, mO.e.Play, xh), hh.session && null !== fo) {
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8844` → after: `L9314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9314) · [Before (L8844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8844)

```diff
-               if ((0, KG.l)("webgpuloss")) {
+               if ((0, nk.m)("webgpuloss")) {
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8849` → after: `L9319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9319) · [Before (L8849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8849)

```diff
-               if (null !== fZ) throw new If.e(fZ)
+               if (null !== bh) throw new ob.b(bh)
```

#### 990. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8852-L8854` → after: `L9322-L9324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9322-L9324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9322-L9324) · [Before (L8852-L8854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8852-L8854)

```diff
-               flagOn: (0, bs.g)(),
-               forced: (0, bs.h)(),
-               gpuOff: (0, As.e)(),
+               flagOn: (0, iV.j)(),
+               forced: (0, iV.m)(),
+               gpuOff: (0, YV.c)(),
```

#### 991. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8857-L8859` → after: `L9327-L9329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9327-L9329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9327-L9329) · [Before (L8857-L8859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8857-L8859)

```diff
-               debug: (0, bs.d)(),
-               tier: (0, bs.k)(),
-               armB: (0, bs.b)()
+               debug: (0, iV.h)(),
+               tier: (0, iV.q)(),
+               armB: (0, iV.d)()
```

#### 992. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8863-L8891` → after: `L9333-L9367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9333-L9367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9333-L9367) · [Before (L8863-L8891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8863-L8891)

```diff
-             }] = await dK((0, QQ.e)(Promise.all([(0, Zf.l)(fZ), MK(ZZ), null === yZ || void 0 === yZ ? void 0 : yZ(), zK(), aI()]), IZ.signal), IZ.signal), NZ = ZZ.session, gZ = NZ ? {
-               ...fv,
-               attachSocket: fZ => {
-                 const QZ = rv(fZ, ZZ.endpoint);
-                 var aZ;
-                 null !== QZ && (UI = {
-                   conn: QZ,
-                   info: NZ
-                 }, null === (aZ = kI) || void 0 === aZ || aZ(NZ.playerDbId));
-                 return QZ
-               }
-             } : fv, CZ = (0, QQ.h)(IZ.signal), KZ = {
-               ...gZ,
-               attachSocket: ZZ => (CZ(), gZ.attachSocket(ZZ)),
-               seatTaken: ZZ => {
-                 const sZ = LK(ZZ);
- ... (13 more removed lines; see GitHub link above)
+             }] = await ET((0, hB.b)(Promise.all([(0, hb.j)(bh), AT(hh), null === vh || void 0 === vh ? void 0 : vh(), sT(), Ko()]), oh.signal), oh.signal);
+             (0, th.rb)("wasm_join_ready", performance.now());
+             const Rh = hh.session,
+               nh = Rh ? {
+                 ...wH,
+                 attachSocket: bh => {
+                   const Bh = pH(bh, hh.endpoint);
+                   var xh;
+                   null !== Bh && (BW = {
+                     conn: Bh,
+                     info: Rh
+                   }, null === (xh = xW) || void 0 === xh || xh(Rh.playerDbId));
+                   return Bh
+                 }
+               } : wH,
+               Wh = (0, hB.d)(oh.signal),
+ ... (19 more added lines; see GitHub link above)
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8893` → after: `L9369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9369) · [Before (L8893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8893)

```diff
-             DK(AZ), (0, xp.d)().join(), null === (oZ = Ug) || void 0 === oZ || oZ.newGame();
+             vH(Yh), (0, Bv.e)().join(), null === (mh = ho) || void 0 === mh || mh.newGame();
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8901-L8902` → after: `L9377-L9378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9377-L9378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9377-L9378) · [Before (L8901-L8902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8901-L8902)

```diff
-                 game: null !== (QZ = null === sZ || void 0 === sZ ? void 0 : sZ.gameNameWithVariation) && void 0 !== QZ ? QZ : ZZ.roomName,
-                 lobby: String(null !== GZ && void 0 !== GZ ? GZ : null),
+                 game: null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.gameNameWithVariation) && void 0 !== Bh ? Bh : hh.roomName,
+                 lobby: String(null !== kh && void 0 !== kh ? kh : null),
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8904` → after: `L9380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9380) · [Before (L8904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8904)

```diff
-                 postCookies: null !== (aZ = ZZ.postCookies) && void 0 !== aZ ? aZ : null
+                 postCookies: null !== (xh = hh.postCookies) && void 0 !== xh ? xh : null
```

#### 996. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8912` → after: `L9388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9388) · [Before (L8912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8912)

```diff
-                 game: null !== (nZ = null === (JZ = ZZ.session) || void 0 === JZ ? void 0 : JZ.gameNameWithVariation) && void 0 !== nZ ? nZ : "",
+                 game: null !== (wh = null === (lh = hh.session) || void 0 === lh ? void 0 : lh.gameNameWithVariation) && void 0 !== wh ? wh : "",
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8914` → after: `L9390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9390) · [Before (L8914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8914)

```diff
-                 rejoinedAt: rZ ? LZ : null,
+                 rejoinedAt: Zh ? ph : null,
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8921` → after: `L9397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9397) · [Before (L8921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8921)

```diff
-                   endpoint: fZ,
+                   route: new sv(bh, sT),
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8927` → after: `L9403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9403) · [Before (L8927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8927)

```diff
-                     reconnect: (ZZ, fZ, aZ) => async function(ZZ, fZ, QZ, aZ) {
+                     reconnect: (hh, bh, xh, Vh) => async function(hh, bh, Bh, xh, Vh) {
```

#### 1000. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8933` → after: `L9409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9409) · [Before (L8933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8933)

```diff
-                       const {
+                       const [{
```

#### 1001. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8935` → after: `L9411-L9418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9411-L9418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9411-L9418) · [Before (L8935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8935)

```diff
-                       } = await dK(zK(), QZ), rZ = {
+                       }, Rh] = await ET(Promise.all([sT(), hh.route.next(Bh)]), Bh), {
+                         endpoint: nh,
+                         asked: oh,
+                         sharesConnection: Wh,
+                         maybeSlow: Th
+                       } = Rh;
+                       oh && Vh();
+                       const Hh = {
```

#### 1002. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8937` → after: `L9420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9420) · [Before (L8937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8937)

```diff
-                         attachSocket: fZ => YI !== ZZ || 0 === ZZ.heldConn ? (fZ.close(), null) : rv(fZ, ZZ.endpoint, !0)
+                         attachSocket: bh => OW !== hh || 0 === hh.heldConn ? (bh.close(), null) : pH(bh, nh, !0)
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8939-L8943` → after: `L9422-L9434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9422-L9434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9422-L9434) · [Before (L8939-L8943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8939-L8943)

```diff
-                       return yZ(rZ, ZZ.endpoint, sZ, GZ, {
-                         signal: QZ,
-                         onAttached: aZ
-                       })
-                     }(QZ, ZZ, fZ, aZ),
+                       try {
+                         const bh = await Zh(Hh, nh, kh, Oh, {
+                           signal: Bh,
+                           onAttached: () => {
+                             xh(Th)
+                           },
+                           sharesQuestionConnection: Wh
+                         });
+                         return hh.route.onSeatTaken(nh), bh
+                       } catch (th) {
+                         throw hh.route.onAttemptFailed(nh, th), th
+                       }
+                     }(Bh, hh, bh, xh, Vh),
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8954` → after: `L9445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9445) · [Before (L8954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8954)

```diff
-                           await fZ(ZZ.endpoint, QZ, aZ)
+                           await bh(hh.route.endpoint, Bh, xh)
```

#### 1005. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8956` → after: `L9447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9447) · [Before (L8956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8956)

```diff
-                           console.warn(`${ON} the held seat of a game left while it reconnected couldn't be released`, sZ)
+                           console.warn(`${xn} the held seat of a game left while it reconnected couldn't be released`, Vh)
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8961` → after: `L9452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9452) · [Before (L8961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8961)

```diff
-                     kU: ZZ => {
+                     dN: hh => {
```

#### 1007. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8965` → after: `L9456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9456) · [Before (L8965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8965)

```diff
-                       ! function(ZZ) {
+                       ! function(hh, bh) {
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8969` → after: `L9460-L9463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9460-L9463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9460-L9463) · [Before (L8969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8969)

```diff
-                           void 0 !== QZ && EI.set(ZZ, QZ), RC === fZ && (RC = ZZ),
+                           void 0 !== xh && Mo.set(hh, {
+                               ...xh,
+                               endpoint: bh
+                             }), WT === Bh && (WT = hh),
```

#### 1009. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8972` → after: `L9466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9466) · [Before (L8972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8972)

```diff
-                             }(fZ, ZZ), fZ.detach()
+                             }(Bh, hh), hT.resumed(Bh, hh), Bh.detach()
```

#### 1010. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8975` → after: `L9469-L9472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9469-L9472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9469-L9472) · [Before (L8975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8975)

```diff
-                       }(ZZ)
+                       }(hh, Bh.route.endpoint)
+                     },
+                     onLanded: () => {
+                       Bh.route.onDropEnded("back")
```

#### 1011. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8980-L8981` → after: `L9477-L9478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9477-L9478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9477-L9478) · [Before (L8980-L8981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8980-L8981)

```diff
-                         console.warn(`${ON} gave up reconnecting (${QZ.reason}, ${QZ.attempts} attempts)`, QZ.lastError), (0, ys.reportReconnectGaveUp)(QZ, cg);
-                         const GZ = null !== (aZ = null === (sZ = DI) || void 0 === sZ ? void 0 : sZ.rejoin) && void 0 !== aZ ? aZ : null;
+                         console.warn(`${xn} gave up reconnecting (${Bh.reason}, ${Bh.attempts} attempts)`, Bh.lastError), (0, ZV.reportReconnectGaveUp)(Bh, qn);
+                         const kh = null !== (xh = null === (Vh = kW) || void 0 === Vh ? void 0 : Vh.rejoin) && void 0 !== xh ? xh : null;
```

#### 1012. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9000-L9002` → after: `L9497-L9499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9497-L9499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9497-L9499) · [Before (L9000-L9002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9000-L9002)

```diff
-               }(AZ, ZZ.endpoint), performance.mark(ey.i), null === (cZ = SC) || void 0 === cZ || cZ.joined(), null === (bZ = LC) || void 0 === bZ || bZ.joined(), (0, uZ.ab)("wasm_joined", LZ), YC.reach("joined", LZ), fZ.warmBeforeJoin(new Uint32Array, Pa.i.Joined), setTimeout((() … [truncated]
-                 dI === AZ && (0, uZ.t)()
-               }), 0), bK(), console.info(`${ON} joined ${ZZ.roomName} as ${AZ.seat.sessionId} at ${Math.round(performance.now())} ms`);
+               }(Yh, hh.endpoint), performance.mark(Nv.f), null === (Ch = GW) || void 0 === Ch || Ch.joined(), null === (ih = yW) || void 0 === ih || ih.joined(), (0, th.rb)("wasm_joined", ph), ZT.reach("joined", ph), bh.warmBeforeJoin(new Uint32Array, mO.e.Joined), setTimeout((() … [truncated]
+                 Ao === Yh && (0, th.x)()
+               }), 0), eT(), console.info(`${xn} joined ${hh.roomName} as ${Yh.seat.sessionId} at ${Math.round(performance.now())} ms`);
```

#### 1013. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9024` → after: `L9521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9521) · [Before (L9024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9024)

```diff
-           kind: "GZ"
+           kind: "Zh"
```

#### 1014. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9030` → after: `L9527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9527) · [Before (L9030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9030)

```diff
-             console.warn(`${ON} the cached traffic code could not be dropped`, ZZ)
+             console.warn(`${xn} the cached traffic code could not be dropped`, hh)
```

#### 1015. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9034` → after: `L9531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9531) · [Before (L9034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9034)

```diff
-         if (XZ instanceof If.e) return sZ(XZ, performance.now() - vZ), {
+         if (Jh instanceof ob.b) return Vh(Jh, performance.now() - Hh), {
```

#### 1016. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9039` → after: `L9536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9536) · [Before (L9039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9039)

```diff
-         const ZZ = XZ instanceof Qf.c && XZ.code === aZ.d.outdatedVersion.code,
+         const hh = Jh instanceof Bb.d && Jh.code === xh.e.outdatedVersion.code,
```

#### 1017. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9057` → after: `L9554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9554) · [Before (L9057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9057)

```diff
-         KZ || CZ.end(), Tp.e.releaseHold(IZ);
+         Th || Wh.end(), EO.b.releaseHold(oh);
```

#### 1018. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9068-L9069` → after: `L9565-L9566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9565-L9566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9565-L9566) · [Before (L9068-L9069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9068-L9069)

```diff
-         return "boolean" === typeof aZ ? aZ : null === aZ ? fZ : void 0
-       }(ZZ, Kf.e.get("clientEscMenuOptions").enableLighting) : void 0
+         return "boolean" === typeof xh ? xh : null === xh ? bh : void 0
+       }(hh, Tb.d.get("clientEscMenuOptions").enableLighting) : void 0
```

#### 1019. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9085` → after: `L9582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9582) · [Before (L9085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9085)

```diff
-       return (0, rQ.u)(fZ), new Promise(((QZ, aZ) => {
+       return (0, kB.w)(bh), new Promise(((Bh, xh) => {
```

#### 1020. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9087` → after: `L9584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9584) · [Before (L9087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9087)

```diff
-           aZ((0, rQ.h)(fZ))
+           xh((0, kB.i)(bh))
```

#### 1021. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9110` → after: `L9607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9607) · [Before (L9110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9110)

```diff
-       }(), null === dg || dg.left) || (dg.left = !0, null === (GZ = (0, Zf.h)()) || void 0 === GZ || GZ.socketLeft(), (0, KZ.s)({
+       }(), null === rn || rn.left) || (rn.left = !0, null === (kh = (0, hb.h)()) || void 0 === kh || kh.socketLeft(), (0, Th.p)({
```

#### 1022. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9113` → after: `L9610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9610) · [Before (L9113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9113)

```diff
-       tI && (0, rQ.l)(tI, new DOMException("the join was left", "AbortError")), OK(null !== ZZ), null === (QZ = fI) || void 0 === QZ || QZ.leave();
+       Eo && (0, kB.m)(Eo, new DOMException("the join was left", "AbortError")), RH(null !== hh), null === (Bh = fo) || void 0 === Bh || Bh.leave();
```

#### 1023. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9115` → after: `L9612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9612) · [Before (L9115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9115)

```diff
-       null !== ZZ && Tp.e.setGame(ZZ.game), VK(null, null !== (aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.controller) && void 0 !== aZ ? aZ : null), (0, xp.d)().leave(sZ), null === pZ || void 0 === pZ || pZ.leave(), null === ZZ && (PK = !0, UK()), YK(0), (0, ZQ.g)()
+       null !== hh && EO.b.setGame(hh.game), OH(null, null !== (xh = null === hh || void 0 === hh ? void 0 : hh.controller) && void 0 !== xh ? xh : null), (0, Bv.e)().leave(Vh), null === Oh || void 0 === Oh || Oh.leave(), null === hh && (xH = !0, VH()), ZH(0), (0, Eb.d)()
```

#### 1024. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9119` → after: `L9616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9616) · [Before (L9119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9119)

```diff
-       return null !== zg && 0 !== (zg.headerWord(ya.fb.LoadSteps) & ya.ob.PlayerBound) && ou() && !BC.isShown()
+       return null !== an && 0 !== (an.headerWord(kx.Z.LoadSteps) & kx.fb.PlayerBound) && Dt() && !KT.isShown()
```

#### 1025. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9125` → after: `L9622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9622) · [Before (L9125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9125)

```diff
-       return (0, Oa.k)(ZZ, fZ - ZC, fZ - fC)
+       return (0, ex.m)(hh, bh - XW, bh - KW)
```

#### 1026. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9148` → after: `L9645-L9653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9645-L9653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9645-L9653) · [Before (L9148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9148)

```diff
-       ZZ !== dI && kK(), dI = ZZ, tI = fZ, mC.joined(ZZ), null === dI && null === tI || (PK = !1), null === dI && null === tI && Tp.e.setGame(void 0)
+       var xh;
+       hh !== Ao && (kH(), null !== Ao && WT !== hh && (! function() {
+         try {
+           (0, Ak.p)()
+         } catch (hh) {
+           (0, Ak.K)("frame", hh), console.error(`${xn} the quality steps stopped`, hh)
+         }
+       }(), null === (xh = OT) || void 0 === xh || xh.left(), OT = null));
+       Ao = hh, Eo = bh, TT.joined(hh), null === Ao && null === Eo || (xH = !1), null === Ao && null === Eo && EO.b.setGame(void 0)
```

#### 1027. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9157` → after: `L9662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9662) · [Before (L9157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9157)

```diff
-       return null !== Ng && !rK && null !== fZ && !fZ.isStopped && (!!Ng(Qf.e, 0, (0, Qf.s)(ZZ)) && (bI = !0, 0 === ZZ || oI || Zu(fZ, !1, "all"), !0))
+       return null !== Yn && !pT && null !== bh && !bh.isStopped && (!!Yn(Bb.k, 0, (0, Bb.A)(hh)) && (Do = !0, 0 === hh || so || wt(bh, !1, "all"), !0))
```

#### 1028. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9162-L9163` → after: `L9667-L9668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9667-L9668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9667-L9668) · [Before (L9162-L9163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9162-L9163)

```diff
-       arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Ks.h)();
-       const QZ = null !== (ZZ = null === (fZ = DI) || void 0 === fZ ? void 0 : fZ.overflow) && void 0 !== ZZ ? ZZ : null;
+       arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, HV.g)();
+       const Bh = null !== (hh = null === (bh = kW) || void 0 === bh ? void 0 : bh.overflow) && void 0 !== hh ? hh : null;
```

#### 1029. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9172` → after: `L9677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9677) · [Before (L9172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9172)

```diff
-       console.warn(`${ON} the event buffer refused records in ${fZ} frames (categories ${ZZ})`), rK || (null !== DI ? RK(DI, ZZ, fZ) : null !== tI && function(ZZ, fZ, QZ) {
+       console.warn(`${xn} the event buffer refused records in ${bh} frames (categories ${hh})`), pT || (null !== kW ? WH(kW, hh, bh) : null !== Eo && function(hh, bh, Bh) {
```

#### 1030. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9175-L9176` → after: `L9680-L9681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9680-L9681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9680-L9681) · [Before (L9175-L9176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9175-L9176)

```diff
-           return null === ZZ ? "drop" : ZZ.activated ? "keep" : 0 !== (fZ & ya.W.NetSession) ? "fail" : "drop"
-         }((null === (aZ = BI) || void 0 === aZ ? void 0 : aZ.join) === ZZ ? BI : null, fZ);
+           return null === hh ? "drop" : hh.activated ? "keep" : 0 !== (bh & kx.Q.NetSession) ? "fail" : "drop"
+         }((null === (xh = fW) || void 0 === xh ? void 0 : xh.join) === hh ? fW : null, bh);
```

#### 1031. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9180` → after: `L9685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9685) · [Before (L9180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9180)

```diff
-         } : "fail" === sZ && (0, rQ.l)(ZZ, new Error("the join's net session was lost to an event overflow"))
+         } : "fail" === Vh && (0, kB.m)(hh, new Error("the join's net session was lost to an event overflow"))
```

#### 1032. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9193` → after: `L9698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9698) · [Before (L9193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9193)

```diff
-         if (0 === (ZZ & ya.W.NetSession)) return "none";
+         if (0 === (hh & kx.Q.NetSession)) return "none";
```

#### 1033. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9220` → after: `L9725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9725) · [Before (L9220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9220)

```diff
-         "landingPage" === fZ ? (null === QZ || void 0 === QZ || QZ.stopWorkers(), null === aZ || void 0 === aZ || aZ.stopWorker(), null === sZ || void 0 === sZ || sZ.stopWorkers()) : ((0, Kf.k)(fZ) || "inGame" === fZ) && (null === QZ || void 0 === QZ || QZ.restartWorkers(), null  … [truncated]
+         "landingPage" === bh ? (null === Bh || void 0 === Bh || Bh.stopWorkers(), null === xh || void 0 === xh || xh.stopWorker(), null === Vh || void 0 === Vh || Vh.stopWorkers()) : ((0, Tb.i)(bh) || "inGame" === bh) && (null === Bh || void 0 === Bh || Bh.restartWorkers(), null  … [truncated]
```

#### 1034. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9225` → after: `L9730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9730) · [Before (L9225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9225)

```diff
-       }, Kf.e.get("gameState"))
+       }, Tb.d.get("gameState"))
```

#### 1035. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9239` → after: `L9744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9744) · [Before (L9239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9239)

```diff
-         aZ = null !== (fZ = ZZ.joinOptions.lobbyName) && void 0 !== fZ ? fZ : null;
+         xh = null !== (bh = hh.joinOptions.lobbyName) && void 0 !== bh ? bh : null;
```

#### 1036. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9246` → after: `L9751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9751) · [Before (L9246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9246)

```diff
-       return QZ.e(159).then((() => QZ(55906))).then((ZZ => {
+       return Bh.e(160).then((() => Bh(56029))).then((hh => {
```

#### 1037. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9252` → after: `L9757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9757) · [Before (L9252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9252)

```diff
-         console.warn(`${ON} the cached traffic code could not be dropped`, ZZ)
+         console.warn(`${xn} the cached traffic code could not be dropped`, hh)
```

#### 1038. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9272-L9273` → after: `L9777-L9778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9777-L9778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9777-L9778) · [Before (L9272-L9273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9272-L9273)

```diff
-       const CZ = (0, BZ.e)(fZ, (0, Kp.e)(ZZ));
-       if (console.info(`${ON} the game's connection closed with code ${fZ} (${null!==(pZ=CZ.name)&&void 0!==pZ?pZ:"unrecognised"})`), fZ === aZ.d.gameOrPluginKick.code || yZ || (0, ys.reportDisconnect)(CZ, cg, {
+       const Wh = (0, uh.g)(bh, (0, wO.e)(hh));
+       if (console.info(`${xn} the game's connection closed with code ${bh} (${null!==(Oh=Wh.name)&&void 0!==Oh?Oh:"unrecognised"})`), bh === xh.e.gameOrPluginKick.code || vh || (0, ZV.reportDisconnect)(Wh, qn, {
```

#### 1039. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9279` → after: `L9784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9784) · [Before (L9279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9279)

```diff
-           QZ = new Error(`the game's connection closed with code ${fZ}`),
+           Bh = new Error(`the game's connection closed with code ${bh}`),
```

#### 1040. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9291` → after: `L9796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9796) · [Before (L9291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9291)

```diff
-       const KZ = CZ.canReconnect ? NZ : null,
+       const Th = Wh.canReconnect ? Rh : null,
```

#### 1041. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9303` → after: `L9808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9808) · [Before (L9303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9303)

```diff
-       Tp.e.unwantedLeave(QZ && null !== fZ && 0 === aC.size), null === (sZ = QC) || void 0 === sZ || sZ.abort();
+       EO.b.unwantedLeave(Bh && null !== bh && 0 === wW.size), null === (Vh = mW) || void 0 === Vh || Vh.abort();
```

#### 1042. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9310` → after: `L9815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9815) · [Before (L9310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9310)

```diff
-         const fZ = ZZ.code === aZ.d.roomOutOfMemory.code;
+         const bh = hh.code === xh.e.roomOutOfMemory.code;
```

#### 1043. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9312` → after: `L9817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9817) · [Before (L9312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9312)

```diff
-         const QZ = new FQ.b(Oa.b, (() => {
+         const Bh = new jB.d(ex.e, (() => {
```

#### 1044. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9333-L9335` → after: `L9838-L9840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9838-L9840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9838-L9840) · [Before (L9333-L9335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9333-L9335)

```diff
-           console.error(`${ON} an unwanted-leave listener threw`, NZ)
-         } else Hf((0, Sf.e)(ZZ, null !== yZ, QZ), pZ.signal).then((fZ => {
-           fZ && (null !== yZ ? yZ() : ZZ.requiresRefresh && (0, Cf.d)())
+           console.error(`${xn} an unwanted-leave listener threw`, Rh)
+         } else Nb((0, Qb.h)(hh, null !== vh, Bh), Oh.signal).then((bh => {
+           bh && (null !== vh ? vh() : hh.requiresRefresh && (0, Wb.f)())
```

#### 1045. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9369` → after: `L9874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9874) · [Before (L9369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9369)

```diff
-           aux: pa.Jc.AdEnd,
+           aux: Vx.wc.AdEnd,
```

#### 1046. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9398` → after: `L9903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9903) · [Before (L9398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9398)

```diff
-       if (ZZ.readyState === WebSocket.CLOSING || ZZ.readyState === WebSocket.CLOSED) return console.warn(`${ON} a closing or closed socket can't be attached`), null;
+       if (hh.readyState === WebSocket.CLOSING || hh.readyState === WebSocket.CLOSED) return console.warn(`${xn} a closing or closed socket can't be attached`), null;
```

#### 1047. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9400-L9402` → after: `L9905-L9907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9905-L9907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9905-L9907) · [Before (L9400-L9402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9400-L9402)

```diff
-       if (!sZ || sZ.isStopped) return console.warn(`${ON} no core is running to attach a socket to`), ZZ.close(), null;
-       if (null === (0, Zf.h)()) return console.warn(`${ON} the game has not started to attach a socket to`), ZZ.close(), null;
-       if (rI > pa.Q) return console.warn(`${ON} this core has attached all the sockets it can; reload to play on`), ZZ.close(), null;
+       if (!Vh || Vh.isStopped) return console.warn(`${xn} no core is running to attach a socket to`), hh.close(), null;
+       if (null === (0, hb.h)()) return console.warn(`${xn} the game has not started to attach a socket to`), hh.close(), null;
+       if (Yo > Vx.J) return console.warn(`${xn} this core has attached all the sockets it can; reload to play on`), hh.close(), null;
```

#### 1048. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9406` → after: `L9911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9911) · [Before (L9406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9406)

```diff
-       if (!cv(sZ, "open", GZ, aZ ? pa.Fc.Resume : 0)) return ZZ.close(), null;
+       if (!jH(Vh, "open", kh, xh ? Vx.tc.Resume : 0)) return hh.close(), null;
```

#### 1049. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9411` → after: `L9916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9916) · [Before (L9411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9411)

```diff
-         Ky: sZ.headerWord(ya.fb.PingSent)
+         zZ: Vh.headerWord(kx.Z.PingSent)
```

#### 1050. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9418-L9421` → after: `L9923-L9927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9923-L9927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9923-L9927) · [Before (L9418-L9421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9418-L9421)

```diff
-           ! function(ZZ, fZ) {
-             if (dg !== fZ || ZZ.isStopped || null === Kv(fZ, BN)) return;
-             fZ.detach(), dg = null, Cv(ZZ, fZ, BN, "", !0), fZ.ws.close()
-           }(sZ, yZ)
+           ! function(hh, bh, Bh) {
+             const xh = rn !== bh || hh.isStopped ? null : aH(bh, Tn);
+             if (null === xh) return;
+             xh.held.route.onSilent(Bh), bh.detach(), rn = null, SH(hh, bh, Tn, "", !0), bh.ws.close()
+           }(Vh, vh, Oh)
```

#### 1051. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9437` → after: `L9943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9943) · [Before (L9437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9437)

```diff
-             var fZ;
+             var bh, Bh;
```

#### 1052. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9439` → after: `L9945-L9947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9945-L9947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9945-L9947) · [Before (L9439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9439)

```diff
-             pZ.heard(), LI.lastMessageAt = performance.now(), LI.bytes += QZ.byteLength, yZ.token = null !== (fZ = (0, fs.c)(QZ)) && void 0 !== fZ ? fZ : yZ.token,
+             var xh;
+             if (Oh.heard(), (null === (bh = kW) || void 0 === bh ? void 0 : bh.conn) === kh) null === (xh = OW) || void 0 === xh || xh.route.onHeard(Oh.heardForMs);
+             yo.lastMessageAt = performance.now(), yo.bytes += Zh.byteLength, vh.token = null !== (Bh = (0, BV.h)(Zh)) && void 0 !== Bh ? Bh : vh.token,
```

#### 1053. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9442` → after: `L9950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9950) · [Before (L9442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9442)

```diff
-                   ZZ.rings.net.writeFrame(fZ, QZ) || ZZ.crash(Pa.o, `a socket frame of ${QZ.byteLength} bytes did not fit the net-in ring`)
+                   hh.rings.net.writeFrame(bh, Bh) || hh.crash(Fx.r, `a socket frame of ${Bh.byteLength} bytes did not fit the net-in ring`)
```

#### 1054. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9451` → after: `L9959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9959) · [Before (L9451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9451)

```diff
-           aZ || (0, uZ.ab)("wasm_socket_open", performance.now());
+           xh || (0, th.rb)("wasm_socket_open", performance.now());
```

#### 1055. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9461` → after: `L9969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9969) · [Before (L9461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9461)

```diff
-       return ZZ.addEventListener("message", rZ), ZZ.addEventListener("open", NZ), ZZ.addEventListener("close", gZ), dg = yZ, null === (fZ = (0, Zf.h)()) || void 0 === fZ || fZ.socketAttached(GZ), (0, KZ.s)({
+       return hh.addEventListener("message", Zh), hh.addEventListener("open", Rh), hh.addEventListener("close", nh), rn = vh, null === (bh = (0, hb.h)()) || void 0 === bh || bh.socketAttached(kh), (0, Th.p)({
```

#### 1056. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9485` → after: `L9993-L9994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9993-L9994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9993-L9994) · [Before (L9485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9485)

```diff
-         token: `${aZ.roomId}:${fZ.token}`
+         token: `${xh.roomId}:${bh.token}`,
+         silent: !1
```

#### 1057. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9500-L9501` → after: `L10009-L10010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10009-L10010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10009-L10010) · [Before (L9500-L9501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9500-L9501)

```diff
-       if (!cv(ZZ, "close", fZ.conn, pa.V.Held)) return !0;
-       console.warn(`${ON} the game's connection ${sZ?"went silent":`dropped with code ${QZ}`}, holding it`);
+       if (!jH(hh, "close", bh.conn, Vx.P.Held)) return !0;
+       console.warn(`${xn} the game's connection ${Vh?"went silent":`dropped with code ${Bh}`}, holding it`);
```

#### 1058. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9507` → after: `L10016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10016) · [Before (L9507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9507)

```diff
-       return (0, ys.reportDisconnect)((0, BZ.e)(QZ), cg, gZ, sZ ? "silent" : void 0), pZ.heldConn = fZ.conn, pZ.dropCode = QZ, pZ.pendingHold = {
+       return (0, ZV.reportDisconnect)((0, uh.g)(Bh), qn, nh, Vh ? "silent" : void 0), Oh.heldConn = bh.conn, Oh.dropCode = Bh, Oh.pendingHold = {
```

#### 1059. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9509` → after: `L10018-L10019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10018-L10019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10018-L10019) · [Before (L9509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9509)

```diff
-         token: `${pZ.roomId}:${yZ}`
+         token: `${Oh.roomId}:${vh}`,
+         silent: Vh
```

#### 1060. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9517` → after: `L10027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10027) · [Before (L9517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9517)

```diff
-       return null === QZ || null === sZ || rK || ZZ.left || sZ.conn !== ZZ.conn || null === GZ || "" === GZ ? null : (0, aZ.j)(fZ) && QZ.resume.canHoldSeat() ? {
+       return null === Bh || null === Vh || pT || hh.left || Vh.conn !== hh.conn || null === kh || "" === kh ? null : (0, xh.m)(bh) && Bh.resume.canHoldSeat() ? {
```

#### 1061. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9527` → after: `L10037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10037) · [Before (L9527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9527)

```diff
-       null === (QZ = (0, Zf.h)()) || void 0 === QZ || QZ.closeGame(ZZ), (0, Ay.c)().close(ZZ), fZ || (0, KZ.s)({
+       null === (Bh = (0, hb.h)()) || void 0 === Bh || Bh.closeGame(hh), (0, Iv.b)().close(hh), bh || (0, Th.p)({
```

#### 1062. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9536` → after: `L10046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10046) · [Before (L9536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9536)

```diff
-       rK || null === fZ || fZ.kU(ZZ) ? xI = null : performance.now() - AI.pause >= sg && (AI.pause = performance.now(), console.warn(`${ON} the cmd ring had no room for SetPaused(${ZZ}): written before the next frame`))
+       pT || null === bh || bh.dN(hh) ? TW = null : performance.now() - jo.pause >= Kn && (jo.pause = performance.now(), console.warn(`${xn} the cmd ring had no room for SetPaused(${hh}): written before the next frame`))
```

#### 1063. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9549` → after: `L10059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10059) · [Before (L9549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9549)

```diff
-       ZZ.heldConn = 0, ZZ.pendingHold = null, YI === ZZ && (YI = null), "left" === fZ ? ZZ.resume.leave() : ZZ.resume.dispose(), 0 === lI || (null === (QZ = dg) || void 0 === QZ ? void 0 : QZ.conn) !== lI || "left" === fZ && (null === (aZ = dI) || void 0 === aZ ? void 0 : aZ.conn … [truncated]
+       hh.heldConn = 0, hh.pendingHold = null, OW === hh && (OW = null), hh.route.onDropEnded("left" === bh ? "left" : "lost"), "left" === bh ? hh.resume.leave() : hh.resume.dispose(), 0 === WW || (null === (Bh = rn) || void 0 === Bh ? void 0 : Bh.conn) !== WW || "left" === bh &&  … [truncated]
```

#### 1064. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9578` → after: `L10088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10088) · [Before (L9578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9578)

```diff
-       (null === QZ || void 0 === QZ ? void 0 : QZ.conn) === ZZ && (QZ.left = !0, null === (fZ = (0, Zf.h)()) || void 0 === fZ || fZ.socketLeft(), (0, KZ.s)({
+       (null === Bh || void 0 === Bh ? void 0 : Bh.conn) === hh && (Bh.left = !0, null === (bh = (0, hb.h)()) || void 0 === bh || bh.socketLeft(), (0, Th.p)({
```

#### 1065. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9582` → after: `L10092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10092) · [Before (L9582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9582)

```diff
-       }), Qf.d) : Nv())
+       }), Bb.h) : dH())
```

#### 1066. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9592` → after: `L10102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10102) · [Before (L9592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9592)

```diff
-         sZ = "open" === fZ ? GZ.writeOpen(QZ, aZ) : GZ.writeClose(QZ, aZ), sZ || ZZ.crash(Pa.o, `a socket ${fZ} did not fit the net-in ring`)
+         Vh = "open" === bh ? kh.writeOpen(Bh, xh) : kh.writeClose(Bh, xh), Vh || hh.crash(Fx.r, `a socket ${bh} did not fit the net-in ring`)
```

#### 1067. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9616` → after: `L10126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10126) · [Before (L9616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9616)

```diff
-       return (0, na.D)(ZZ) && (0, na.F)(ZZ)
+       return (0, Kx.y)(hh) && (0, Kx.A)(hh)
```

#### 1068. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9620-L9624` → after: `L10130-L10135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10130-L10135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10130-L10135) · [Before (L9620-L9624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9620-L9624)

```diff
-       const QZ = (0, na.F)(ZZ),
-         aZ = QZ ? (0, na.Zb)() : "",
-         sZ = (0, na.Jb)(aZ),
-         GZ = sZ || fZ && !(0, na.Lb)(aZ) ? "blockedAfterLoss" : QZ ? "noContext" : "unsupported",
-         pZ = `No WebGPU or WebGL2, and WebGL1 lacks ${ZZ.missing.join(", ")}`;
+       const Bh = (0, Kx.A)(hh),
+         xh = Bh ? (0, Kx.Rb)() : "",
+         Vh = (0, Kx.ub)(xh),
+         kh = (0, Kx.wb)(xh),
+         Oh = Vh || bh && !kh ? "blockedAfterLoss" : Bh ? "noContext" : "unsupported",
+         vh = `No WebGPU or WebGL2, and WebGL1 lacks ${hh.missing.join(", ")}`;
```

#### 1069. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9627` → after: `L10138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10138) · [Before (L9627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9627)

```diff
-         detail: "" === aZ ? pZ : `${pZ}; ${aZ}`,
+         detail: "" === xh ? vh : `${vh}; ${xh}`,
```

#### 1070. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9637` → after: `L10148-L10149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10148-L10149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10148-L10149) · [Before (L9637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9637)

```diff
-         saysBlocked: sZ
+         saysBlocked: Vh,
+         saysOff: kh
```

#### 1071. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9646` → after: `L10158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10158) · [Before (L9646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9646)

```diff
-         console.warn(`${ON} stopping before the reload threw`, ZZ)
+         console.warn(`${xn} stopping before the reload threw`, hh)
```

#### 1072. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9651` → after: `L10163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10163) · [Before (L9651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9651)

```diff
-       console.warn(`${ON} ${ZZ}: reloading once more onto the wasm client`), (0, gy.o)(), wv()
+       console.warn(`${xn} ${hh}: reloading once more onto the wasm client`), (0, fv.r)(), Xt()
```

#### 1073. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9655` → after: `L10167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10167) · [Before (L9655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9655)

```diff
-       return QK && "address" !== wf.q.reason
+       return lT && "address" !== Ub.m.reason
```

#### 1074. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9668` → after: `L10180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10180) · [Before (L9668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9668)

```diff
-       return null !== (ZZ = null === (fZ = og) || void 0 === fZ || null === (QZ = fZ.textures) || void 0 === QZ ? void 0 : QZ.files()) && void 0 !== ZZ ? ZZ : null
+       return null !== (hh = null === (bh = gn) || void 0 === bh || null === (Bh = bh.textures) || void 0 === Bh ? void 0 : Bh.files()) && void 0 !== hh ? hh : null
```

#### 1075. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9673` → after: `L10185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10185) · [Before (L9673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9673)

```diff
-         null !== fZ && Promise.all([Promise.all([QZ.e(298), QZ.e(63)]).then((() => QZ(55974))), (0, gy.P)()]).then((ZZ => {
+         null !== bh && Promise.all([Promise.all([Bh.e(300), Bh.e(64)]).then((() => Bh(56093))), (0, fv.Z)()]).then((hh => {
```

#### 1076. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9677-L9679` → after: `L10189-L10191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10189-L10191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10189-L10191) · [Before (L9677-L9679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9677-L9679)

```diff
-           const sZ = null === aZ || (0, na.D)(aZ) ? "webgl" : aZ.backend;
-           QZ(fZ, Fp.e, sZ, (ZZ => {
-             Fp.e.setPageFiles(ZZ)
+           const Vh = null === xh || (0, Kx.y)(xh) ? "webgl" : xh.backend;
+           Bh(bh, MO.i, Vh, (hh => {
+             MO.i.setPageFiles(hh)
```

#### 1077. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9682` → after: `L10194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10194) · [Before (L9682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9682)

```diff
-           console.warn(`${ON} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, fZ), ZZ()
+           console.warn(`${xn} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, bh), hh()
```

#### 1078. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9688` → after: `L10200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10200) · [Before (L9688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9688)

```diff
-       console.warn(`${ON} ${ZZ}`, fZ)
+       console.warn(`${xn} ${hh}`, bh)
```

#### 1079. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9693` → after: `L10205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10205) · [Before (L9693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9693)

```diff
-         load: ZZ => Promise.all([QZ.e(298), QZ.e(78)]).then((() => QZ(55976))).then((fZ => {
+         load: hh => Promise.all([Bh.e(300), Bh.e(79)]).then((() => Bh(56095))).then((bh => {
```

#### 1080. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9699` → after: `L10211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10211) · [Before (L9699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9699)

```diff
-         store: FZ.g,
+         store: Gh.c,
```

#### 1081. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9740` → after: `L10252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10252) · [Before (L9740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9740)

```diff
-       }((ZZ => (0, kf.l)(ZZ) ? Pv().request() : Pv().forJoin()), Dy.d, Hv),
+       }((hh => (0, sb.i)(hh) ? xt().request() : xt().forJoin()), hZ.b, Bt),
```

#### 1082. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9776` → after: `L10288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10288) · [Before (L9776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9776)

```diff
-           frameNowMs: () => oI ? NI : performance.now(),
+           frameNowMs: () => so ? Qo : performance.now(),
```

#### 1083. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9779` → after: `L10291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10291) · [Before (L9779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9779)

```diff
-             return null !== (ZZ = null === (fZ = fI) || void 0 === fZ ? void 0 : fZ.reachInJoinedGame()) && void 0 !== ZZ ? ZZ : null
+             return null !== (hh = null === (bh = fo) || void 0 === bh ? void 0 : bh.reachInJoinedGame()) && void 0 !== hh ? hh : null
```

#### 1084. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9783` → after: `L10295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10295) · [Before (L9783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9783)

```diff
-             return null !== (ZZ = null === (fZ = fI) || void 0 === fZ ? void 0 : fZ.implInJoinedGame()) && void 0 !== ZZ ? ZZ : null
+             return null !== (hh = null === (bh = fo) || void 0 === bh ? void 0 : bh.implInJoinedGame()) && void 0 !== hh ? hh : null
```

#### 1085. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9787` → after: `L10299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10299) · [Before (L9787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9787)

```diff
-             return null !== (ZZ = null === (fZ = zg) || void 0 === fZ ? void 0 : fZ.shaderPackSpotFrames()) && void 0 !== ZZ ? ZZ : null
+             return null !== (hh = null === (bh = an) || void 0 === bh ? void 0 : bh.shaderPackSpotFrames()) && void 0 !== hh ? hh : null
```

#### 1086. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9789` → after: `L10301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10301) · [Before (L9789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9789)

```diff
-           dF: () => wg,
+           pM: () => Wo,
```

#### 1087. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9795` → after: `L10307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10307) · [Before (L9795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9795)

```diff
-             return null !== (ZZ = null === (fZ = Ug) || void 0 === fZ ? void 0 : fZ.takeFailedMeshJobs()) && void 0 !== ZZ ? ZZ : 0
+             return null !== (hh = null === (bh = ho) || void 0 === bh ? void 0 : bh.takeFailedMeshJobs()) && void 0 !== hh ? hh : 0
```

#### 1088. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9808` → after: `L10320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10320) · [Before (L9808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9808)

```diff
-           kF: ZZ => {
+           gM: hh => {
```

#### 1089. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9810` → after: `L10322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10322) · [Before (L9810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9810)

```diff
-             return null !== (fZ = null === (QZ = KC) || void 0 === QZ || null === (aZ = QZ.kF) || void 0 === aZ ? void 0 : aZ.call(QZ, ZZ)) && void 0 !== fZ ? fZ : -1
+             return null !== (bh = null === (Bh = JW) || void 0 === Bh || null === (xh = Bh.gM) || void 0 === xh ? void 0 : xh.call(Bh, hh)) && void 0 !== bh ? bh : -1
```

#### 1090. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9814` → after: `L10326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10326) · [Before (L9814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9814)

```diff
-         console.error(`${ON} the frame telemetry didn't start`, GZ)
+         console.error(`${xn} the frame telemetry didn't start`, kh)
```

#### 1091. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9821-L9822` → after: `L10333-L10334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10333-L10334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10333-L10334) · [Before (L9821-L9822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9821-L9822)

```diff
-         const GZ = rC && null !== (QZ = null === (aZ = zg) || void 0 === aZ || null === (sZ = aZ.lastHeader) || void 0 === sZ ? void 0 : sZ.renderPending) && void 0 !== QZ ? QZ : 0;
-         ZZ && rC && null !== zg && (0, FG.k)() && (0, FG.q)(zg.headerWord(ya.fb.GpuTimed), zg.headerWord(ya.fb.GpuFrameUs)), (0, FG.m)(fZ, ZZ, Tv() && !(null !== Sy), GZ)
+         const kh = QW && null !== (Bh = null === (xh = an) || void 0 === xh || null === (Vh = xh.lastHeader) || void 0 === Vh ? void 0 : Vh.renderPending) && void 0 !== Bh ? Bh : 0;
+         hh && QW && null !== an && (0, Ak.k)() && (0, Ak.s)(an.headerWord(kx.Z.GpuTimed), an.headerWord(kx.Z.GpuFrameUs)), (0, Ak.l)(bh, hh, Wt() && !(null !== Sv), kh)
```

#### 1092. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9824` → after: `L10336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10336) · [Before (L9824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9824)

```diff
-         (0, FG.F)("frame", GZ), console.error(`${ON} the quality steps stopped`, GZ)
+         (0, Ak.K)("frame", kh), console.error(`${xn} the quality steps stopped`, kh)
```

#### 1093. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9838` → after: `L10355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10355) · [Before (L9838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9838)

```diff
-       console.error(`${ON} the frame telemetry threw: it stops`, ZZ)
+       console.error(`${xn} the frame telemetry threw: it stops`, hh)
```

#### 1094. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9843-L9844` → after: `L10360-L10361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10360-L10361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10360-L10361) · [Before (L9843-L9844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9843-L9844)

```diff
-       if ((0, Ay.c)().fire(ZZ), "message" === ZZ.type) {
-         if (JI++, ZZ.hg === pa.hd.ERROR && null !== tI) {
+       if ((0, Iv.b)().fire(hh), "message" === hh.type) {
+         if (zo++, hh.kv === Vx.$c.ERROR && null !== Eo) {
```

#### 1095. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9849` → after: `L10366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10366) · [Before (L9849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9849)

```diff
-           } = (0, BZ.i)((new TextDecoder).decode(ZZ.payload));
+           } = (0, uh.l)((new TextDecoder).decode(hh.payload));
```

#### 1096. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9851` → after: `L10368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10368) · [Before (L9851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9851)

```diff
-         } else if (ZZ.hg === ya.Nc.ResumeComplete) {
+         } else if (hh.kv === kx.Mc.ResumeComplete) {
```

#### 1097. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9857` → after: `L10374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10374) · [Before (L9857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9857)

```diff
-       ZZ.phase === pa.X.Left ? cI = ZZ.conn : ZZ.phase === pa.X.Activated && (null === (fZ = BI) || void 0 === fZ ? void 0 : fZ.conn) === ZZ.conn ? BI.activated = !0 : ZZ.phase === pa.X.Resumed ? function(ZZ) {
+       hh.phase === Vx.T.Left ? co = hh.conn : hh.phase === Vx.T.Activated && (null === (bh = fW) || void 0 === bh ? void 0 : bh.conn) === hh.conn ? fW.activated = !0 : hh.phase === Vx.T.Resumed ? function(hh) {
```

#### 1098. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9862` → after: `L10379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10379) · [Before (L9862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9862)

```diff
-         console.info(`${ON} the game resumed on conn ${ZZ}, waiting for its InitialInfo`);
+         console.info(`${xn} the game resumed on conn ${hh}, waiting for its InitialInfo`);
```

#### 1099. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9871` → after: `L10388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10388) · [Before (L9871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9871)

```diff
-       }(ZZ.conn) : ZZ.phase === pa.X.Held ? function(ZZ) {
+       }(hh.conn) : hh.phase === Vx.T.Held ? function(hh) {
```

#### 1100. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9874-L9875` → after: `L10391-L10392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10391-L10392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10391-L10392) · [Before (L9874-L9875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9874-L9875)

```diff
-           aZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.pendingHold) && void 0 !== fZ ? fZ : null;
-         if (null !== QZ && null !== aZ && aZ.conn === ZZ) return QZ.pendingHold = null, QZ.heldConn = ZZ, lI = 0, console.warn(`${ON} the core holds the game, reconnecting`), void QZ.resume.onDropped(aZ.token);
+           xh = null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.pendingHold) && void 0 !== bh ? bh : null;
+         if (null !== Bh && null !== xh && xh.conn === hh) return Bh.pendingHold = null, Bh.heldConn = hh, WW = 0, console.warn(`${xn} the core holds the game, reconnecting`), Bh.route.onDropped(xh.silent), void Bh.resume.onDropped(xh.token);
```

#### 1101. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9879` → after: `L10396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10396) · [Before (L9879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9879)

```diff
-           null === fZ || fZ.isStopped || (console.info(`${ON} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), cv(fZ, "close", ZZ))
+           null === bh || bh.isStopped || (console.info(`${xn} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), jH(bh, "close", hh))
```

#### 1102. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9881` → after: `L10398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10398) · [Before (L9881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9881)

```diff
-       }(ZZ.conn) : ZZ.phase === pa.X.Closed && (null === (QZ = YI) || void 0 === QZ || null === (aZ = QZ.pendingHold) || void 0 === aZ ? void 0 : aZ.conn) === ZZ.conn && (YI.heldConn === ZZ.conn ? function(ZZ) {
+       }(hh.conn) : hh.phase === Vx.T.Closed && (null === (Bh = OW) || void 0 === Bh || null === (xh = Bh.pendingHold) || void 0 === xh ? void 0 : xh.conn) === hh.conn && (OW.heldConn === hh.conn ? function(hh) {
```

#### 1103. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9884` → after: `L10401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10401) · [Before (L9884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9884)

```diff
-         zv(ZZ, "refused"), console.info(`${ON} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
+         sH(hh, "refused"), console.info(`${xn} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
```

#### 1104. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9887-L9890` → after: `L10404-L10407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10404-L10407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10404-L10407) · [Before (L9887-L9890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9887-L9890)

```diff
-       }(YI) : YI.pendingHold = null), ZZ.phase !== pa.X.Held && ZZ.phase !== pa.X.Left && ZZ.phase !== pa.X.Closed || (TI.add(ZZ.conn), ZZ.conn === FI && (FI = 0));
-       const yZ = Object.keys(pa.X).find((fZ => pa.X[fZ] === ZZ.phase)),
-         rZ = 0 === ZZ.code ? "" : ` (code ${ZZ.code})`;
-       console.info(`${ON} conn ${ZZ.conn}: ${null!==yZ&&void 0!==yZ?yZ:ZZ.phase}${rZ}, ${JI} raw messages so far`), (null === (sZ = dI) || void 0 === sZ ? void 0 : sZ.conn) !== ZZ.conn || ZZ.phase !== pa.X.Left && ZZ.phase !== pa.X.Closed || DK(null), PI !== ZZ.conn || ZZ.phase ! … [truncated]
+       }(OW) : OW.pendingHold = null), hh.phase !== Vx.T.Held && hh.phase !== Vx.T.Left && hh.phase !== Vx.T.Closed || (RW.add(hh.conn), hh.conn === ZW && (ZW = 0));
+       const vh = Object.keys(Vx.T).find((bh => Vx.T[bh] === hh.phase)),
+         Zh = 0 === hh.code ? "" : ` (code ${hh.code})`;
+       console.info(`${xn} conn ${hh.conn}: ${null!==vh&&void 0!==vh?vh:hh.phase}${Zh}, ${zo} raw messages so far`), (null === (Vh = Ao) || void 0 === Vh ? void 0 : Vh.conn) !== hh.conn || hh.phase !== Vx.T.Left && hh.phase !== Vx.T.Closed || vH(null), bW !== hh.conn || hh.phase ! … [truncated]
```

#### 1105. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9894` → after: `L10411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10411) · [Before (L9894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9894)

```diff
-         (0, ra.p)(NZ, `${ON} a connection listener threw`)
+         (0, Ox.m)(Rh, `${xn} a connection listener threw`)
```

#### 1106. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9900-L9905` → after: `L10417-L10422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10417-L10422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10417-L10422) · [Before (L9900-L9905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9900-L9905)

```diff
-       if ((0, gy.f)()) return;
-       (0, Ny.c)(KC);
-       const yZ = fZ === pa.qd.WEBGPU,
-         rZ = aZ === pa.qd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
-         NZ = aZ === pa.qd.RESTORE_LOST,
-         gZ = (0, ca.h)(KC),
+       if ((0, fv.d)()) return;
+       (0, tv.e)(JW);
+       const vh = bh === Vx.id.WEBGPU,
+         Zh = xh === Vx.id.PIPELINE_FAILED ? "pipeline_failed" : "lost",
+         Rh = xh === Vx.id.RESTORE_LOST,
+         nh = (0, lx.k)(JW),
```

#### 1107. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9907` → after: `L10424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10424) · [Before (L9907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9907)

```diff
-           let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, qQ.l)((0, vQ.j)()),
+           let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, TB.n)((0, oB.e)()),
```

#### 1108. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9909` → after: `L10426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10426) · [Before (L9909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9909)

```diff
-           return !("hidden" !== fZ || void 0 === ZZ || !(0, cQ.q)(ZZ)) && (0, AQ.f)(WQ, QZ, SQ)
+           return !("hidden" !== bh || void 0 === hh || !(0, mB.t)(hh)) && (0, lB.e)(CB, Bh, iB)
```

#### 1109. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9911` → after: `L10428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10428) · [Before (L9911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9911)

```diff
-         KZ = yZ && (0, qQ.p)(gC.adapter, QZ, "lost" === rZ, NZ && !IZ);
+         Th = vh && (0, TB.o)(pW.adapter, Bh, "lost" === Zh, Rh && !oh);
```

#### 1110. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9913` → after: `L10430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10430) · [Before (L9913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9913)

```diff
-       const vZ = yZ && !IZ ? (0, na.Mb)(rZ, sZ, gZ) : null;
+       const Hh = vh && !oh ? (0, Kx.yb)(Zh, Vh, nh) : null;
```

#### 1111. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9916-L9917` → after: `L10433-L10434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10433-L10434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10433-L10434) · [Before (L9916-L9917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9916-L9917)

```diff
-         const fZ = void 0 === gZ ? "" : ` (${gZ.message})`;
-         return void ZZ.crash(ys.RENDER_RELOAD_SITE, new Error(`${(0,ys.renderReloadMessage)("webgpu",rZ,QZ)} and ${vZ}${fZ}`))
+         const bh = void 0 === nh ? "" : ` (${nh.message})`;
+         return void hh.crash(ZV.RENDER_RELOAD_SITE, new Error(`${(0,ZV.renderReloadMessage)("webgpu",Zh,Bh)} and ${Hh}${bh}`))
```

#### 1112. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9920-L9921` → after: `L10437-L10438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10437-L10438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10437-L10438) · [Before (L9920-L9921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9920-L9921)

```diff
-       if ("lost" === rZ && (0, gy.x)(), !yZ) {
-         if (ZK.gaveUp(), !(0, wf.l)()) {
+       if ("lost" === Zh && (0, fv.A)(), !vh) {
+         if (mT.gaveUp(), !(0, Ub.i)()) {
```

#### 1113. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9923-L9924` → after: `L10440-L10441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10440-L10441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10440-L10441) · [Before (L9923-L9924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9923-L9924)

```diff
-           const fZ = void 0 === gZ ? "" : ` (${gZ.message})`;
-           return void ZZ.crash(ys.RENDER_RELOAD_SITE, new ys.GraphicsLostError(`${(0,ys.renderReloadMessage)(uZ,rZ,QZ)} and ${wf.e}${fZ}`))
+           const bh = void 0 === nh ? "" : ` (${nh.message})`;
+           return void hh.crash(ZV.RENDER_RELOAD_SITE, new ZV.GraphicsLostError(`${(0,ZV.renderReloadMessage)(th,Zh,Bh)} and ${Ub.c}${bh}`))
```

#### 1114. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9926` → after: `L10443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10443) · [Before (L9926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9926)

```diff
-         console.warn(`${ON} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
+         console.warn(`${xn} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
```

#### 1115. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9935` → after: `L10452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10452) · [Before (L9935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9935)

```diff
-         hiddenRestores: LQ.c.restored,
+         hiddenRestores: YB.b.restored,
```

#### 1116. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9937-L9938` → after: `L10454-L10455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10454-L10455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10454-L10455) · [Before (L9937-L9938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9937-L9938)

```diff
-         hiddenRestoreFallback: aZ === pa.qd.LOST ? LQ.c.fallback : null
-       }), (0, gy.o)();
+         hiddenRestoreFallback: xh === Vx.id.LOST ? YB.b.fallback : null
+       }), (0, fv.r)();
```

#### 1117. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9942` → after: `L10459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10459) · [Before (L9942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9942)

```diff
-       (0, CZ.f)() ? (0, pQ.e)().then(qZ): qZ()
+       (0, Wh.f)() ? (0, xB.g)().then(fh): fh()
```

#### 1118. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9946` → after: `L10463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10463) · [Before (L9946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9946)

```diff
-       (0, gy.o)(), fK.forget(), null === dI && null === tI || (0, Xs.f)(), queueMicrotask((() => {
+       (0, fv.r)(), wT.forget(), null === Ao && null === Eo || (0, JV.g)(), queueMicrotask((() => {
```

#### 1119. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9953` → after: `L10470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10470) · [Before (L9953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9953)

```diff
-         (0, pQ.f)().then(Cf.d)
+         (0, xB.i)().then(Wb.f)
```

#### 1120. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9976` → after: `L10493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10493) · [Before (L9976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9976)

```diff
-         yZ && "all" !== aZ && !document.hidden && Xu("backlog", `a shown tab's net-in is ${ZZ.rings.net.cursor} bytes behind: one frame reads it all`);
+         vh && "all" !== xh && !document.hidden && hf("backlog", `a shown tab's net-in is ${hh.rings.net.cursor} bytes behind: one frame reads it all`);
```

#### 1121. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9986` → after: `L10503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10503) · [Before (L9986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9986)

```diff
-           cI = null, bI = !1, (0, RQ.P)(), null === (yZ = Fg) || void 0 === yZ || yZ.beforeFrame(), sp(NI, ZZ), (0, RQ.J)(NI, au), hI = !0;
+           co = null, Do = !1, (0, GB.C)(), null === (vh = Oo) || void 0 === vh || vh.beforeFrame(), RO(Qo, hh), (0, GB.y)(Qo, it), Fo = !0;
```

#### 1122. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9989` → after: `L10506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10506) · [Before (L9989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9989)

```diff
-           null !== bg && null !== LQ.c.beforeFrame(bg, NI, "game", qZ) && (null === (hZ = CC) || void 0 === hZ || hZ(ZZ));
+           null !== zn && null !== YB.b.beforeFrame(zn, Qo, "game", fh) && (null === (Kh = IW) || void 0 === Kh || Kh(hh));
```

#### 1123. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9992` → after: `L10509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10509) · [Before (L9992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9992)

```diff
-           vI = CZ ? KI : CI;
+           So = Wh ? Jo : Io;
```

#### 1124. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10008-L10009` → after: `L10525-L10526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10525-L10526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10525-L10526) · [Before (L10008-L10009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10008-L10009)

```diff
-           nC.observe(null !== (NZ = null === (gZ = ZZ.lastHeader) || void 0 === gZ ? void 0 : gZ.chunksCancelled) && void 0 !== NZ ? NZ : 0);
-           const cZ = (0, nQ.b)(JZ);
+           qW.observe(null !== (Rh = null === (nh = hh.lastHeader) || void 0 === nh ? void 0 : nh.chunksCancelled) && void 0 !== Rh ? Rh : 0);
+           const Ch = (0, XB.d)(lh);
```

#### 1125. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10013-L10014` → after: `L10530-L10531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10530-L10531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10530-L10531) · [Before (L10013-L10014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10013-L10014)

```diff
-           cZ && ((0, mf.c)(), (0, vQ.e)(NI), uI = NI, DC.frame(NI), jC.end());
-           !pZ && (0, FG.k)() && (0, FG.r)(performance.now() - vZ, CZ);
+           Ch && ((0, yb.e)(), (0, oB.b)(Qo), ao = Qo, vT.frame(Qo), XT.end());
+           !Oh && (0, Ak.k)() && (0, Ak.t)(performance.now() - Hh, Wh);
```

#### 1126. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10025` → after: `L10542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10542) · [Before (L10025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10025)

```diff
-           null !== cI && (null === bZ || void 0 === bZ ? void 0 : bZ.conn) === cI && cu(bZ, Qf.g);
+           null !== co && (null === ih || void 0 === ih ? void 0 : ih.conn) === co && Gt(ih, Bb.n);
```

#### 1127. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10027` → after: `L10544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10544) · [Before (L10027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10027)

```diff
-             const fZ = mC.frame(RC, ZZ.headerWord(ya.fb.LoadSteps));
+             const bh = TT.frame(WT, hh.headerWord(kx.Z.LoadSteps));
```

#### 1128. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10030` → after: `L10547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10547) · [Before (L10030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10030)

```diff
-               dI === fZ && RC !== fZ && (0, uZ.A)()
+               Ao === bh && WT !== bh && (0, th.C)()
```

#### 1129. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10034-L10035` → after: `L10551-L10552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10551-L10552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10551-L10552) · [Before (L10034-L10035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10034-L10035)

```diff
-             const fZ = 0 !== (ZZ.headerWord(ya.fb.LoadSteps) & ya.ob.JoinPreload);
-             fZ !== HI && (HI = fZ, (0, ys.setCrashAdPreload)(fZ), (0, Ks.$)())
+             const bh = 0 !== (hh.headerWord(kx.Z.LoadSteps) & kx.fb.JoinPreload);
+             bh !== hW && (hW = bh, (0, ZV.setCrashAdPreload)(bh), (0, HV.Z)())
```

#### 1130. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10037` → after: `L10554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10554) · [Before (L10037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10037)

```diff
-             var fZ, aZ, sZ, GZ, pZ;
+             var bh, xh, Vh, kh, Oh, vh;
```

#### 1131. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10039-L10040` → after: `L10556-L10557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10556-L10557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10556-L10557) · [Before (L10039-L10040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10039-L10040)

```diff
-             const yZ = ZZ.headerWord(ya.fb.LoadSteps);
-             null === kC || RC === dI && !kC.frame(NI, 0 !== (yZ & ya.rb.TerrainDrawn)) || (kC = null);
+             const Zh = hh.headerWord(kx.Z.LoadSteps);
+             null === VT || WT === Ao && !VT.frame(Qo, 0 !== (Zh & kx.jb.TerrainDrawn)) || (VT = null);
```

#### 1132. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10042` → after: `L10559-L10560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10559-L10560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10559-L10560) · [Before (L10042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10042)

```diff
-             if (0 === (yZ & ya.ob.PlayerBound)) return;
+             null !== (bh = OT) && void 0 !== bh && bh.frame(Qo) && (OT = null);
+             if (0 === (Zh & kx.fb.PlayerBound)) return;
```

#### 1133. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10047-L10049` → after: `L10565-L10572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10565-L10572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10565-L10572) · [Before (L10047-L10049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10047-L10049)

```diff
-             const gZ = null !== (fZ = null === rZ || void 0 === rZ ? void 0 : rZ.firstView) && void 0 !== fZ ? fZ : pa.yb.NotYet;
-             if (rC && gZ === pa.yb.NotYet) return void(0, Us.q)();
-             if (dC && (!0 !== (null === (aZ = (0, Zf.h)()) || void 0 === aZ ? void 0 : aZ.isSessionLive) || !NZ)) return;
+             const oh = null !== (xh = null === Rh || void 0 === Rh ? void 0 : Rh.firstView) && void 0 !== xh ? xh : Vx.ob.NotYet;
+             if (QW && oh === Vx.ob.NotYet) return void(0, sV.n)();
+             const Wh = !0 === (null === (Vh = (0, hb.h)()) || void 0 === Vh ? void 0 : Vh.isSessionLive);
+             if (AW && (0, fv.F)()) {
+               const hh = Wh && !document.hidden && 0 !== (Zh & kx.fb.ProgramsAlone);
+               hT.frame(Ao, performance.now(), hh)
+             }
+             if (AW && (!Wh || !nh)) return;
```

#### 1134. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10051` → after: `L10574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10574) · [Before (L10051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10051)

```diff
-             RC = dI, jC.shown(), (0, xp.d)().view(), rC && null !== DI && (0, Cp.f)(DI.game, null !== (IZ = ZZ.firstViewTerrainCodes()) && void 0 !== IZ ? IZ : []);
+             WT = Ao, XT.shown(), (0, Bv.e)().view(), QW && null !== kW && (0, XO.g)(kW.game, null !== (Th = hh.firstViewTerrainCodes()) && void 0 !== Th ? Th : []);
```

#### 1135. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10056-L10057` → after: `L10579-L10580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10579-L10580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10579-L10580) · [Before (L10056-L10057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10056-L10057)

```diff
-                   (0, Us.n)((() => {
-                     dI === CZ && (0, uZ.w)(ZZ)
+                   (0, sV.j)((() => {
+                     Ao === Hh && (0, th.y)(hh)
```

#### 1136. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10069-L10070` → after: `L10592-L10593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10592-L10593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10592-L10593) · [Before (L10069-L10070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10069-L10070)

```diff
-               }(), YQ(CZ, lu), dC) return;
-             dC = !0, YC.done(), DC.shown(), performance.mark(ey.e), null === (GZ = SC) || void 0 === GZ || GZ.view(), (0, KG.l)("render") && Promise.all([QZ.e(105), QZ.e(66)]).then((() => QZ(8067))).then((ZZ => {
+               }(), cB(Hh, Kf), AW) return void((0, fv.F)() && (0, th.T)(hT.ms));
+             AW = !0, (0, ZV.countGlOpenBack)(), ZT.done(), vT.shown(), performance.mark(Nv.e), null === (Oh = GW) || void 0 === Oh || Oh.view(), (0, nk.m)("render") && Promise.all([Bh.e(106), Bh.e(67)]).then((() => Bh(8104))).then((hh => {
```

#### 1137. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10080` → after: `L10603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10603) · [Before (L10080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10080)

```diff
-             null !== vZ && (0, uZ.ab)("wasm_view_links", KZ, (0, zZ.Hc)(vZ));
+             null !== Kh && (0, th.rb)("wasm_view_links", fh, (0, Xh.Qc)(Kh));
```

#### 1138. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10083-L10084` → after: `L10606-L10608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10606-L10608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10606-L10608) · [Before (L10083-L10084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10083-L10084)

```diff
-               oZ = rC ? ZZ.readFirstViewWait(qZ, null !== hZ && void 0 !== hZ ? hZ : 0) : null;
-             null !== oZ && (0, uZ.$)(oZ);
+               lh = QW ? hh.readFirstViewWait(mh, null !== wh && void 0 !== wh ? wh : 0) : null;
+             null !== lh && (0, th.nb)(lh);
+             QW && (0, KO.c)(hh);
```

#### 1139. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10086-L10087` → after: `L10610-L10611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10610-L10611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10610-L10611) · [Before (L10086-L10087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10086-L10087)

```diff
-             if (rC && gZ !== pa.yb.Drawn) {
-               const fZ = gZ === pa.yb.HeldBackstop ? "held_draws" : "long",
+             if (QW && oh !== Vx.ob.Drawn) {
+               const bh = oh === Vx.ob.HeldBackstop ? "held_draws" : "long",
```

#### 1140. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10091` → after: `L10615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10615) · [Before (L10091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10091)

```diff
-               if (console.warn(`${ON} playable at ${KZ} ms on the first view's ${fZ} backstop, ${QZ}: it wasn't drawn whole in time`), nZ = {
+               if (console.warn(`${xn} playable at ${fh} ms on the first view's ${bh} backstop, ${Bh}: it wasn't drawn whole in time`), Ch = {
```

#### 1141. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10094` → after: `L10618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10618) · [Before (L10094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10094)

```diff
-                 }, (0, uZ.ab)("wasm_view_backstop", KZ, `${fZ}:${QZ}`), "held_draws" === fZ && (VC = function(ZZ, fZ) {
+                 }, (0, th.rb)("wasm_view_backstop", fh, `${bh}:${Bh}`), "held_draws" === bh && (kT = function(hh, bh) {
```

#### 1142. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10096` → after: `L10620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10620) · [Before (L10096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10096)

```diff
-                   return (0, uZ.Y)({
+                   return (0, th.jb)({
```

#### 1143. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10102-L10103` → after: `L10626-L10627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10626-L10627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10626-L10627) · [Before (L10102-L10103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10102-L10103)

```diff
-                 const fZ = null !== (JZ = null === (cZ = DI) || void 0 === cZ ? void 0 : cZ.game) && void 0 !== JZ ? JZ : "";
-                 kC = new ds.e((() => {
+                 const bh = null !== (ih = null === (Yh = kW) || void 0 === Yh ? void 0 : Yh.game) && void 0 !== ih ? ih : "";
+                 VT = new SV.b((() => {
```

#### 1144. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10117` → after: `L10641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10641) · [Before (L10117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10117)

```diff
-                         Ky: CZ
+                         zZ: Wh
```

#### 1145. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10123` → after: `L10647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10647) · [Before (L10123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10123)

```diff
-                       worldgen: null !== (aZ = null === (sZ = tg) || void 0 === sZ ? void 0 : sZ.state) && void 0 !== aZ ? aZ : "idle",
+                       worldgen: null !== (xh = null === (Vh = An) || void 0 === Vh ? void 0 : Vh.state) && void 0 !== xh ? xh : "idle",
```

#### 1146. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10125` → after: `L10649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10649) · [Before (L10125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10125)

```diff
-                       pingSentId: ZZ.headerWord(ya.fb.PingSent),
+                       pingSentId: hh.headerWord(kx.Z.PingSent),
```

#### 1147. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10127` → after: `L10651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10651) · [Before (L10127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10127)

```diff
-                       pingAnswered: null !== (GZ = null === (pZ = bC) || void 0 === pZ ? void 0 : pZ.lastAnsweredPing()) && void 0 !== GZ ? GZ : null,
+                       pingAnswered: null !== (kh = null === (Oh = DW) || void 0 === Oh ? void 0 : Oh.lastAnsweredPing()) && void 0 !== kh ? kh : null,
```

#### 1148. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10133` → after: `L10657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10657) · [Before (L10133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10133)

```diff
-                   }(ZZ), cg), (0, xf.r)("noTerrain")
+                   }(hh), qn), (0, rb.q)("noTerrain")
```

#### 1149. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10136-L10137` → after: `L10660-L10668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10660-L10668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10660-L10668) · [Before (L10136-L10137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10136-L10137)

```diff
-             } else console.info(`${ON} playable at ${KZ} ms${rC?"":" (no renderer)"}`);
-             null === (pZ = WC) || void 0 === pZ || pZ.playable({
+             } else console.info(`${xn} playable at ${fh} ms${QW?"":" (no renderer)"}`);
+             OT = Mv({
+               readCounts: hh => {
+                 var bh, Bh, xh;
+                 return (null === (bh = Ao) || void 0 === bh ? void 0 : bh.conn) === ZW && null !== (Bh = null === (xh = an) || void 0 === xh ? void 0 : xh.readFillCounts(hh)) && void 0 !== Bh && Bh
+               },
+               readPosition: ot,
+               renderDistance: xf
+             }, fh), null === (vh = eW) || void 0 === vh || vh.playable({
```

#### 1150. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10142-L10146` → after: `L10673-L10677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10673-L10677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10673-L10677) · [Before (L10142-L10146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10142-L10146)

```diff
-             }), setTimeout(zC, 0), (0, sQ.g)().catch((ZZ => {
-               console.error(`${ON} item sprites didn't load, so item particles show the missing texture`, ZZ)
-             })), ip.c.warm()
-           }(ZZ), cZ && null !== dI && 0 !== (ZZ.headerWord(ya.fb.LoadSteps) & ya.rb.MeshLanded) && (lC = dI), (0, Hp.j)(null !== dI && lC === dI && RC !== dI), (0, Hp.m)(null !== dI), (0, Hp.q)(null !== dI && RC === dI));
-           (0, Pa.K)(ZZ, {
+             }), setTimeout(gW, 0), (0, bB.e)().catch((hh => {
+               console.error(`${xn} item sprites didn't load, so item particles show the missing texture`, hh)
+             })), DO.d.warm()
+           }(hh), Ch && null !== Ao && 0 !== (hh.headerWord(kx.Z.LoadSteps) & kx.jb.MeshLanded) && (HT = Ao), (0, jO.l)(null !== Ao && HT === Ao && WT !== Ao), (0, jO.n)(null !== Ao), (0, jO.q)(null !== Ao && WT === Ao));
+           (0, Fx.M)(hh, {
```

#### 1151. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10153` → after: `L10684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10684) · [Before (L10153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10153)

```diff
-               (0, Zp.b)(fZ)
+               (0, kO.e)(bh)
```

#### 1152. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10155-L10156` → after: `L10686-L10687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10686-L10687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10686-L10687) · [Before (L10155-L10156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10155-L10156)

```diff
-               if ((0, ra.i)(AZ)) {
-                 ZZ.crashOn(Pa.f, AZ);
+               if ((0, Ox.g)(Yh)) {
+                 hh.crashOn(Fx.j, Yh);
```

#### 1153. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10159` → after: `L10690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10690) · [Before (L10159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10159)

```diff
-               console.error(`${Qp} an input action listener threw`, AZ)
+               console.error(`${vO} an input action listener threw`, Yh)
```

#### 1154. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10162` → after: `L10693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10693) · [Before (L10162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10162)

```diff
-           }(ZZ), sZ && (0, oQ.e)();
+           }(hh), Vh && (0, fB.d)();
```

#### 1155. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10171` → after: `L10702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10702) · [Before (L10171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10171)

```diff
-       console.error(`${ON} a frame-start listener threw`, ZZ)
+       console.error(`${xn} a frame-start listener threw`, hh)
```

#### 1156. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10180` → after: `L10711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10711) · [Before (L10180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10180)

```diff
-       console.error(`${ON} a before-frame listener threw`, ZZ)
+       console.error(`${xn} a before-frame listener threw`, hh)
```

#### 1157. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10196-L10197` → after: `L10727-L10728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10727-L10728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10727-L10728) · [Before (L10196-L10197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10196-L10197)

```diff
-         bound: 0 !== (yZ & ya.ob.PlayerBound),
-         preload: 0 !== (yZ & ya.ob.JoinPreload),
+         bound: 0 !== (vh & kx.fb.PlayerBound),
+         preload: 0 !== (vh & kx.fb.JoinPreload),
```

#### 1158. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10199` → after: `L10730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10730) · [Before (L10199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10199)

```diff
-         renderPending: null !== (fZ = null === (QZ = aZ.lastHeader) || void 0 === QZ ? void 0 : QZ.renderPending) && void 0 !== fZ ? fZ : 0,
+         renderPending: null !== (bh = null === (Bh = xh.lastHeader) || void 0 === Bh ? void 0 : Bh.renderPending) && void 0 !== bh ? bh : 0,
```

#### 1159. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10201` → after: `L10732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10732) · [Before (L10201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10201)

```diff
-         canvasEmpty: null !== cC && (0, Es.f)(cC.element, cC.canvas)
+         canvasEmpty: null !== cW && (0, aV.i)(cW.element, cW.canvas)
```

#### 1160. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10203` → after: `L10734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10734) · [Before (L10203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10203)

```diff
-       rZ.bound && null === rZ.wait && console.warn(`${ON} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, ys.reportFirstViewUnshown)(TC, sZ, rZ, pZ, cg), "hidden" !== ZZ && "pagehide" !== ZZ || (0, ys.flushCrashReports)(Cf.b)
+       Zh.bound && null === Zh.wait && console.warn(`${xn} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, ZV.reportFirstViewUnshown)(oT, Vh, Zh, Oh, qn), "hidden" !== hh && "pagehide" !== hh || (0, ZV.flushCrashReports)(Wb.b)
```

#### 1161. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10207` → after: `L10738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10738) · [Before (L10207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10207)

```diff
-       document.hidden ? (wC = !0, su(yu())) : DC.pageShown(performance.now())
+       document.hidden ? (fT = !0, hT.hidden(performance.now()), Yt(pt())) : vT.pageShown(performance.now())
```

#### 1162. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10215` → after: `L10746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10746) · [Before (L10215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10215)

```diff
-       return (0, Va.d)(performance.now()) ? "ad" : "hidden"
+       return (0, zx.b)(performance.now()) ? "ad" : "hidden"
```

#### 1163. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10220` → after: `L10751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10751) · [Before (L10220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10220)

```diff
-       return !0 === (null === (ZZ = zg) || void 0 === ZZ ? void 0 : ZZ.isStopped) || rK || (0, gy.f)()
+       return !0 === (null === (hh = an) || void 0 === hh ? void 0 : hh.isStopped) || pT || (0, fv.d)()
```

#### 1164. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10225` → after: `L10756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10756) · [Before (L10225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10225)

```diff
-       return null !== (ZZ = null !== (fZ = null === (QZ = DI) || void 0 === QZ ? void 0 : QZ.game) && void 0 !== fZ ? fZ : iI) && void 0 !== ZZ ? ZZ : ""
+       return null !== (hh = null !== (bh = null === (Bh = kW) || void 0 === Bh ? void 0 : Bh.game) && void 0 !== bh ? bh : uo) && void 0 !== hh ? hh : ""
```

#### 1165. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10229` → after: `L10760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10760) · [Before (L10229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10229)

```diff
-       OC || (OC = !0, YC.start(performance.now(), document.hidden, Ag && null !== zg ? "core_ready" : "boot") && (FC = !0, document.addEventListener("visibilitychange", Cu), window.addEventListener("pagehide", Ku), QK && (rZ.l.subscribe("leftPlayPage", (() => {
+       RT || (RT = !0, ZT.start(performance.now(), document.hidden, cn && null !== an ? "core_ready" : "boot") && (nT = !0, document.addEventListener("visibilitychange", Nt), window.addEventListener("pagehide", gt), lT && (Zh.i.subscribe("leftPlayPage", (() => {
```

#### 1166. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10231` → after: `L10762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10762) · [Before (L10231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10231)

```diff
-       })), rZ.l.subscribe("joinFailed", (() => {
+       })), Zh.i.subscribe("joinFailed", (() => {
```

#### 1167. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10238` → after: `L10769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10769) · [Before (L10238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10238)

```diff
-       if (ru() || "left" !== ZZ && QK && !(0, ka.e)(window.location.pathname)) return void YC.done();
+       if (dt() || "left" !== hh && lT && !(0, qx.d)(window.location.pathname)) return void ZT.done();
```

#### 1168. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10242` → after: `L10773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10773) · [Before (L10242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10242)

```diff
-       const GZ = null !== (fZ = null === (QZ = (0, CZ.e)()) || void 0 === QZ ? void 0 : QZ.endedAt) && void 0 !== fZ ? fZ : null,
+       const kh = null !== (bh = null === (Bh = (0, Wh.d)()) || void 0 === Bh ? void 0 : Bh.endedAt) && void 0 !== bh ? bh : null,
```

#### 1169. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10245-L10246` → after: `L10776-L10777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10776-L10777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10776-L10777) · [Before (L10245-L10246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10245-L10246)

```diff
-         matchmaking: (0, fQ.d)(),
-         pack: (0, qZ.b)(),
+         matchmaking: (0, ub.c)(),
+         pack: (0, fh.d)(),
```

#### 1170. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10261` → after: `L10792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10792) · [Before (L10261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10261)

```diff
-         QZ = (0, Zf.r)(),
+         Bh = (0, hb.q)(),
```

#### 1171. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10263` → after: `L10794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10794) · [Before (L10263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10263)

```diff
-         sZ = ZZ.headerWord(ya.fb.LoadSteps);
+         Vh = hh.headerWord(kx.Z.LoadSteps);
```

#### 1172. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10265` → after: `L10796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10796) · [Before (L10265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10265)

```diff
-         cause: (0, ds.m)(sZ, aZ),
+         cause: (0, SV.i)(Vh, xh),
```

#### 1173. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10286` → after: `L10817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10817) · [Before (L10286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10286)

```diff
-         return 0 !== (ZZ & ya.rb[QZ])
+         return 0 !== (hh & kx.jb[Bh])
```

#### 1174. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10299` → after: `L10830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10830) · [Before (L10299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10299)

```diff
-           aZ = iC.take(ZZ.headerWord(ya.fb.LoadSteps), {
+           xh = uW.take(hh.headerWord(kx.Z.LoadSteps), {
```

#### 1175. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10306` → after: `L10837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10837) · [Before (L10306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10306)

```diff
-         for (const GZ of qu(aZ))(0, uZ.H)(GZ, sZ)
+         for (const kh of qt(xh))(0, th.P)(kh, Vh)
```

#### 1176. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10308-L10309` → after: `L10839-L10840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10839-L10840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10839-L10840) · [Before (L10308-L10309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10308-L10309)

```diff
-       if (null === HC && ou() && (HC = performance.now()), null === dI || 0 === (ZZ.headerWord(ya.fb.LoadSteps) & ya.ob.PlayerBound) ? UC = null : UC ??= performance.now(), null === tI && null === dI) return;
-       null === HC || PC || (PC = !0, (0, uZ.ab)("wasm_startup_loaded", HC));
+       if (null === bT && Dt() && (bT = performance.now()), null === Ao || 0 === (hh.headerWord(kx.Z.LoadSteps) & kx.fb.PlayerBound) ? xT = null : xT ??= performance.now(), null === Eo && null === Ao) return;
+       null === bT || BT || (BT = !0, (0, th.rb)("wasm_startup_loaded", bT));
```

#### 1177. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10311-L10312` → after: `L10842-L10843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10842-L10843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10842-L10843) · [Before (L10311-L10312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10311-L10312)

```diff
-       null !== dI ? QZ = -1 : !0 === (null === (fZ = BI) || void 0 === fZ ? void 0 : fZ.activated) && (QZ = ~ya.rb.TerrainDrawn);
-       const aZ = ZZ.headerWord(ya.fb.LoadSteps) & QZ & ~tC;
+       null !== Ao ? Bh = -1 : !0 === (null === (bh = fW) || void 0 === bh ? void 0 : bh.activated) && (Bh = ~kx.jb.TerrainDrawn);
+       const xh = hh.headerWord(kx.Z.LoadSteps) & Bh & ~EW;
```

#### 1178. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10316-L10317` → after: `L10847-L10848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10847-L10848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10847-L10848) · [Before (L10316-L10317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10316-L10317)

```diff
-       0 !== (aZ & ya.rb.PlayerChunk) && (YC.done(), DC.playerChunk(sZ, document.hidden), TC = Nu(), (0, ys.warmCrashCounts)());
-       for (const GZ of qu(aZ))(0, uZ.ab)(GZ, sZ)
+       0 !== (xh & kx.jb.PlayerChunk) && (ZT.done(), vT.playerChunk(Vh, document.hidden), oT = It(), (0, ZV.warmCrashCounts)());
+       for (const kh of qt(xh))(0, th.rb)(kh, Vh)
```

#### 1179. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10349-L10350` → after: `L10880-L10881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10880-L10881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10880-L10881) · [Before (L10349-L10350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10349-L10350)

```diff
-       var ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ;
-       rK = !0, BC.stop(), jC.end(), (0, Ry.endLookDebugTake)(), Kr = null, qv(), (0, RQ.N)().unlockPointer(), (0, RQ.K)(null), null === (ZZ = Tg) || void 0 === ZZ || ZZ(), Tg = null, null === (fZ = (0, Zf.r)()) || void 0 === fZ || fZ.followCursorAim(null), (0, oQ.P)(), (0, Zf.e)( … [truncated]
+       var hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh, Kh, mh;
+       pT = !0, KT.stop(), XT.end(), null === (hh = OT) || void 0 === hh || hh.stopped(), OT = null, (0, kZ.endLookDebugTake)(), QZ = null, FH(), (0, GB.B)().unlockPointer(), (0, GB.z)(null), null === (bh = vo) || void 0 === bh || bh(), vo = null, null === (Bh = (0, hb.q)()) || vo … [truncated]
```

#### 1180. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10352` → after: `L10883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10883) · [Before (L10352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10352)

```diff
-       kg = null, oZ && (oZ.stop(), Yu(oZ)), null === (KZ = jg) || void 0 === KZ || KZ.dispose(), jg = null, null === (vZ = Bg) || void 0 === vZ || vZ.dispose(), Bg = null, Rg = null, null === (uZ = lg) || void 0 === uZ || uZ(), lg = null, null === (qZ = Og) || void 0 === qZ || qZ … [truncated]
+       bo = null, wh && (wh.stop(), Wf(wh)), null === (Hh = To) || void 0 === Hh || Hh.dispose(), To = null, null === (th = Ho) || void 0 === th || th.dispose(), Ho = null, Zo = null, null === (fh = no) || void 0 === fh || fh(), no = null, null === (Xh = ko) || void 0 === Xh || Xh … [truncated]
```

#### 1181. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10358-L10359` → after: `L10889-L10890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10889-L10890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10889-L10890) · [Before (L10358-L10359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10358-L10359)

```diff
-         console.warn(`${ON} the sky's images didn't release`, JZ)
-       }(0, Pp.g)(null), null === (hZ = ug) || void 0 === hZ || hZ.pagePreviews().endSession(null === (0, Df.n)())
+         console.warn(`${xn} the sky's images didn't release`, Ch)
+       }(0, eO.i)(null), null === (mh = Jn) || void 0 === mh || mh.pagePreviews().endSession(null === (0, zb.l)())
```

#### 1182. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10363` → after: `L10894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10894) · [Before (L10363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10363)

```diff
-       if (!(0, NZ.e)() || null !== KK) return;
+       if (!(0, Rh.f)() || null !== aT) return;
```

#### 1183. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10371` → after: `L10902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10902) · [Before (L10371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10371)

```diff
-           aZ = !0, sZ || (0, xp.d)().releaseHeld(), null !== fZ && (clearTimeout(fZ), fZ = null), null === (ZZ = QZ) || void 0 === ZZ || ZZ(), QZ = null, KK === GZ && (KK = null)
+           xh = !0, Vh || (0, Bv.e)().releaseHeld(), null !== bh && (clearTimeout(bh), bh = null), null === (hh = Bh) || void 0 === hh || hh(), Bh = null, aT === kh && (aT = null)
```

#### 1184. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10386` → after: `L10917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10917) · [Before (L10386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10386)

```diff
-               on: (0, NZ.e)(),
+               on: (0, Rh.f)(),
```

#### 1185. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10396` → after: `L10927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10927) · [Before (L10396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10396)

```diff
-               loaderCan: (0, Yf.e)()
+               loaderCan: (0, cb.d)()
```

#### 1186. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10441` → after: `L10972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10972) · [Before (L10441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10441)

```diff
-               gZ = (0, Df.q)()
+               nh = (0, zb.m)()
```

#### 1187. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10448` → after: `L10979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10979) · [Before (L10448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10448)

```diff
-             null === (aZ = gK) || void 0 === aZ || null === (sZ = aZ.__destroy_into_raw) || void 0 === sZ || sZ.call(aZ), gK = null, (0, BQ.B)(null), zg = null, bg = null, Ng = null, gg = null, rC = !1, KC = null, (0, JQ.f)(null), NC = null, cC = null, fI = null, ZI = !1, AK.forg … [truncated]
+             null === (xh = IT) || void 0 === xh || null === (Vh = xh.__destroy_into_raw) || void 0 === Vh || Vh.call(xh), IT = null, (0, MB.A)(null), an = null, zn = null, Yn = null, Qn = null, QW = !1, JW = null, (0, KB.e)(null), LW = null, cW = null, fo = null, to = !1, GT.forg … [truncated]
```

#### 1188. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10450` → after: `L10981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10981) · [Before (L10450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10450)

```diff
-             GK = null, null !== KZ && dQ.d.drop(KZ.surface);
+             YT = null, null !== Th && dB.b.drop(Th.surface);
```

#### 1189. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10456` → after: `L10987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10987) · [Before (L10456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10456)

```diff
-               console.warn(`${ON} the old core's memory would not detach its views`, uZ)
+               console.warn(`${xn} the old core's memory would not detach its views`, th)
```

#### 1190. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10458-L10459` → after: `L10989-L10990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10989-L10990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10989-L10990) · [Before (L10458-L10459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10458-L10459)

```diff
-             if ((0, Uy.d)(), !(0, Yf.s)()) return void Mv("the loader kept the core's instance as it recycled");
-             gZ = null, Ag = !1, Lg = Sg(), rK = !1, CK = !0, vK++, Jg.resume(), (0, gy.c)(), globalThis.__bloxdCoreRecycles = vK, console.info(`${ON} core recycled: ${IZ.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-NZ)} ms`)
+             if ((0, yv.h)(), !(0, cb.u)()) return void AH("the loader kept the core's instance as it recycled");
+             nh = null, cn = !1, en = jn(), pT = !1, ST = !0, NT++, sn.resume(), (0, fv.c)(), globalThis.__bloxdCoreRecycles = NT, console.info(`${xn} core recycled: ${oh.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-Rh)} ms`)
```

#### 1191. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10461-L10462` → after: `L10992-L10993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10992-L10993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10992-L10993) · [Before (L10461-L10462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10461-L10462)

```diff
-           const KZ = null !== (rZ = null === (gZ = ug) || void 0 === gZ ? void 0 : gZ.pagePreviews()) && void 0 !== rZ ? rZ : null;
-           if ("previews" !== IZ.wait || null === KZ) return "poll" !== IZ.wait || performance.now() - pZ >= 15e3 ? (GZ.cancel(), void console.info(`${ON} core kept: ${IZ.reason}`)) : void yZ();
+           const Th = null !== (Zh = null === (nh = Jn) || void 0 === nh ? void 0 : nh.pagePreviews()) && void 0 !== Zh ? Zh : null;
+           if ("previews" !== oh.wait || null === Th) return "poll" !== oh.wait || performance.now() - Oh >= 15e3 ? (kh.cancel(), void console.info(`${xn} core kept: ${oh.reason}`)) : void vh();
```

#### 1192. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10467` → after: `L10998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10998) · [Before (L10467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10467)

```diff
-       (0, NZ.d)().then((ZZ => {
+       (0, Rh.b)().then((hh => {
```

#### 1193. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10469` → after: `L11000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11000) · [Before (L10469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10469)

```diff
-           if (null !== ZZ) return GZ.cancel(), void console.info(`${ON} core kept: ${ZZ}`);
+           if (null !== hh) return kh.cancel(), void console.info(`${xn} core kept: ${hh}`);
```

#### 1194. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10485` → after: `L11016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11016) · [Before (L10485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10485)

```diff
-         console.info(`${ON} core rebooted after recycle ${vK}: ${null===ZZ?"failed":"running"} in ${Math.round(performance.now()-fZ)} ms`)
+         console.info(`${xn} core rebooted after recycle ${NT}: ${null===hh?"failed":"running"} in ${Math.round(performance.now()-bh)} ms`)
```

#### 1195. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10491-L10497` → after: `L11022-L11028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11022-L11028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11022-L11028) · [Before (L10491-L10497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10491-L10497)

```diff
-       const sZ = null !== (QZ = null === (aZ = kg) || void 0 === aZ ? void 0 : aZ.details()) && void 0 !== QZ ? QZ : {},
-         GZ = ZZ.site === TN || ZZ.site === RN || ZZ.site === ys.RENDER_RELOAD_SITE || ZZ.site === mN ? ZZ.error instanceof WebAssembly.RuntimeError || ZZ.error instanceof qa.b : !(0, na.I)(ZZ.error) && (0, Pa.F)(ZZ);
-       GZ && ZZ.error instanceof Error && (0, Df.P)(ZZ.error);
-       const pZ = GZ || ZZ.site === Pa.r ? (0, ys.readTrap)(ZZ.error) : null,
-         yZ = null !== pZ && (0, ga.c)(pZ.kind, pZ.refusedBytes) ? pZ.refusedBytes : 0,
-         rZ = (0, as.k)(),
-         NZ = null === Vg ? (0, dp.q)(function() {
+       const Vh = null !== (Bh = null === (xh = bo) || void 0 === xh ? void 0 : xh.details()) && void 0 !== Bh ? Bh : {},
+         kh = hh.site === kn || hh.site === On || hh.site === ZV.RENDER_RELOAD_SITE || hh.site === vn ? hh.error instanceof WebAssembly.RuntimeError || hh.error instanceof Hx.d : !(0, Kx.C)(hh.error) && (0, Fx.G)(hh);
+       kh && hh.error instanceof Error && (0, zb.H)(hh.error);
+       const Oh = kh || hh.site === Fx.t ? (0, ZV.readTrap)(hh.error) : null,
+         vh = null !== Oh && (0, Zx.d)(Oh.kind, Oh.refusedBytes) ? Oh.refusedBytes : 0,
+         Zh = (0, VV.n)(),
+         Rh = null === Bo ? (0, qO.l)(function() {
```

#### 1196. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10499` → after: `L11030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11030) · [Before (L10499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10499)

```diff
-             return (0, Df.q)().buffer.byteLength
+             return (0, zb.m)().buffer.byteLength
```

#### 1197. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10504` → after: `L11035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11035) · [Before (L10504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10504)

```diff
-         gZ = yZ > 0 && !NZ && Xv() && !(0, gy.f)() ? (0, as.l)() : void 0;
+         nh = vh > 0 && !Rh && MH() && !(0, fv.d)() ? (0, VV.r)() : void 0;
```

#### 1198. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10506` → after: `L11037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11037) · [Before (L10506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10506)

```diff
-       if (Au(), (0, gy.f)()) return fK.releaseNow(), console.warn(`${ON} the session stopped at ${ZZ.site} as the page reloads`, ZZ.error), void((0, na.I)(ZZ.error) || (null === (IZ = ZZ.header) || void 0 === IZ ? void 0 : IZ.lastError) === pa.bb.CoreBusy || (0, ys.reportStoppedC … [truncated]
+       if (Pt(), (0, fv.d)()) return wT.releaseNow(), console.warn(`${xn} the session stopped at ${hh.site} as the page reloads`, hh.error), void((0, Kx.C)(hh.error) || (null === (oh = hh.header) || void 0 === oh ? void 0 : oh.lastError) === Vx.X.CoreBusy || (0, ZV.reportStoppedCo … [truncated]
```

#### 1199. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10524-L10525` → after: `L11055-L11058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11055-L11058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11055-L11058) · [Before (L10524-L10525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10524-L10525)

```diff
-       yK = !0, (0, ys.reportNoGraphicsScreen)(aZ, "final"), YC.done(), (0, Ks.ib)(), null === (fZ = QC) || void 0 === fZ || fZ.abort(), QC = null, Tp.e.release();
-       const pZ = QK ? null !== (QZ = aZ.cancel) && void 0 !== QZ ? QZ : "general:back" : null;
+       LT = !0;
+       const Oh = ut(xh, !1);
+       (0, ZV.reportNoGraphicsScreen)(Oh, "final"), ZT.done(), (0, HV.jb)(), null === (bh = mW) || void 0 === bh || bh.abort(), mW = null, EO.b.release();
+       const vh = lT ? null !== (Bh = xh.cancel) && void 0 !== Bh ? Bh : "general:back" : null;
```

#### 1200. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10529-L10530` → after: `L11062-L11063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11062-L11063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11062-L11063) · [Before (L10529-L10530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10529-L10530)

```diff
-           if (null === QZ || XQ(!1) || XQ(!0)) return void(0, Cf.d)();
-           aZ = QZ
+           if (null === Bh || pB(!1) || pB(!0)) return void(0, Wb.f)();
+           xh = ut(Bh, !0)
```

#### 1201. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10544` → after: `L11085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11085) · [Before (L10544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10544)

```diff
-       return !(QZ - AI[ZZ] < sg) && (AI[ZZ] = QZ, console.warn(`${ON} ${fZ}`), !0)
+       return !(Bh - jo[hh] < Kn) && (jo[hh] = Bh, console.warn(`${xn} ${bh}`), !0)
```

#### 1202. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10553` → after: `L11094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11094) · [Before (L10553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10553)

```diff
-       GZ !== WI && Xu("dropped", `${GZ} records dropped so far (input ${fZ.dropped}, options ${sZ}, net ${QZ.dropped}, worker ${aZ.dropped}, net-out ${SI})`) && (WI = GZ)
+       kh !== eo && hf("dropped", `${kh} records dropped so far (input ${bh.dropped}, options ${Vh}, net ${Bh.dropped}, worker ${xh.dropped}, net-out ${Go})`) && (eo = kh)
```

#### 1203. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10558` → after: `L11099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11099) · [Before (L10558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10558)

```diff
-       const QZ = (0, Cs.f)();
+       const Bh = (0, TV.g)();
```

#### 1204. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10560` → after: `L11101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11101) · [Before (L10560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10560)

```diff
-       const aZ = (0, lp.h)((0, Ms.k)(QZ), (0, xp.d)().distanceCeiling());
+       const xh = (0, bv.f)((0, IV.k)(Bh), (0, Bv.e)().distanceCeiling());
```

#### 1205. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10563` → after: `L11104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11104) · [Before (L10563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10563)

```diff
-         horizontal: Math.min(aZ.horizontal, null !== (ZZ = null === (fZ = kg) || void 0 === fZ ? void 0 : fZ.shedDistanceInUse()) && void 0 !== ZZ ? ZZ : 1 / 0)
+         horizontal: Math.min(xh.horizontal, null !== (hh = null === (bh = bo) || void 0 === bh ? void 0 : bh.shedDistanceInUse()) && void 0 !== hh ? hh : 1 / 0)
```

#### 1206. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10573` → after: `L11119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11119) · [Before (L10573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10573)

```diff
-       (0, bQ.q)() && VI()
+       (0, wB.k)() && VW()
```

#### 1207. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10584` → after: `L11130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11130) · [Before (L10584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10584)

```diff
-           } = (0, mQ.i)(aZ);
+           } = (0, yB.j)(xh);
```

#### 1208. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10586` → after: `L11132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11132) · [Before (L10586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10586)

```diff
-           backend: jQ.d[ZZ],
+           backend: AB.e[hh],
```

#### 1209. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10588` → after: `L11134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11134) · [Before (L10588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10588)

```diff
-           reach: null === dI ? null : null !== (fZ = null === (QZ = fI) || void 0 === QZ ? void 0 : QZ.reachInJoinedGame()) && void 0 !== fZ ? fZ : null,
+           reach: null === Ao ? null : null !== (bh = null === (Bh = fo) || void 0 === Bh ? void 0 : Bh.reachInJoinedGame()) && void 0 !== bh ? bh : null,
```

#### 1210. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10601` → after: `L11147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11147) · [Before (L10601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10601)

```diff
-         samples: rC ? JC : null,
+         samples: QW ? zW : null,
```

#### 1211. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10603` → after: `L11149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11149) · [Before (L10603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10603)

```diff
-         renderDistance: null !== (fZ = null === (QZ = Eu()) || void 0 === QZ ? void 0 : QZ.horizontal) && void 0 !== fZ ? fZ : null
+         renderDistance: null !== (bh = null === (Bh = Bf()) || void 0 === Bh ? void 0 : Bh.horizontal) && void 0 !== bh ? bh : null
```

#### 1212. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10608` → after: `L11154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11154) · [Before (L10608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10608)

```diff
-       iI = ZZ, (0, Ks.$)()
+       uo = hh, (0, HV.Z)()
```

#### 1213. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10616-L10617` → after: `L11162-L11163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11162-L11163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11162-L11163) · [Before (L10616-L10617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10616-L10617)

```diff
-         renderDistance: null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.horizontal) && void 0 !== fZ ? fZ : null,
-         renderDistanceVertical: null !== (QZ = null === aZ || void 0 === aZ ? void 0 : aZ.vertical) && void 0 !== QZ ? QZ : null,
+         renderDistance: null !== (bh = null === xh || void 0 === xh ? void 0 : xh.horizontal) && void 0 !== bh ? bh : null,
+         renderDistanceVertical: null !== (Bh = null === xh || void 0 === xh ? void 0 : xh.vertical) && void 0 !== Bh ? Bh : null,
```

#### 1214. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10620` → after: `L11166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11166) · [Before (L10620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10620)

```diff
-         renderBackend: (0, gy.C)(),
+         renderBackend: (0, fv.K)(),
```

#### 1215. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10622` → after: `L11168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11168) · [Before (L10622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10622)

```diff
-         ...(0, xp.d)().snapshot(),
+         ...(0, Bv.e)().snapshot(),
```

#### 1216. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10626-L10628` → after: `L11172-L11174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11172-L11174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11172-L11174) · [Before (L10626-L10628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10626-L10628)

```diff
-         ...(0, wZ.i)(),
-         ...(0, ty.e)(),
-         ...(0, vs.d)(iI)
+         ...(0, Mh.k)(),
+         ...(0, Dv.f)(),
+         ...(0, tV.c)(uo)
```

#### 1217. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10632` → after: `L11178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11178) · [Before (L10632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10632)

```diff
-     function Du() {
+     function of() {
```

#### 1218. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10641` → after: `L11187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11187) · [Before (L10641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10641)

```diff
-           fZ = (0, Df.O)() ? (0, Df.q)().buffer.byteLength : 0;
+           bh = (0, zb.G)() ? (0, zb.m)().buffer.byteLength : 0;
```

#### 1219. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10647` → after: `L11193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11193) · [Before (L10647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10647)

```diff
-           renderBackend: (0, gy.C)(),
+           renderBackend: (0, fv.K)(),
```

#### 1220. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10651` → after: `L11197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11197) · [Before (L10651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10651)

```diff
-       const sZ = null !== (ZZ = null === (fZ = cC) || void 0 === fZ ? void 0 : fZ.canvas) && void 0 !== ZZ ? ZZ : null;
+       const Vh = null !== (hh = null === (bh = cW) || void 0 === bh ? void 0 : bh.canvas) && void 0 !== hh ? hh : null;
```

#### 1221. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10654-L10656` → after: `L11200-L11202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11200-L11202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11200-L11202) · [Before (L10654-L10656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10654-L10656)

```diff
-         renderBackend: (0, gy.C)(),
-         canvasW: null !== (QZ = null === sZ || void 0 === sZ ? void 0 : sZ.width) && void 0 !== QZ ? QZ : null,
-         canvasH: null !== (aZ = null === sZ || void 0 === sZ ? void 0 : sZ.height) && void 0 !== aZ ? aZ : null,
+         renderBackend: (0, fv.K)(),
+         canvasW: null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.width) && void 0 !== Bh ? Bh : null,
+         canvasH: null !== (xh = null === Vh || void 0 === Vh ? void 0 : Vh.height) && void 0 !== xh ? xh : null,
```

#### 1222. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10668` → after: `L11214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11214) · [Before (L10668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10668)

```diff
-       console.info(`${ON} wasm memory at the session's end`, ZZ.details());
+       console.info(`${xn} wasm memory at the session's end`, hh.details());
```

#### 1223. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10687-L10688` → after: `L11233-L11234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11233-L11234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11233-L11234) · [Before (L10687-L10688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10687-L10688)

```diff
-           ...(0, Ks.P)(),
-           playedS: (0, Ks.z)(),
+           ...(0, HV.M)(),
+           playedS: (0, HV.w)(),
```

#### 1224. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10692` → after: `L11238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11238) · [Before (L10692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10692)

```diff
-       }(ZZ.pageKillSnapshot(), Kf.e.get("musicVolume")), {
+       }(hh.pageKillSnapshot(), Tb.d.get("musicVolume")), {
```

#### 1225. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10694` → after: `L11240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11240) · [Before (L10694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10694)

```diff
-         renderBackend: null !== (fZ = (0, gy.C)()) && void 0 !== fZ ? fZ : "none",
+         renderBackend: null !== (bh = (0, fv.K)()) && void 0 !== bh ? bh : "none",
```

#### 1226. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10696` → after: `L11242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11242) · [Before (L10696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10696)

```diff
-         deviceMemory: String(null !== QZ && void 0 !== QZ ? QZ : "unreported")
+         deviceMemory: String(null !== Bh && void 0 !== Bh ? Bh : "unreported")
```

#### 1227. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10708` → after: `L11254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11254) · [Before (L10708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10708)

```diff
-         ZZ.crash(Pa.u, QZ)
+         hh.crash(Fx.x, Bh)
```

#### 1228. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10713` → after: `L11259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11259) · [Before (L10713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10713)

```diff
-       return ig ??= QZ.e(98).then((() => QZ(55979))).catch((ZZ => {
+       return Mn ??= Bh.e(99).then((() => Bh(56100))).catch((hh => {
```

#### 1229. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10765` → after: `L11311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11311) · [Before (L10765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10765)

```diff
-         const pZ = await (0, Ip.i)(ZZ, {
+         const Oh = await (0, fO.l)(hh, {
```

#### 1230. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10770` → after: `L11316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11316) · [Before (L10770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10770)

```diff
-           reload: Cf.d
+           reload: Wb.f
```

#### 1231. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10784` → after: `L11330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11330) · [Before (L10784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10784)

```diff
-         } = await QZ.e(160).then((() => QZ(44920)));
+         } = await Bh.e(161).then((() => Bh(44861)));
```

#### 1232. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10812` → after: `L11358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11358) · [Before (L10812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10812)

```diff
-       sq || (sq = !0, ef = (ZZ, fZ) => (0, zf.C)(hf.f.get().getCurrentLanguageCode(), ZZ, fZ), JK("play", gf), (0, KZ.o)(new Jq), yZ.gameBridge.attach(jZ.d), vq().catch((() => {})), (0, Zf.u)((ZZ => {
+       df || (df = !0, pb = (hh, bh) => (0, Xb.w)(Kb.f.get().getCurrentLanguageCode(), hh, bh), DT("play", nb), (0, Th.l)(new rf), vh.gameBridge.attach(Eh.e), zf().catch((() => {})), (0, hb.u)((hh => {
```

#### 1233. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10822-L10824` → after: `L11368-L11370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11368-L11370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11368-L11370) · [Before (L10822-L10824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10822-L10824)

```diff
-       booted: GZ.n.INITIALISE_NOA,
-       texturesIn: GZ.n.REGISTRATION,
-       modelsIn: GZ.n.SETUP_LIFEFORMS
+       booted: kh.j.INITIALISE_NOA,
+       texturesIn: kh.j.REGISTRATION,
+       modelsIn: kh.j.SETUP_LIFEFORMS
```
