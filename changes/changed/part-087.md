# Changed — Bundle Modifications Report (Part 087 / 100)

- **Updated at**: `2026-12-30T01:02 JST`
- **Part**: `87 / 100` (**375** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 086](part-086.md) · [Part 088 →](part-088.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (1279 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074)

#### 1234. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10828` → after: `L11374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11374) · [Before (L10828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10828)

```diff
-       rZ.l.jI("matchmakeAndPlayStepCompleted", {
+       Zh.i.OW("matchmakeAndPlayStepCompleted", {
```

#### 1235. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10839-L10841` → after: `L11385-L11387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11385-L11387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11385-L11387) · [Before (L10839-L10841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10839-L10841)

```diff
-       } = (0, KZ.e)();
-       if (ZZ.code === aZ.d.serverUpdating.code && !(0, KZ.i)()) return (new Jq).leaveLive(), void Kq(fZ, QZ);
-       RZ.c.leftGame(fZ, ZZ.code), rZ.l.jI("unwantedLeftGame", {
+       } = (0, Th.c)();
+       if (hh.code === xh.e.serverUpdating.code && !(0, Th.i)()) return (new rf).leaveLive(), void qf(bh, Bh);
+       Ph.c.leftGame(bh, hh.code), Zh.i.OW("unwantedLeftGame", {
```

#### 1236. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10856` → after: `L11402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11402) · [Before (L10856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10856)

```diff
-       } : "gameOrPluginKick" === ZZ.name ? (0, Pf.b)(ZZ.reason) : `You have disconnected from the server.\n${ZZ.reason}`
+       } : "gameOrPluginKick" === hh.name ? (0, gb.b)(hh.reason) : `You have disconnected from the server.\n${hh.reason}`
```

#### 1237. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10861` → after: `L11407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11407) · [Before (L10861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10861)

```diff
-       aZ = (0, gZ.G)(ZZ, fZ), Promise.resolve().then((() => QZ(1970))).then((ZZ => {
+       xh = (0, nh.x)(hh, bh), Promise.resolve().then((() => Bh(1974))).then((hh => {
```

#### 1238. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10872` → after: `L11418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11418) · [Before (L10872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10872)

```diff
-       return Gq ??= Promise.all([QZ.e(101), QZ.e(103), QZ.e(102), QZ.e(104), QZ.e(100), QZ.e(121), QZ.e(344), QZ.e(345), QZ.e(308), QZ.e(110), QZ.e(332), QZ.e(123), QZ.e(303), QZ.e(125), QZ.e(64)]).then((() => QZ(44851))).then((ZZ => {
+       return If ??= Promise.all([Bh.e(102), Bh.e(104), Bh.e(103), Bh.e(105), Bh.e(101), Bh.e(122), Bh.e(347), Bh.e(348), Bh.e(312), Bh.e(111), Bh.e(335), Bh.e(124), Bh.e(307), Bh.e(126), Bh.e(65)]).then((() => Bh(44797))).then((hh => {
```

#### 1239. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10879` → after: `L11425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11425) · [Before (L10879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10879)

```diff
-                 null === fZ || fZ.isStopped || rK ? console.warn(`${ON} the play sources threw as they attached, after the client stopped`, ZZ) : eu({
+                 null === bh || bh.isStopped || pT ? console.warn(`${xn} the play sources threw as they attached, after the client stopped`, hh) : Mt({
```

#### 1240. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10888` → after: `L11434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11434) · [Before (L10888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10888)

```diff
-         throw Gq = null, new Zf.b(ZZ)
+         throw If = null, new hb.d(hh)
```

#### 1241. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10893-L10894` → after: `L11439-L11440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11439-L11440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11439-L11440) · [Before (L10893-L10894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10893-L10894)

```diff
-       const ZZ = (0, ff.f)().catch((ZZ => {
-         throw new Zf.b(ZZ)
+       const hh = (0, bb.c)().catch((hh => {
+         throw new hb.d(hh)
```

#### 1242. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10918` → after: `L11464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11464) · [Before (L10918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10918)

```diff
-           pZ = fZ.place.gameNameWithVariation, await (0, qZ.d)();
+           Oh = bh.place.gameNameWithVariation, await (0, fh.h)();
```

#### 1243. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10920` → after: `L11466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11466) · [Before (L10920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10920)

```diff
-             target: await (0, sf.g)(ZZ.userContext, fZ.place, kv(), yZ),
+             target: await (0, Vb.e)(hh.userContext, bh.place, kt(), vh),
```

#### 1244. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10922` → after: `L11468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11468) · [Before (L10922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10922)

```diff
-             freshMs: sf.e
+             freshMs: Vb.b
```

#### 1245. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10947-L10948` → after: `L11493-L11494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11493-L11494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11493-L11494) · [Before (L10947-L10948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10947-L10948)

```diff
-             (0, CZ.s)((() => {
-               ZZ.endJoinAd() && ((0, uZ.G)(), VZ.adEnded())
+             (0, Wh.x)((() => {
+               hh.endJoinAd() && ((0, th.K)(), ch.adEnded())
```

#### 1246. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10951` → after: `L11497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11497) · [Before (L10951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10951)

```diff
-           return yq || (yq = !0, FZ.j.setItem(YZ.fc, FZ.j.getItem(YZ.fc) + 1), (0, OZ.is99NightsCrazyGamesBundle)() && FZ.j.setItem(YZ.cc, FZ.j.getItem(YZ.cc) + 1)), pq ? (gq(GZ.n.CONNECT_TO_GAME_SERVER), gq(GZ.n.SHADER_PACK), function() {
+           return Sf || (Sf = !0, Gh.e.setItem(jh.rc, Gh.e.getItem(jh.rc) + 1), (0, eh.is99NightsCrazyGamesBundle)() && Gh.e.setItem(jh.oc, Gh.e.getItem(jh.oc) + 1)), Jf ? (gf(kh.j.CONNECT_TO_GAME_SERVER), gf(kh.j.SHADER_PACK), function() {
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10959` → after: `L11505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11505) · [Before (L10959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10959)

```diff
-               return null !== (ZZ = null === (fZ = fI) || void 0 === fZ ? void 0 : fZ.couldntRunInJoinedGame()) && void 0 !== ZZ ? ZZ : null
+               return null !== (hh = null === (bh = fo) || void 0 === bh ? void 0 : bh.couldntRunInJoinedGame()) && void 0 !== hh ? hh : null
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10962` → after: `L11508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11508) · [Before (L10962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10962)

```diff
-           }(), sZ.d.value(void 0)) : nq("The server ended the game as it joined");
+           }(), Vh.c.value(void 0)) : Pf("The server ended the game as it joined");
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10966` → after: `L11512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11512) · [Before (L10966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10966)

```diff
-             if ((NZ.error instanceof Qf.k || NZ.error instanceof Qf.c) && NZ.error.code === aZ.d.serverUpdating.code) {
+             if ((Rh.error instanceof Bb.r || Rh.error instanceof Bb.d) && Rh.error.code === xh.e.serverUpdating.code) {
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10971` → after: `L11517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11517) · [Before (L10971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10971)

```diff
-               } = (0, KZ.e)();
+               } = (0, Th.c)();
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10974` → after: `L11520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11520) · [Before (L10974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10974)

```diff
-             return NZ.error instanceof If.e ? sZ.d.errorWithCode(NZ.error.messageKey, GZ.n.SHADER_PACK, {
+             return Rh.error instanceof ob.b ? Vh.c.errorWithCode(Rh.error.messageKey, kh.j.SHADER_PACK, {
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10976-L10978` → after: `L11522-L11524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11522-L11524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11522-L11524) · [Before (L10976-L10978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10976-L10978)

```diff
-             }) : sZ.d.errorWithCode(function(ZZ) {
-               if (ZZ instanceof Qf.r || ZZ instanceof xZ.e) return ZZ.message;
-               if (zq(ZZ)) return (0, BZ.h)(ZZ.code, ZZ.serverText);
+             }) : Vh.c.errorWithCode(function(hh) {
+               if (hh instanceof Bb.x || hh instanceof Ah.d) return hh.message;
+               if (ef(hh)) return (0, uh.j)(hh.code, hh.serverText);
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10980` → after: `L11526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11526) · [Before (L10980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10980)

```diff
-             }(NZ.error), GZ.n.CONNECT_TO_GAME_SERVER, {
+             }(Rh.error), kh.j.CONNECT_TO_GAME_SERVER, {
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10983-L10984` → after: `L11529-L11530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11529-L11530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11529-L11530) · [Before (L10983-L10984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10983-L10984)

```diff
-               gameServerUnreachable: (0, af.e)(NZ.error),
-               joinFailure: (0, af.k)(NZ.error),
+               gameServerUnreachable: (0, xb.c)(Rh.error),
+               joinFailure: (0, xb.h)(Rh.error),
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10986` → after: `L11532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11532) · [Before (L10986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10986)

```diff
-               gameRefused: (0, lZ.b)(NZ.error)
+               gameRefused: (0, Uh.c)(Rh.error)
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10992` → after: `L11538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11538) · [Before (L10992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10992)

```diff
-         case "GZ":
+         case "Zh":
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10998` → after: `L11544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11544) · [Before (L10998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10998)

```diff
-       return ZZ instanceof Qf.k || ZZ instanceof Qf.c && "attach" !== ZZ.stage
+       return hh instanceof Bb.r || hh instanceof Bb.d && "attach" !== hh.stage
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11002` → after: `L11548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11548) · [Before (L11002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11002)

```diff
-       return !(ZZ instanceof Qf.r) && !zq(ZZ) && void 0 === (0, af.e)(ZZ)
+       return !(hh instanceof Bb.x) && !ef(hh) && void 0 === (0, xb.c)(hh)
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11006` → after: `L11552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11552) · [Before (L11006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11006)

```diff
-       return zq(ZZ) ? ZZ instanceof Qf.c && (0, BZ.e)(ZZ.code).requiresRefresh ? "medium" : "low" : hq(ZZ) || ZZ instanceof Qf.r ? "medium" : "low"
+       return ef(hh) ? hh instanceof Bb.d && (0, uh.g)(hh.code).requiresRefresh ? "medium" : "low" : Gf(hh) || hh instanceof Bb.x ? "medium" : "low"
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11010` → after: `L11556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11556) · [Before (L11010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11010)

```diff
-       return sZ.d.errorWithCode(ZZ, GZ.n.CONNECT_TO_GAME_SERVER, {
+       return Vh.c.errorWithCode(hh, kh.j.CONNECT_TO_GAME_SERVER, {
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11012` → after: `L11558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11558) · [Before (L11012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11012)

```diff
-         GZ: !0
+         Zh: !0
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11017` → after: `L11563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11563) · [Before (L11017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11017)

```diff
-         if ((0, wZ.c)()) {
+         if ((0, Mh.e)()) {
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11020` → after: `L11566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11566) · [Before (L11020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11020)

```diff
-           (0, vZ.b)(!0 === (null === (fZ = (0, wZ.r)()) || void 0 === fZ || null === (QZ = fZ.currentViewer) || void 0 === QZ ? void 0 : QZ.unsavedChanges), ZZ)
+           (0, Hh.d)(!0 === (null === (bh = (0, Mh.s)()) || void 0 === bh || null === (Bh = bh.currentViewer) || void 0 === Bh ? void 0 : Bh.unsavedChanges), hh)
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11027` → after: `L11573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11573) · [Before (L11027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11027)

```diff
-         pq = !1, (0, TZ.h)();
+         Jf = !1, (0, yh.d)();
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11030` → after: `L11576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11576) · [Before (L11030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11030)

```diff
-           null === (fZ = (0, Zf.r)()) || void 0 === fZ || fZ.clearWasmCameraScreen()
+           null === (bh = (0, hb.q)()) || void 0 === bh || bh.clearWasmCameraScreen()
```

#### 1266. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11036` → after: `L11582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11582) · [Before (L11036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11036)

```diff
-         } = (0, KZ.e)();
+         } = (0, Th.c)();
```

#### 1267. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11038` → after: `L11584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11584) · [Before (L11038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11038)

```diff
-           FK((0, NZ.e)())
+           nH((0, Rh.f)())
```

#### 1268. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11040` → after: `L11586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11586) · [Before (L11040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11040)

```diff
-           (0, KZ.s)({
+           (0, Th.p)({
```

#### 1269. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11042` → after: `L11588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11588) · [Before (L11042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11042)

```diff
-           }), rZ.l.jI("leaveGame", {
+           }), Zh.i.OW("leaveGame", {
```

#### 1270. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11044` → after: `L11590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11590) · [Before (L11044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11044)

```diff
-           }), (0, IZ.R)(), Wu(wZ.c)
+           }), (0, oh.O)(), rt(Mh.e)
```

#### 1271. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11048` → after: `L11594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11594) · [Before (L11048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11048)

```diff
-         return (0, wZ.c)()
+         return (0, Mh.e)()
```

#### 1272. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11052` → after: `L11598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11598) · [Before (L11052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11052)

```diff
-   44726: (ZZ, fZ, QZ) => {
+   44670: (hh, bh, Bh) => {
```

#### 1273. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11055-L11057` → after: `L11601-L11603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11601-L11603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11601-L11603) · [Before (L11055-L11057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11055-L11057)

```diff
-       d: () => aZ,
-       f: () => yZ,
-       i: () => pZ
+       e: () => xh,
+       h: () => vh,
+       k: () => Oh
```

#### 1274. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11069` → after: `L11615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11615) · [Before (L11069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11069)

```diff
-       return `it sent no start within ${Math.round(ZZ)} ms`
+       return `it sent no start within ${Math.round(hh)} ms`
```

#### 1275. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11112` → after: `L11658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11658) · [Before (L11112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11112)

```diff
-   39603: (ZZ, fZ, QZ) => {
+   39549: (hh, bh, Bh) => {
```

#### 1276. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11116` → after: `L11662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11662) · [Before (L11116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11116)

```diff
-     var aZ = QZ(913);
+     var xh = Bh(889);
```

#### 1277. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11119` → after: `L11665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11665) · [Before (L11119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11119)

```diff
-       return [Math.max(aZ.h.maxChunkHorizAddDistance, ZZ[0]), Math.max(aZ.h.maxChunkVertAddDistance, ZZ[1])]
+       return [Math.max(xh.l.maxChunkHorizAddDistance, hh[0]), Math.max(xh.l.maxChunkVertAddDistance, hh[1])]
```

#### 1278. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11122` → after: `L11668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11668) · [Before (L11122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11122)

```diff
-   44629: (ZZ, fZ, QZ) => {
+   10152: (hh, bh, Bh) => {
```

#### 1279. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11124` → after: `L11670-L11697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R11670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L11670-L11697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11670-L11697) · [Before (L11124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L11124)

```diff
-       d: () => aZ
+       e: () => Zh,
+       f: () => Vh,
+       i: () => kh,
+       k: () => Oh,
+       o: () => vh
+     });
+     const xh = "cf-";
+ 
+     function Vh(hh) {
+       return `${xh}${hh}`
+     }
+ 
+     function kh(hh) {
+       return hh.slice(xh.length)
+     }
+ 
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L1-L2) · [Before (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L1-L2)

```diff
- export const id = 91;
- export const ids = [91];
+ export const id = 92;
+ export const ids = [92];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L4-L5)

```diff
-   66010: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/bloxd_wasm_recorder_bg.37a16ec821ecb91d6b15.wasm"
+   66025: (hh, bh, Bh) => {
+     hh.exports = Bh.p + "static/media/bloxd_wasm_recorder_bg.f98d01e5351b82bfe8b6.wasm"
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L7) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L7)

```diff
-   66003: (ZZ, fZ, QZ) => {
+   66016: (hh, bh, Bh) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L19-L21` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L19-L21) · [Before (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L19-L21)

```diff
-       FZZ: () => sZ,
-       YK: () => EZ,
-       xf: () => GZ,
+       qbh: () => Vh,
+       hT: () => ah,
+       th: () => kh,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L24-L26` → after: `L24-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L24-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L24-L26) · [Before (L24-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L24-L26)

```diff
-       XQ: () => pZ,
-       O4: () => yZ,
-       YZZ: () => rZ
+       MB: () => Oh,
+       Whh: () => vh,
+       Fbh: () => Zh
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L30)

```diff
-         this.__wbg_generation !== gZ && CZ("FZZ");
+         this.__wbg_generation !== nh && Wh("qbh");
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L37) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L37)

```diff
-         LZ.XlqY(ZZ, 0)
+         ph.F3ed(hh, 0)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L40-L41) · [Before (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L40-L41)

```diff
-         this.__wbg_generation !== gZ && CZ("FZZ");
-         return 0 !== LZ.VQQ8(this.__wbg_ptr)
+         this.__wbg_generation !== nh && Wh("qbh");
+         return 0 !== ph.mSWf(this.__wbg_ptr)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L44-L68` → after: `L44-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L44-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L44-L68) · [Before (L44-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L44-L68)

```diff
-         this.__wbg_generation !== gZ && CZ("FZZ");
-         return 0 !== LZ.GRAP(this.__wbg_ptr, ZZ, fZ)
-       }
-       OZZ(ZZ) {
-         this.__wbg_generation !== gZ && CZ("FZZ");
-         return LZ.XFUL(this.__wbg_ptr, ZZ) >>> 0
-       }
-       DZZ() {
-         this.__wbg_generation !== gZ && CZ("FZZ"), LZ.yTsg(this.__wbg_ptr)
-       }
-       VZZ() {
-         this.__wbg_generation !== gZ && CZ("FZZ");
-         return LZ.RIyL(this.__wbg_ptr) >>> 0
-       }
-       kZZ() {
-         this.__wbg_generation !== gZ && CZ("FZZ");
- ... (9 more removed lines; see GitHub link above)
+         this.__wbg_generation !== nh && Wh("qbh");
+         return 0 !== ph.PaVI(this.__wbg_ptr, hh, bh)
+       }
+       sbh(hh) {
+         this.__wbg_generation !== nh && Wh("qbh");
+         return ph.HVHj(this.__wbg_ptr, hh) >>> 0
+       }
+       gbh() {
+         this.__wbg_generation !== nh && Wh("qbh"), ph.TvdY(this.__wbg_ptr)
+       }
+       Nbh() {
+         this.__wbg_generation !== nh && Wh("qbh");
+         return ph.SS8E(this.__wbg_ptr) >>> 0
+       }
+       abh() {
+         this.__wbg_generation !== nh && Wh("qbh");
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L71-L72` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L71-L72) · [Before (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L71-L72)

```diff
-         this.__wbg_generation !== gZ && CZ("FZZ");
-         return LZ.DhLG(this.__wbg_ptr, ZZ) >>> 0
+         this.__wbg_generation !== nh && Wh("qbh");
+         return ph.vFbH(this.__wbg_ptr, hh) >>> 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L75) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L75)

```diff
-         const ZZ = LZ.L7At();
+         const hh = ph.y2Pa();
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L78-L88` → after: `L78-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L78-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L78-L88) · [Before (L78-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L78-L88)

```diff
-       TZZ() {
-         this.__wbg_generation !== gZ && CZ("FZZ");
-         return LZ.vYjR(this.__wbg_ptr) >>> 0
-       }
-       MfZ() {
-         this.__wbg_generation !== gZ && CZ("FZZ");
-         return LZ.GCqD(this.__wbg_ptr) >>> 0
-       }
-       UZZ(ZZ, fZ, QZ) {
-         this.__wbg_generation !== gZ && CZ("FZZ");
-         return 0 !== LZ.WjYJ(this.__wbg_ptr, ZZ, fZ, QZ)
+       zbh() {
+         this.__wbg_generation !== nh && Wh("qbh");
+         return ph.bYS2(this.__wbg_ptr) >>> 0
+       }
+       CBh() {
+         this.__wbg_generation !== nh && Wh("qbh");
+         return ph.ctfi(this.__wbg_ptr) >>> 0
+       }
+       Sbh(hh, bh, Bh) {
+         this.__wbg_generation !== nh && Wh("qbh");
+         return 0 !== ph.bgLN(this.__wbg_ptr, hh, bh, Bh)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L91-L92` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L91-L92) · [Before (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L91-L92)

```diff
-         this.__wbg_generation !== gZ && CZ("FZZ");
-         return LZ.ZO1p(this.__wbg_ptr, ZZ) >>> 0
+         this.__wbg_generation !== nh && Wh("qbh");
+         return ph.o62F(this.__wbg_ptr, hh) >>> 0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L95-L96` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L95-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L95-L96) · [Before (L95-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L95-L96)

```diff
-         this.__wbg_generation !== gZ && CZ("FZZ");
-         return LZ.IU8e(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== nh && Wh("qbh");
+         return ph.PE2T(this.__wbg_ptr) >>> 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L122) · [Before (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L122)

```diff
-         }(ZZ, LZ.n3ef, LZ.NegT),
+         }(hh, ph.n9TQ, ph.mMIl),
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L124) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L124)

```diff
-         sZ = LZ.TJsf(QZ, aZ, fZ);
+         Vh = ph.HG8L(Bh, xh, bh);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L129-L137` → after: `L129-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L129-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L129-L137) · [Before (L129-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L129-L137)

```diff
-       LZ.T5R6()
-     }
- 
-     function yZ() {
-       return LZ.AVBY() >>> 0
-     }
- 
-     function rZ() {
-       return nZ(LZ.p87z())
+       ph.VUTb()
+     }
+ 
+     function vh() {
+       return ph.U4Yj() >>> 0
+     }
+ 
+     function Zh() {
+       return wh(ph.gM0a())
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L143) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L143)

```diff
-         FA5c: {
+         cdXT: {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L145) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L145)

```diff
-           bOJQ: function(ZZ, fZ) {
+           b6mF: function(hh, bh) {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L148) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L148)

```diff
-           h61J: function() {
+           TxAg: function() {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L151) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L151)

```diff
-           UcUf: function(ZZ, fZ) {
+           kuWA: function(hh, bh) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L154) · [Before (L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L154)

```diff
-           ued6: function(ZZ, fZ) {
+           eaJq: function(hh, bh) {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L157) · [Before (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L157)

```diff
-           f9Bm: function() {
+           TIgH: function() {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L178-L180` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L178-L180) · [Before (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L178-L180)

```diff
-       throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${ZZ} was used after its instance was recycled (__wbg_reset)`)
-     }
-     let KZ = IZ((ZZ => LZ.XlqY(ZZ, 1)));
+       throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${hh} was used after its instance was recycled (__wbg_reset)`)
+     }
+     let Th = oh((hh => ph.F3ed(hh, 1)));
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L232) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L232)

```diff
-       return SZ = ZZ, LZ = ZZ.exports, WZ = fZ, qZ = null, LZ.VJCY(), LZ
+       return Lh = hh, ph = hh.exports, Qh = bh, fh = null, ph.H0EG(), ph
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L256) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L256)

```diff
-           if (!ZZ.ok) throw new Error(`failed to fetch Wasm: ${ZZ.status} ${ZZ.statusText} fetching '${ZZ.url}'`);
+           if (!hh.ok) throw new Error(`failed to fetch Wasm: ${hh.status} ${hh.statusText} fetching '${hh.url}'`);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L285-L288` → after: `L285-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L285-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L285-L288) · [Before (L285-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L285-L288)

```diff
-       LZ = void 0, SZ = void 0, qZ = null, hZ = new Array(1024).fill(void 0), hZ.push(void 0, null, !0, !1), oZ = hZ.length, gZ++, KZ = IZ((ZZ => LZ.XlqY(ZZ, 1)))
-     }
-     var tZ = QZ(3420),
-       iZ = QZ(10848);
+       ph = void 0, Lh = void 0, fh = null, Kh = new Array(1024).fill(void 0), Kh.push(void 0, null, !0, !1), mh = Kh.length, nh++, Th = oh((hh => ph.F3ed(hh, 1)))
+     }
+     var Nh = Bh(4039),
+       gh = Bh(10888);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L293) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L293)

```diff
-         super((0, tZ.r)(ZZ, fZ), {
+         super((0, Nh.B)(hh, bh), {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L307) · [Before (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L307)

```diff
-           return QZ = fZ ??= (0, tZ.u)(ZZ.url(), (0, iZ.e)(ZZ.name, "optional")), await QZ
+           return Bh = bh ??= (0, Nh.F)(hh.url(), (0, gh.c)(hh.name, "optional")), await Bh
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L309) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L309)

```diff
-           throw fZ === QZ && (fZ = null), ZZ.error((0, tZ.w)(aZ), aZ)
+           throw bh === Bh && (bh = null), hh.error((0, Nh.L)(xh), xh)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L343) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L343)

```diff
-       url: () => new QZ.U(QZ(66010)),
+       url: () => new Bh.U(Bh(66025)),
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L376` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L376) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L376)

```diff
-   10848: (ZZ, fZ, QZ) => {
+   10888: (hh, bh, Bh) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L378-L380` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L378-L380) · [Before (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L378-L380)

```diff
-       e: () => pZ
-     });
-     var aZ = QZ(3420);
+       c: () => Oh
+     });
+     var xh = Bh(4039);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L382-L393` → after: `L382-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L382-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L382-L393) · [Before (L382-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L382-L393)

```diff
-       bloxd_wasm: () => "caa608396c8713548fbee8c29eca1e89d158f93c91387b98316a0e3bd5e622f7",
-       bloxd_wasm_client: () => "227b6033f90ad701e7716d760b9899e39e169ea43d59169be86b702d5f6f6fa1",
-       bloxd_wasm_workers: () => "13d1b5bd74498a4f4658b13f1b15cd24229c4c121a65725b967801f2c222a35f",
-       bloxd_wasm_models: () => "f7bdd875d7da1ffc88bffad5ab9bf1739a92fa2f4c41b4eccce212df5421fa3f",
-       bloxd_wasm_webgpu: () => "4b5bef39f1af9abd9e4474b48e532ae9079dd9eb1229f2d00c7c9f5a8af35e93",
-       bloxd_wasm_webgl: () => "7cf8853d09e725cf5cdca0347af4ea7f9acd42044f665d3ed7ba89e2d266279d",
-       bloxd_wasm_webgl1: () => "f4adeeb98fa60142263662f49db9e949d5ecf80c7391d0668c03d87c773bf35a",
-       bloxd_wasm_replay: () => "de6678c325b6ad1335c5fd78d00fa910ddca668b800c09525a00cb58c1ed141a",
-       bloxd_wasm_recorder: () => "fe24e1d9a8376a4aceb2be117f2a693e4097d1c8244ec248d1a59bc71014051a",
-       bloxd_wasm_anim: () => "6496e2359def597aa67f0598f7cff6c46d4d24974702936dac36bfab25870b34",
-       bloxd_wasm_textures: () => "be9c33776a389a8ba8ce19aa39e46af820ace291db1215d79d6fee9a8669fd61",
-       bloxd_wasm_shader_pack: () => "1e290de9bd3b6b98b58140f12feb69bcbbe4db3d3b3ab968e9f56555e5c54009"
+       bloxd_wasm: () => "f3a0cb5b65978d6a5b81c33463cfa84e7848be6337498e9eb1fed6b4906e1cbb",
+       bloxd_wasm_client: () => "1ad084aa2782ff2dfc6a27e837e4462ccd3267a2b6ca1c85b94c4744c2bf48c6",
+       bloxd_wasm_workers: () => "318fa6f5eef158ef63c9cfa23340fe0e412ef8ea1a144a43e2b99b05a11bcf40",
+       bloxd_wasm_models: () => "9936a6f874235bc422b2869b6b50a92eca8b2f498dfe1b6f9900e69d404d9fea",
+       bloxd_wasm_webgpu: () => "4e8d2ea538cc18875d6149e1f0e8681f56fe2d2b1c72261698da3c5abbdd903d",
+       bloxd_wasm_webgl: () => "b36e61e9c24fb3af4080ab2a146a40643a7c7e87cb3ff1c7391af7b73bad02cd",
+       bloxd_wasm_webgl1: () => "8dc1751b8ccfc80e7ba53d3f036e63194ecda975663f9ed6d92798e320fb5d3b",
+       bloxd_wasm_replay: () => "854a75fb4c5e84aa1d430cb33a5dc9d113d2fd877107b642b6e80374291cdbfe",
+       bloxd_wasm_recorder: () => "f43902b686ce39ea6e9d8037ab2eb7bf24f9d0686bdfd310e51a59413d92cf59",
+       bloxd_wasm_anim: () => "8de4fab54e03dcafa49eff076c407aeeaee2017b44bb262085860a7ba3fe70da",
+       bloxd_wasm_textures: () => "91fdbcab2f77381a55639cb21824888820bbdba54523b2d4c03fc00edef11900",
+       bloxd_wasm_shader_pack: () => "cbdbbe832300b9b2a79f910c7ae033666cfc49e860e9004a177cea17570c1d20"
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L395) · [Before (L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L395)

```diff
-     var GZ = QZ(8099);
+     var kh = Bh(8124);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L402) · [Before (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L402)

```diff
-           (0, GZ.p)(ZZ, fZ)
+           (0, kh.j)(hh, bh)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L405) · [Before (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L405)

```diff
-           (0, GZ.p)(ZZ, "reload")
+           (0, kh.j)(hh, "reload")
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530R408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2be28434a466ac49c95ce4202b21faaae20f77b56412ccdcfb1c14817f664530) · [After (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L408) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmRecorder.js#L408)

```diff
-       throw new aZ.h(`${ZZ} has no release digest, so this build refuses it`)
+       throw new xh.f(`${hh} has no release digest, so this build refuses it`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L1-L2) · [Before (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L1-L2)

```diff
- export const id = 92;
- export const ids = [92];
+ export const id = 93;
+ export const ids = [93];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L4-L5)

```diff
-   66016: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/bloxd_wasm_replay_bg.69ab9c17883f6658dbb9.wasm"
+   66036: (hh, bh, Bh) => {
+     hh.exports = Bh.p + "static/media/bloxd_wasm_replay_bg.3affe2c832260c464009.wasm"
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L7) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L7)

```diff
-   10848: (ZZ, fZ, QZ) => {
+   10888: (hh, bh, Bh) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L9)

```diff
-       e: () => pZ
+       c: () => Oh
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L11) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L11)

```diff
-     var aZ = QZ(3420);
+     var xh = Bh(4039);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L13-L24` → after: `L13-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L13-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L13-L24) · [Before (L13-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L13-L24)

```diff
-       bloxd_wasm: () => "caa608396c8713548fbee8c29eca1e89d158f93c91387b98316a0e3bd5e622f7",
-       bloxd_wasm_client: () => "227b6033f90ad701e7716d760b9899e39e169ea43d59169be86b702d5f6f6fa1",
-       bloxd_wasm_workers: () => "13d1b5bd74498a4f4658b13f1b15cd24229c4c121a65725b967801f2c222a35f",
-       bloxd_wasm_models: () => "f7bdd875d7da1ffc88bffad5ab9bf1739a92fa2f4c41b4eccce212df5421fa3f",
-       bloxd_wasm_webgpu: () => "4b5bef39f1af9abd9e4474b48e532ae9079dd9eb1229f2d00c7c9f5a8af35e93",
-       bloxd_wasm_webgl: () => "7cf8853d09e725cf5cdca0347af4ea7f9acd42044f665d3ed7ba89e2d266279d",
-       bloxd_wasm_webgl1: () => "f4adeeb98fa60142263662f49db9e949d5ecf80c7391d0668c03d87c773bf35a",
-       bloxd_wasm_replay: () => "de6678c325b6ad1335c5fd78d00fa910ddca668b800c09525a00cb58c1ed141a",
-       bloxd_wasm_recorder: () => "fe24e1d9a8376a4aceb2be117f2a693e4097d1c8244ec248d1a59bc71014051a",
-       bloxd_wasm_anim: () => "6496e2359def597aa67f0598f7cff6c46d4d24974702936dac36bfab25870b34",
-       bloxd_wasm_textures: () => "be9c33776a389a8ba8ce19aa39e46af820ace291db1215d79d6fee9a8669fd61",
-       bloxd_wasm_shader_pack: () => "1e290de9bd3b6b98b58140f12feb69bcbbe4db3d3b3ab968e9f56555e5c54009"
+       bloxd_wasm: () => "f3a0cb5b65978d6a5b81c33463cfa84e7848be6337498e9eb1fed6b4906e1cbb",
+       bloxd_wasm_client: () => "1ad084aa2782ff2dfc6a27e837e4462ccd3267a2b6ca1c85b94c4744c2bf48c6",
+       bloxd_wasm_workers: () => "318fa6f5eef158ef63c9cfa23340fe0e412ef8ea1a144a43e2b99b05a11bcf40",
+       bloxd_wasm_models: () => "9936a6f874235bc422b2869b6b50a92eca8b2f498dfe1b6f9900e69d404d9fea",
+       bloxd_wasm_webgpu: () => "4e8d2ea538cc18875d6149e1f0e8681f56fe2d2b1c72261698da3c5abbdd903d",
+       bloxd_wasm_webgl: () => "b36e61e9c24fb3af4080ab2a146a40643a7c7e87cb3ff1c7391af7b73bad02cd",
+       bloxd_wasm_webgl1: () => "8dc1751b8ccfc80e7ba53d3f036e63194ecda975663f9ed6d92798e320fb5d3b",
+       bloxd_wasm_replay: () => "854a75fb4c5e84aa1d430cb33a5dc9d113d2fd877107b642b6e80374291cdbfe",
+       bloxd_wasm_recorder: () => "f43902b686ce39ea6e9d8037ab2eb7bf24f9d0686bdfd310e51a59413d92cf59",
+       bloxd_wasm_anim: () => "8de4fab54e03dcafa49eff076c407aeeaee2017b44bb262085860a7ba3fe70da",
+       bloxd_wasm_textures: () => "91fdbcab2f77381a55639cb21824888820bbdba54523b2d4c03fc00edef11900",
+       bloxd_wasm_shader_pack: () => "cbdbbe832300b9b2a79f910c7ae033666cfc49e860e9004a177cea17570c1d20"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L26)

```diff
-     var GZ = QZ(8099);
+     var kh = Bh(8124);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L33) · [Before (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L33)

```diff
-           (0, GZ.p)(ZZ, fZ)
+           (0, kh.j)(hh, bh)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L36)

```diff
-           (0, GZ.p)(ZZ, "reload")
+           (0, kh.j)(hh, "reload")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L39) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L39)

```diff
-       throw new aZ.h(`${ZZ} has no release digest, so this build refuses it`)
+       throw new xh.f(`${hh} has no release digest, so this build refuses it`)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L42) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L42)

```diff
-   66012: (ZZ, fZ, QZ) => {
+   66033: (hh, bh, Bh) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L52-L54` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L52-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L52-L54) · [Before (L52-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L52-L54)

```diff
-       lZZ: () => sZ,
-       YK: () => iZ,
-       xf: () => GZ,
+       jbh: () => Vh,
+       hT: () => gh,
+       th: () => kh,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L57-L59` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L57-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L57-L59) · [Before (L57-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L57-L59)

```diff
-       XQ: () => pZ,
-       O4: () => yZ,
-       xZZ: () => rZ
+       MB: () => Oh,
+       Whh: () => vh,
+       ebh: () => Zh
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L63) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L63)

```diff
-         this.__wbg_generation !== gZ && CZ("lZZ");
+         this.__wbg_generation !== nh && Wh("jbh");
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L70-L73` → after: `L70-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L70-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L70-L73) · [Before (L70-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L70-L73)

```diff
-         MZ.gw3P(ZZ, 0)
-       }
-       BZZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         this.__wbg_generation !== gZ && CZ("lZZ"), MZ.T5dd(this.__wbg_ptr, ZZ, fZ, QZ, aZ, sZ, GZ)
+         Ih.tYWI(hh, 0)
+       }
+       rbh(hh, bh, Bh, xh, Vh, kh) {
+         this.__wbg_generation !== nh && Wh("jbh"), Ih.TYpD(this.__wbg_ptr, hh, bh, Bh, xh, Vh, kh)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L76) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L76)

```diff
-         this.__wbg_generation !== gZ && CZ("lZZ"), MZ.JWOr(this.__wbg_ptr)
+         this.__wbg_generation !== nh && Wh("jbh"), Ih.JYQb(this.__wbg_ptr)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L79-L101` → after: `L79-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L79-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L79-L101) · [Before (L79-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L79-L101)

```diff
-         this.__wbg_generation !== gZ && CZ("lZZ"), MZ.VCuZ(this.__wbg_ptr, ZZ, fZ)
-       }
-       QfZ(ZZ, fZ) {
-         this.__wbg_generation !== gZ && CZ("lZZ"), MZ.qJW3(this.__wbg_ptr, ZZ, fZ)
-       }
-       sfZ() {
-         this.__wbg_generation !== gZ && CZ("lZZ");
-         return MZ.F6j6(this.__wbg_ptr) >>> 0
-       }
-       afZ() {
-         this.__wbg_generation !== gZ && CZ("lZZ");
-         return MZ.H2sb(this.__wbg_ptr) >>> 0
-       }
-       GfZ() {
-         this.__wbg_generation !== gZ && CZ("lZZ");
-         return MZ.F3ST(this.__wbg_ptr) >>> 0
- ... (7 more removed lines; see GitHub link above)
+         this.__wbg_generation !== nh && Wh("jbh"), Ih.A5Se(this.__wbg_ptr, hh, bh)
+       }
+       Mbh(hh, bh) {
+         this.__wbg_generation !== nh && Wh("jbh"), Ih.lKX3(this.__wbg_ptr, hh, bh)
+       }
+       ubh() {
+         this.__wbg_generation !== nh && Wh("jbh");
+         return Ih.O35c(this.__wbg_ptr) >>> 0
+       }
+       Ebh() {
+         this.__wbg_generation !== nh && Wh("jbh");
+         return Ih.eoQ8(this.__wbg_ptr) >>> 0
+       }
+       hBh() {
+         this.__wbg_generation !== nh && Wh("jbh");
+         return Ih.kfXe(this.__wbg_ptr) >>> 0
+ ... (7 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L104) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L104)

```diff
-         const ZZ = MZ.izkS();
+         const hh = Ih.rd9d();
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L108-L112` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L108-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L108-L112) · [Before (L108-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L108-L112)

```diff
-         this.__wbg_generation !== gZ && CZ("lZZ"), MZ.ysTx(this.__wbg_ptr)
-       }
-       TZZ() {
-         this.__wbg_generation !== gZ && CZ("lZZ");
-         return MZ.Oxc6(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== nh && Wh("jbh"), Ih.O30n(this.__wbg_ptr)
+       }
+       zbh() {
+         this.__wbg_generation !== nh && Wh("jbh");
+         return Ih.mpez(this.__wbg_ptr) >>> 0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L115) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L115)

```diff
-         this.__wbg_generation !== gZ && CZ("lZZ"), MZ.YGm3(this.__wbg_ptr)
+         this.__wbg_generation !== nh && Wh("jbh"), Ih.heXK(this.__wbg_ptr)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L118) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L118)

```diff
-         this.__wbg_generation !== gZ && CZ("lZZ"), MZ.Kspd(this.__wbg_ptr)
+         this.__wbg_generation !== nh && Wh("jbh"), Ih.haar(this.__wbg_ptr)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L121-L125` → after: `L121-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L121-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L121-L125) · [Before (L121-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L121-L125)

```diff
-         this.__wbg_generation !== gZ && CZ("lZZ");
-         return MZ.Mwoj(this.__wbg_ptr) >>> 0
-       }
-       yfZ() {
-         this.__wbg_generation !== gZ && CZ("lZZ"), MZ.S6sZ(this.__wbg_ptr)
+         this.__wbg_generation !== nh && Wh("jbh");
+         return Ih.uK65(this.__wbg_ptr) >>> 0
+       }
+       BBh() {
+         this.__wbg_generation !== nh && Wh("jbh"), Ih.pqRf(this.__wbg_ptr)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L128-L135` → after: `L128-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L128-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L128-L135) · [Before (L128-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L128-L135)

```diff
-         this.__wbg_generation !== gZ && CZ("lZZ"), MZ.vcQ7(this.__wbg_ptr, ZZ, fZ)
-       }
-       NfZ(ZZ) {
-         this.__wbg_generation !== gZ && CZ("lZZ"), MZ.XBsT(this.__wbg_ptr, ZZ)
-       }
-       wZZ(ZZ) {
-         this.__wbg_generation !== gZ && CZ("lZZ");
-         const fZ = JZ(ZZ, MZ.rKHY, MZ.EdKa),
+         this.__wbg_generation !== nh && Wh("jbh"), Ih.pgMS(this.__wbg_ptr, hh, bh)
+       }
+       VBh(hh) {
+         this.__wbg_generation !== nh && Wh("jbh"), Ih.dTHD(this.__wbg_ptr, hh)
+       }
+       Gbh(hh) {
+         this.__wbg_generation !== nh && Wh("jbh");
+         const bh = lh(hh, Ih.wV95, Ih.MxyY),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L137-L140` → after: `L137-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L137-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L137-L140) · [Before (L137-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L137-L140)

```diff
-         MZ.mEbE(this.__wbg_ptr, fZ, QZ)
-       }
-       ZfZ(ZZ, fZ) {
-         this.__wbg_generation !== gZ && CZ("lZZ");
+         Ih.CbCR(this.__wbg_ptr, bh, Bh)
+       }
+       Ubh(hh, bh) {
+         this.__wbg_generation !== nh && Wh("jbh");
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L147) · [Before (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L147)

```diff
-           }(fZ, MZ.rKHY),
+           }(bh, Ih.wV95),
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L149-L155` → after: `L149-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L149-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L149-L155) · [Before (L149-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L149-L155)

```diff
-         MZ.b98W(this.__wbg_ptr, ZZ, QZ, aZ)
-       }
-       jZZ(ZZ, fZ) {
-         this.__wbg_generation !== gZ && CZ("lZZ"), MZ.frMb(this.__wbg_ptr, ZZ, fZ)
-       }
-       rfZ(ZZ) {
-         this.__wbg_generation !== gZ && CZ("lZZ"), MZ.CRcv(this.__wbg_ptr, ZZ)
+         Ih.jTuL(this.__wbg_ptr, hh, Bh, xh)
+       }
+       Pbh(hh, bh) {
+         this.__wbg_generation !== nh && Wh("jbh"), Ih.LzoB(this.__wbg_ptr, hh, bh)
+       }
+       xBh(hh) {
+         this.__wbg_generation !== nh && Wh("jbh"), Ih.Ljf1(this.__wbg_ptr, hh)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L158-L159` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L158-L159) · [Before (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L158-L159)

```diff
-         this.__wbg_generation !== gZ && CZ("lZZ");
-         return MZ.BnZn(this.__wbg_ptr, ZZ) >>> 0
+         this.__wbg_generation !== nh && Wh("jbh");
+         return Ih.OIx7(this.__wbg_ptr, hh) >>> 0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L162-L163` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L162-L163) · [Before (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L162-L163)

```diff
-         this.__wbg_generation !== gZ && CZ("lZZ");
-         return MZ.P1Ex(this.__wbg_ptr, ZZ, fZ) >>> 0
+         this.__wbg_generation !== nh && Wh("jbh");
+         return Ih.myrS(this.__wbg_ptr, hh, bh) >>> 0
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L168) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L168)

```diff
-       const QZ = JZ(ZZ, MZ.rKHY, MZ.EdKa),
+       const Bh = lh(hh, Ih.wV95, Ih.MxyY),
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L170) · [Before (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L170)

```diff
-         sZ = MZ.xP3A(QZ, aZ, fZ);
+         Vh = Ih.ng4Y(Bh, xh, bh);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L175-L183` → after: `L175-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L175-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L175-L183) · [Before (L175-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L175-L183)

```diff
-       MZ.buWN()
-     }
- 
-     function yZ() {
-       return MZ.NBm7() >>> 0
-     }
- 
-     function rZ() {
-       return cZ(MZ.fKDl())
+       Ih.ccMe()
+     }
+ 
+     function vh() {
+       return Ih.JBOt() >>> 0
+     }
+ 
+     function Zh() {
+       return Ch(Ih.kfEX())
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L189` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L189) · [Before (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L189)

```diff
-         nfPD: {
+         lmaC: {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L191` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L191) · [Before (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L191)

```diff
-           y4M1: function(ZZ, fZ) {
+           dRxA: function(hh, bh) {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L194) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L194)

```diff
-           rGQn: function() {
+           j5kE: function() {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L197) · [Before (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L197)

```diff
-           YLTW: function(ZZ, fZ) {
+           uVNe: function(hh, bh) {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L200) · [Before (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L200)

```diff
-           qDK0: function(ZZ, fZ) {
+           J4Am: function(hh, bh) {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L203) · [Before (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L203)

```diff
-           WBRH: function() {
+           CZOM: function() {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L224-L226` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L224-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L224-L226) · [Before (L224-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L224-L226)

```diff
-       throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${ZZ} was used after its instance was recycled (__wbg_reset)`)
-     }
-     let KZ = IZ((ZZ => MZ.gw3P(ZZ, 1)));
+       throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${hh} was used after its instance was recycled (__wbg_reset)`)
+     }
+     let Th = oh((hh => Ih.tYWI(hh, 1)));
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L302) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L302)

```diff
-       return eZ = ZZ, MZ = ZZ.exports, LZ = fZ, uZ = null, zZ = null, MZ.KWy2(), MZ
+       return dh = hh, Ih = hh.exports, ph = bh, th = null, Xh = null, Ih.PWcG(), Ih
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L326) · [Before (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L326)

```diff
-           if (!ZZ.ok) throw new Error(`failed to fetch Wasm: ${ZZ.status} ${ZZ.statusText} fetching '${ZZ.url}'`);
+           if (!hh.ok) throw new Error(`failed to fetch Wasm: ${hh.status} ${hh.statusText} fetching '${hh.url}'`);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L355-L358` → after: `L355-L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L355-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L355-L358) · [Before (L355-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L355-L358)

```diff
-       MZ = void 0, eZ = void 0, uZ = null, zZ = null, oZ = new Array(1024).fill(void 0), oZ.push(void 0, null, !0, !1), nZ = oZ.length, gZ++, KZ = IZ((ZZ => MZ.gw3P(ZZ, 1)))
-     }
-     var HZ = QZ(3420),
-       PZ = QZ(10848);
+       Ih = void 0, dh = void 0, th = null, Xh = null, mh = new Array(1024).fill(void 0), mh.push(void 0, null, !0, !1), wh = mh.length, nh++, Th = oh((hh => Ih.tYWI(hh, 1)))
+     }
+     var Fh = Bh(4039),
+       sh = Bh(10888);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L362) · [Before (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L362)

```diff
-         super((0, HZ.r)(ZZ, fZ), {
+         super((0, Fh.B)(hh, bh), {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L381) · [Before (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L381)

```diff
-           await fZ, kZ ??= (0, HZ.u)(new QZ.U(QZ(66016)), (0, PZ.e)("bloxd_wasm_replay", "optional"));
+           await bh, zh ??= (0, Fh.F)(new Bh.U(Bh(66036)), (0, sh.c)("bloxd_wasm_replay", "optional"));
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5736e0f22783f8344346f40277aba53a6983f80074beeabbe6417df21af12ed8) · [After (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L385) · [Before (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplay.js#L385)

```diff
-             throw kZ = null, new UZ((0, HZ.w)(GZ), GZ)
+             throw zh = null, new qh((0, Fh.L)(kh), kh)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (121 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1-L2) · [Before (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1-L2)

```diff
- export const id = 93;
- export const ids = [85, 93, 133];
+ export const id = 94;
+ export const ids = [86, 94, 134];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L4)

```diff
-   39784: (ZZ, fZ, QZ) => {
+   39730: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L6-L7)

```diff
-       b: () => GZ,
-       c: () => pZ,
+       d: () => kh,
+       e: () => Oh,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L10)

```diff
-       h: () => yZ
+       i: () => vh
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L12-L13` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L12-L13) · [Before (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L12-L13)

```diff
-     var aZ = QZ(116),
-       sZ = QZ(2341);
+     var xh = Bh(87),
+       Vh = Bh(2382);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L18) · [Before (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L18)

```diff
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${GZ}`
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${kh}`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L27)

```diff
-       return (0, sZ.c)(new Blob([ZZ], {
+       return (0, Vh.e)(new Blob([hh], {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L32)

```diff
-   43215: (ZZ, fZ, QZ) => {
+   43123: (hh, bh, Bh) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L34-L35) · [Before (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L34-L35)

```diff
-       e: () => IZ,
-       g: () => CZ
+       b: () => oh,
+       c: () => Wh
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L37) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L37)

```diff
-     var aZ = QZ(472),
+     var xh = Bh(419),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L39) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L39)

```diff
-       GZ = QZ(10648);
+       kh = Bh(10688);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L52)

```diff
-         NZ = await Promise.race([(async () => await sZ.g.setItem(yZ, QZ) && sZ.g.setItem(pZ, GZ))(), (0, aZ.N)(gZ).then((() => !1))]);
+         Rh = await Promise.race([(async () => await Vh.c.setItem(vh, Bh) && Vh.c.setItem(Oh, kh))(), (0, xh.P)(nh).then((() => !1))]);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L56) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L56)

```diff
-         ZC: NZ
+         ZW: Rh
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L58) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L58)

```diff
-       sZ.m.setItem(rZ, IZ)
+       Vh.g.setItem(Zh, oh)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L62-L63` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L62-L63) · [Before (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L62-L63)

```diff
-       const fZ = sZ.m.getItem(rZ);
-       null !== fZ && sZ.m.removeItem(rZ);
+       const bh = Vh.g.getItem(Zh);
+       null !== bh && Vh.g.removeItem(Zh);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L65) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L65)

```diff
-         aZ = await sZ.g.getItem(yZ),
+         xh = await Vh.c.getItem(vh),
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L69-L70` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L69-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L69-L70) · [Before (L69-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L69-L70)

```diff
-       if (null !== aZ && (IZ || ("number" !== typeof aZ || QZ - aZ > NZ)) && (CZ = gZ && IZ && fZ.ZC ? await sZ.g.getItem(pZ) : null, await Promise.all([sZ.g.removeItem(yZ), sZ.g.removeItem(pZ)])), !gZ) return null;
-       if ((null === (ZZ = CZ) || void 0 === ZZ ? void 0 : ZZ.at) !== fZ.at) throw new Error(GZ.e.replayNotKept.text);
+       if (null !== xh && (oh || ("number" !== typeof xh || Bh - xh > Rh)) && (Wh = nh && oh && bh.ZW ? await Vh.c.getItem(Oh) : null, await Promise.all([Vh.c.removeItem(vh), Vh.c.removeItem(Oh)])), !nh) return null;
+       if ((null === (hh = Wh) || void 0 === hh ? void 0 : hh.at) !== bh.at) throw new Error(kh.d.replayNotKept.text);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L77) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L77)

```diff
-   43210: (ZZ, fZ, QZ) => {
+   43117: (hh, bh, Bh) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L81) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L81)

```diff
-       e: () => sZ
+       h: () => Vh
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L93) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L93)

```diff
-   10648: (ZZ, fZ, QZ) => {
+   10688: (hh, bh, Bh) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L95-L98` → after: `L95-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L95-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L95-L98) · [Before (L95-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L95-L98)

```diff
-       e: () => pZ,
-       i: () => NZ,
-       l: () => gZ,
-       n: () => rZ
+       d: () => Oh,
+       h: () => Rh,
+       j: () => nh,
+       l: () => Zh
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L219) · [Before (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L219)

```diff
-       aZ.l.jI("hideBottomMessage", ZZ.text)
+       xh.i.OW("hideBottomMessage", hh.text)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L224-L225) · [Before (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L224-L225)

```diff
-       const QZ = null !== (fZ = ZZ.timeoutMs) && void 0 !== fZ ? fZ : "Error" === ZZ.type ? sZ : GZ;
-       aZ.l.jI("showBottomMessage", {
+       const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
+       xh.i.OW("showBottomMessage", {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L232) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L232)

```diff
-   10673: (ZZ, fZ, QZ) => {
+   10706: (hh, bh, Bh) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L234-L235` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L234-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L234-L235) · [Before (L234-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L234-L235)

```diff
-       b: () => rZ,
-       e: () => yZ
+       c: () => Zh,
+       f: () => vh
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L237) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L237)

```diff
-     var aZ = QZ(10654);
+     var xh = Bh(10690);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L243-L244` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L243-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L243-L244) · [Before (L243-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L243-L244)

```diff
-       if (null === fZ || !aZ.d.test(fZ.pG)) return ZZ;
-       const QZ = (new TextEncoder).encode(`${fZ.whole?GZ:pZ}${fZ.pG}`),
+       if (null === bh || !xh.e.test(bh.Lx)) return hh;
+       const Bh = (new TextEncoder).encode(`${bh.whole?kh:Oh}${bh.Lx}`),
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L251` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L251) · [Before (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L251)

```diff
-       const yZ = null !== (QZ = fZ.followEntityId) && void 0 !== QZ ? QZ : null;
+       const vh = null !== (Bh = bh.followEntityId) && void 0 !== Bh ? Bh : null;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L253) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L253)

```diff
-         pG: yZ,
+         Lx: vh,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L261-L262` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L261-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L261-L262) · [Before (L261-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L261-L262)

```diff
-         return yZ[0] !== GZ && yZ[0] !== pZ || !aZ.d.test(rZ) ? null : {
-           pG: rZ,
+         return vh[0] !== kh && vh[0] !== Oh || !xh.e.test(Zh) ? null : {
+           Lx: Zh,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L268) · [Before (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L268)

```diff
-   8451: (ZZ, fZ, QZ) => {
+   8465: (hh, bh, Bh) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L279-L281` → after: `L279-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L279-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L279-L281) · [Before (L279-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L279-L281)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
+     var xh, Vh = Bh(8467),
+       kh = Bh(1123),
+       Oh = Bh(7675);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L287) · [Before (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L287)

```diff
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
+       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L299) · [Before (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L299)

```diff
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L343) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L343)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
+     }, (0, Oh.g)() && (vh._unlockAudio = () => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L368` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L368) · [Before (L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L368)

```diff
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
+           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L441) · [Before (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L441)

```diff
-     oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
+     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L445) · [Before (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L445)

```diff
-   54685: (ZZ, fZ, QZ) => {
+   54799: (hh, bh, Bh) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L447-L448` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L447-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L447-L448) · [Before (L447-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L447-L448)

```diff
-       d: () => aZ,
-       e: () => sZ
+       c: () => xh,
+       f: () => Vh
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L457) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L457)

```diff
-   65941: (ZZ, fZ, QZ) => {
+   65954: (hh, bh, Bh) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L462-L468` → after: `L462-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L462-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L462-L468) · [Before (L462-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L462-L468)

```diff
-     var aZ = QZ(10648),
-       sZ = QZ(43215),
-       GZ = QZ(10673),
-       pZ = QZ(43210),
-       yZ = QZ(7643),
-       rZ = QZ(8383),
-       NZ = QZ(54685);
+     var xh = Bh(10688),
+       Vh = Bh(43123),
+       kh = Bh(10706),
+       Oh = Bh(43117),
+       vh = Bh(7094),
+       Zh = Bh(8389),
+       Rh = Bh(54799);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L481) · [Before (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L481)

```diff
-           pG: this.asOpened.pG,
+           Lx: this.asOpened.Lx,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L487) · [Before (L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L487)

```diff
-           pG: this.asOpened.pG,
+           Lx: this.asOpened.Lx,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L489` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L489) · [Before (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L489)

```diff
-         }, this.asOpened.pG)
+         }, this.asOpened.Lx)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L504` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L504) · [Before (L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L504)

```diff
-       CZ = new Set(["VK"]);
+       Wh = new Set(["oH"]);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L508) · [Before (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L508)

```diff
-         this.deps = ZZ, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this … [truncated]
+         this.deps = hh, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this … [truncated]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L517) · [Before (L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L517)

```diff
-         return null !== this.lastView && this.lastView.state !== rZ.Hd.None
+         return null !== this.lastView && this.lastView.state !== Zh.yd.None
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L529) · [Before (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L529)

```diff
-         return this.cropping ? aZ.e.cropBusy.text : null
+         return this.cropping ? xh.d.cropBusy.text : null
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L540) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L540)

```diff
-           if (!gZ.setPlayback(!0)) throw new Error(aZ.e.cantOpen.text);
+           if (!nh.setPlayback(!0)) throw new Error(xh.d.cantOpen.text);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L545) · [Before (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L545)

```diff
-           CZ = (0, GZ.b)(ZZ, fZ);
+           Wh = (0, kh.c)(hh, bh);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L549) · [Before (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L549)

```diff
-           KZ = await gZ.open(ZZ, (() => (0, sZ.e)(ZZ, fZ)), null !== (vZ = null === CZ || void 0 === CZ ? void 0 : CZ.pG) && void 0 !== vZ ? vZ : null)
+           Th = await nh.open(hh, (() => (0, Vh.b)(hh, bh)), null !== (Hh = null === Wh || void 0 === Wh ? void 0 : Wh.Lx) && void 0 !== Hh ? Hh : null)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L553) · [Before (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L553)

```diff
-         if (IZ !== this.epoch && "reloading" !== KZ) throw new Error(aZ.e.coreStopped.text);
+         if (oh !== this.epoch && "reloading" !== Th) throw new Error(xh.d.coreStopped.text);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L561-L566` → after: `L561-L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L561-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L561-L566) · [Before (L561-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L561-L566)

```diff
-               case rZ.xd.ModuleTrap:
-                 return aZ.e.coreStopped;
-               case rZ.xd.ModuleLoad:
-                 return aZ.e.viewerLoadFailed;
-               case rZ.xd.TooLarge:
-                 return aZ.e.cantOpen
+               case Zh.pd.ModuleTrap:
+                 return xh.d.coreStopped;
+               case Zh.pd.ModuleLoad:
+                 return xh.d.viewerLoadFailed;
+               case Zh.pd.TooLarge:
+                 return xh.d.cantOpen
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L572) · [Before (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L572)

```diff
-         return this.rejectSave(new Error(aZ.e.saveClosed.text)), this.fileName = null !== (QZ = null !== (pZ = fZ.fileName) && void 0 !== pZ ? pZ : null === (yZ = fZ.fileHandle) || void 0 === yZ ? void 0 : yZ.name) && void 0 !== QZ ? QZ : null, this.fileHandle = null !== (NZ = fZ … [truncated]
+         return this.rejectSave(new Error(xh.d.saveClosed.text)), this.fileName = null !== (Bh = null !== (Oh = bh.fileName) && void 0 !== Oh ? Oh : null === (vh = bh.fileHandle) || void 0 === vh ? void 0 : vh.name) && void 0 !== Bh ? Bh : null, this.fileHandle = null !== (Rh = bh … [truncated]
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L580) · [Before (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L580)

```diff
-         this.holds.has("VK") || this.deps.client.play()
+         this.holds.has("oH") || this.deps.client.play()
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L586` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L586) · [Before (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L586)

```diff
-         this.isOpen && this.pause(), this.hold("VK")
+         this.isOpen && this.pause(), this.hold("oH")
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L591` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L591) · [Before (L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L591)

```diff
-         null !== QZ && (fZ || ZZ < QZ.oC) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ZZ, fZ)
+         null !== Bh && (bh || hh < Bh.pW) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(hh, bh)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L601) · [Before (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L601)

```diff
-         null !== ZZ && ZZ.state !== rZ.Hd.None && this.setCameraMode(NZ.d[(NZ.d.indexOf(ZZ.cameraMode) + 1) % NZ.d.length])
+         null !== hh && hh.state !== Zh.yd.None && this.setCameraMode(Rh.c[(Rh.c.indexOf(hh.cameraMode) + 1) % Rh.c.length])
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L632) · [Before (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L632)

```diff
-         return !(fZ <= ZZ) && (null !== this.pendingSave ? (this.deps.notify(aZ.e.saveBusy), !1) : !!this.deps.client.crop(ZZ, fZ) && (this.cropAsked = !0, this.hold("crop"), !0))
+         return !(bh <= hh) && (null !== this.pendingSave ? (this.deps.notify(xh.d.saveBusy), !1) : !!this.deps.client.crop(hh, bh) && (this.cropAsked = !0, this.hold("crop"), !0))
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L635) · [Before (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L635)

```diff
-         return null !== this.pendingSave ? Promise.reject(new Error(aZ.e.saveBusy.text)) : new Promise(((ZZ, fZ) => {
+         return null !== this.pendingSave ? Promise.reject(new Error(xh.d.saveBusy.text)) : new Promise(((hh, bh) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L639` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L639) · [Before (L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L639)

```diff
-               ZZ((0, GZ.e)(fZ, QZ))
+               hh((0, kh.f)(bh, Bh))
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L643) · [Before (L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L643)

```diff
-           this.pendingSave = aZ, this.editsAtSave = this.edits, this.deps.client.save((0, NZ.e)()).then((ZZ => {
+           this.pendingSave = xh, this.editsAtSave = this.edits, this.deps.client.save((0, Rh.f)()).then((hh => {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L646) · [Before (L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L646)

```diff
-             this.pendingSave === aZ && this.rejectSave(ZZ instanceof Error ? ZZ : new Error(String(ZZ)))
+             this.pendingSave === xh && this.rejectSave(hh instanceof Error ? hh : new Error(String(hh)))
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L664` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L664) · [Before (L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L664)

```diff
-         this.fileHandle = ZZ, this.fileName = null !== (QZ = null !== (aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.name) && void 0 !== aZ ? aZ : fZ) && void 0 !== QZ ? QZ : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this … [truncated]
+         this.fileHandle = hh, this.fileName = null !== (Bh = null !== (xh = null === hh || void 0 === hh ? void 0 : hh.name) && void 0 !== xh ? xh : bh) && void 0 !== Bh ? Bh : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this … [truncated]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L667` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L667) · [Before (L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L667)

```diff
-         this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(aZ.e.coreStopped.text)), this.rejectSave(new Error(aZ.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
+         this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(xh.d.coreStopped.text)), this.rejectSave(new Error(xh.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L673-L674` → after: `L673-L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L673-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L673-L674) · [Before (L673-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L673-L674)

```diff
-         this.lastView = aZ, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== aZ && aZ.state !== rZ.Hd.None && aZ.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(aZ), this.settleOpen(null), (0, yZ.f)()), this.c … [truncated]
-         const GZ = 0 === this.settleFrames && 0 === (null !== (ZZ = null === (fZ = (QZ = this.deps).meshPending) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : 0);
+         this.lastView = xh, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== xh && xh.state !== Zh.yd.None && xh.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(xh), this.settleOpen(null), (0, vh.i)()), this.c … [truncated]
+         const kh = 0 === this.settleFrames && 0 === (null !== (hh = null === (bh = (Bh = this.deps).meshPending) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : 0);
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L683` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L683) · [Before (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L683)

```diff
-           oC: QZ
+           pW: Bh
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L692) · [Before (L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L692)

```diff
-         (0, yZ.f)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
+         (0, vh.i)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L696) · [Before (L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L696)

```diff
-           case rZ.xd.TooLarge:
+           case Zh.pd.TooLarge:
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L698-L699` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L698-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L698-L699) · [Before (L698-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L698-L699)

```diff
-           case rZ.xd.Open:
-           case rZ.xd.NothingStaged: {
+           case Zh.pd.Open:
+           case Zh.pd.NothingStaged: {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L701` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L701) · [Before (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L701)

```diff
-             const fZ = (0, pZ.d)(ZZ.version) ? aZ.e.replayTooOld : aZ.e.cantOpen;
+             const bh = (0, Oh.d)(hh.version) ? xh.d.replayTooOld : xh.d.cantOpen;
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L705-L706` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L705-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L705-L706) · [Before (L705-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L705-L706)

```diff
-           case rZ.xd.Crop:
-             if (ZZ.code === rZ.ud.Busy) {
+           case Zh.pd.Crop:
+             if (hh.code === Zh.ld.Busy) {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L714` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L714) · [Before (L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L714)

```diff
-             this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(aZ.e.cropFailed);
+             this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(xh.d.cropFailed);
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L716-L719` → after: `L716-L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L716-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L716-L719) · [Before (L716-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L716-L719)

```diff
-           case rZ.xd.ModuleTrap:
-           case rZ.xd.ModuleLoad:
-           case rZ.xd.Port:
-             this.moduleEnded(ZZ.reason === rZ.xd.ModuleTrap ? aZ.e.coreStopped : aZ.e.cantOpen);
+           case Zh.pd.ModuleTrap:
+           case Zh.pd.ModuleLoad:
+           case Zh.pd.Port:
+             this.moduleEnded(hh.reason === Zh.pd.ModuleTrap ? xh.d.coreStopped : xh.d.cantOpen);
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L721) · [Before (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L721)

```diff
-           case rZ.xd.NotLive:
+           case Zh.pd.NotLive:
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L725) · [Before (L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L725)

```diff
-             console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ZZ.reason})`), this.seekAsked = !1, this.release("seek")
+             console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${hh.reason})`), this.seekAsked = !1, this.release("seek")
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L737) · [Before (L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L737)

```diff
-         this.rejectSave(new Error(ZZ ? aZ.e.saveBusy.text : "The replay couldn't be saved"))
+         this.rejectSave(new Error(hh ? xh.d.saveBusy.text : "The replay couldn't be saved"))
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L743` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L743) · [Before (L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L743)

```diff
-         null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(aZ.e.cropBusy.text)) : this.deps.notify(aZ.e.cropBusy)
+         null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(xh.d.cropBusy.text)) : this.deps.notify(xh.d.cropBusy)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L768` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L768) · [Before (L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L768)

```diff
-   65932: (ZZ, fZ, QZ) => {
+   65947: (hh, bh, Bh) => {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L774-L777` → after: `L774-L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L774-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L774-L777) · [Before (L774-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L774-L777)

```diff
-     var aZ = QZ(2341),
-       sZ = QZ(1782),
-       GZ = QZ(74),
-       pZ = QZ(1360),
+     var xh = Bh(2382),
+       Vh = Bh(1804),
+       kh = Bh(52),
+       Oh = Bh(1326),
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L779-L781` → after: `L779-L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L779-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L779-L781) · [Before (L779-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L779-L781)

```diff
-       rZ = QZ(1909),
-       NZ = QZ(1599),
-       gZ = QZ(116);
+       Zh = Bh(1924),
+       Rh = Bh(1569),
+       nh = Bh(87);
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L786` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L786) · [Before (L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L786)

```diff
-       return "webm" === ZZ ? IZ : CZ
+       return "webm" === hh ? oh : Wh
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L798-L799` → after: `L798-L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L798-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L798-L799) · [Before (L798-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L798-L799)

```diff
-     var qZ = QZ(1581),
-       zZ = QZ(1395);
+     var fh = Bh(1546),
+       Xh = Bh(1364);
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L822) · [Before (L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L822)

```diff
-           children: [(0, zZ.jsx)(qZ.d, {
+           children: [(0, Xh.jsx)(fh.c, {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L841` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L842) · [Before (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L841)

```diff
-           }), ZZ.disabled && ZZ.disabledReason && (0, zZ.jsx)(qZ.d, {
+           }), hh.disabled && hh.disabledReason && (0, Xh.jsx)(fh.c, {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L865` → after: `L866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L866) · [Before (L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L865)

```diff
-           children: [(0, zZ.jsx)(NZ.d, {
+           children: [(0, Xh.jsx)(Rh.e, {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L869` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L870) · [Before (L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L869)

```diff
-             children: `Your device does not support exporting. Try recording with an external software like ${ZZ}.`
+             children: `Your device does not support exporting. Try recording with an external software like ${hh}.`
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L872` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L873) · [Before (L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L872)

```diff
-             children: (0, zZ.jsx)(rZ.M, {
+             children: (0, Xh.jsx)(Zh.R, {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L920` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L921) · [Before (L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L920)

```diff
-         children: [(0, zZ.jsx)(NZ.d, {
+         children: [(0, Xh.jsx)(Rh.e, {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L943` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L944) · [Before (L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L943)

```diff
-           children: [(0, zZ.jsx)(rZ.k, {
+           children: [(0, Xh.jsx)(Zh.l, {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L953` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L954) · [Before (L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L953)

```diff
-           }), (0, zZ.jsx)(rZ.M, {
+           }), (0, Xh.jsx)(Zh.R, {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L963-L967` → after: `L964-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L964-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L964-L968) · [Before (L963-L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L963-L967)

```diff
-     var cZ = QZ(39784),
-       bZ = QZ(10648),
-       AZ = QZ(8451),
-       WZ = QZ(7646),
-       SZ = QZ(7643);
+     var Ch = Bh(39730),
+       ih = Bh(10688),
+       Yh = Bh(8465),
+       Qh = Bh(7098),
+       Lh = Bh(7094);
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L977` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L978) · [Before (L977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L977)

```diff
-           of WZ.h)
+           of Qh.g)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1006` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1007) · [Before (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1006)

```diff
-     var XZ = QZ(44601);
+     var Jh = Bh(44536);
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1019` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1020) · [Before (L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1019)

```diff
-         subtitle: bZ.e.appCantSave.text,
+         subtitle: ih.d.appCantSave.text,
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1061` → after: `L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1062) · [Before (L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1061)

```diff
-       const gZ = null !== (fZ = null === (QZ = GZ.startFailure) || void 0 === QZ ? void 0 : QZ.call(GZ)) && void 0 !== fZ ? fZ : null;
+       const nh = null !== (bh = null === (Bh = kh.startFailure) || void 0 === Bh ? void 0 : Bh.call(kh)) && void 0 !== bh ? bh : null;
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1071` → after: `L1072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1072) · [Before (L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1071)

```diff
-         IZ = await MZ(pZ.includeUi, (() => GZ.canvas()), GZ.YC)
+         oh = await Ih(Oh.includeUi, (() => kh.canvas()), kh.UW)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1084` → after: `L1085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1085) · [Before (L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1084)

```diff
-         CZ = GZ.playbackSpeed(), GZ.closeViewer(), GZ.setPlaybackSpeed(1), GZ.pause(), GZ.seekToTick(null !== yZ && void 0 !== yZ ? yZ : 0);
+         Wh = kh.playbackSpeed(), kh.closeViewer(), kh.setPlaybackSpeed(1), kh.pause(), kh.seekToTick(null !== vh && void 0 !== vh ? vh : 0);
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1092` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1093) · [Before (L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1092)

```diff
-           return null !== QZ && void 0 !== QZ ? QZ : null
+           return null !== Bh && void 0 !== Bh ? Bh : null
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1099` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1100) · [Before (L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1099)

```diff
-           if (!fZ) throw new Error(`No MediaRecorder mime type available for ${ZZ}`);
+           if (!bh) throw new Error(`No MediaRecorder mime type available for ${hh}`);
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1142` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1143) · [Before (L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1142)

```diff
-         const gZ = null !== (nZ = null === (WZ = GZ.playbackFailure) || void 0 === WZ ? void 0 : WZ.call(GZ)) && void 0 !== nZ ? nZ : null;
+         const nh = null !== (wh = null === (Qh = kh.playbackFailure) || void 0 === Qh ? void 0 : Qh.call(kh)) && void 0 !== wh ? wh : null;
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1145` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1146) · [Before (L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1145)

```diff
-           subtitle: `${gZ} Nothing was saved.`
+           subtitle: `${nh} Nothing was saved.`
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1150` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1151) · [Before (L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1150)

```diff
-         zZ.size > 0 ? (0, aZ.c)(zZ, function(ZZ, fZ) {
+         Xh.size > 0 ? (0, xh.e)(Xh, function(hh, bh) {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1154-L1155` → after: `L1155-L1156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1155-L1156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1155-L1156) · [Before (L1154-L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1154-L1155)

```diff
-           if (ZZ) return `${ZZ.replace(/\.bloxdreplay$/i,"")}.${QZ}`;
-           return `bloxd-replay-${Date.now()}.${QZ}`
+           if (hh) return `${hh.replace(/\.bloxdreplay$/i,"")}.${Bh}`;
+           return `bloxd-replay-${Date.now()}.${Bh}`
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1187-L1189` → after: `L1188-L1190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1188-L1190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1188-L1190) · [Before (L1187-L1189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1187-L1189)

```diff
-     var iZ = QZ(65941),
-       HZ = QZ(8383),
-       PZ = QZ(4556);
+     var gh = Bh(65954),
+       Fh = Bh(8389),
+       sh = Bh(4848);
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1196` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1197) · [Before (L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1196)

```diff
-       return (null === (fZ = ZZ.view) || void 0 === fZ ? void 0 : fZ.state) === HZ.Hd.Cropping || ZZ.held.includes("crop")
+       return (null === (bh = hh.view) || void 0 === bh ? void 0 : bh.state) === Fh.yd.Cropping || hh.held.includes("crop")
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1203` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1204) · [Before (L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1203)

```diff
-           rZ = null !== (fZ = null === yZ || void 0 === yZ ? void 0 : yZ.view) && void 0 !== fZ ? fZ : null,
+           Zh = null !== (bh = null === vh || void 0 === vh ? void 0 : vh.view) && void 0 !== bh ? bh : null,
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1205-L1206` → after: `L1206-L1207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1206-L1207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1206-L1207) · [Before (L1205-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1205-L1206)

```diff
-         if (!yZ || !rZ || rZ.state === HZ.Hd.None || 0 === rZ.totalTicks || !NZ || DZ(yZ)) return null;
-         const gZ = null !== (QZ = ZZ.now) && void 0 !== QZ ? QZ : () => performance.now(),
+         if (!vh || !Zh || Zh.state === Fh.yd.None || 0 === Zh.totalTicks || !Rh || Dh(vh)) return null;
+         const nh = null !== (Bh = hh.now) && void 0 !== Bh ? Bh : () => performance.now(),
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1210` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1211) · [Before (L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1210)

```diff
-             return fZ === yZ && fZ.id === IZ && fZ.isOpen ? fZ : null
+             return bh === vh && bh.id === oh && bh.isOpen ? bh : null
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1212` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1213) · [Before (L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1212)

```diff
-           KZ = Math.min(null !== (aZ = null === (sZ = rZ.mark) || void 0 === sZ ? void 0 : sZ.outTick) && void 0 !== aZ ? aZ : 1 / 0, rZ.totalTicks - 1);
+           Th = Math.min(null !== (xh = null === (Vh = Zh.mark) || void 0 === Vh ? void 0 : Vh.outTick) && void 0 !== xh ? xh : 1 / 0, Zh.totalTicks - 1);
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1217` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1218) · [Before (L1217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1217)

```diff
-           return (null === (ZZ = CZ()) || void 0 === ZZ || null === (fZ = ZZ.view) || void 0 === fZ ? void 0 : fZ.state) === HZ.Hd.Playing
+           return (null === (hh = Wh()) || void 0 === hh || null === (bh = hh.view) || void 0 === bh ? void 0 : bh.state) === Fh.yd.Playing
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1220-L1221` → after: `L1221-L1222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1221-L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1221-L1222) · [Before (L1220-L1221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1220-L1221)

```diff
-           YC: HZ.Ud,
-           playbackMarkInTick: null !== (GZ = null === (pZ = rZ.mark) || void 0 === pZ ? void 0 : pZ.inTick) && void 0 !== GZ ? GZ : null,
+           UW: Fh.Id,
+           playbackMarkInTick: null !== (kh = null === (Oh = Zh.mark) || void 0 === Oh ? void 0 : Oh.inTick) && void 0 !== kh ? kh : null,
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1228` → after: `L1229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1229) · [Before (L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1228)

```diff
-             return null !== (ZZ = null === (fZ = CZ()) || void 0 === fZ ? void 0 : fZ.fileName) && void 0 !== ZZ ? ZZ : null
+             return null !== (hh = null === (bh = Wh()) || void 0 === bh ? void 0 : bh.fileName) && void 0 !== hh ? hh : null
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1232` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1233) · [Before (L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1232)

```diff
-             return null !== (ZZ = null === (fZ = CZ()) || void 0 === fZ || null === (QZ = fZ.view) || void 0 === QZ ? void 0 : QZ.speed) && void 0 !== ZZ ? ZZ : 1
+             return null !== (hh = null === (bh = Wh()) || void 0 === bh || null === (Bh = bh.view) || void 0 === Bh ? void 0 : Bh.speed) && void 0 !== hh ? hh : 1
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1258` → after: `L1259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1259) · [Before (L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1258)

```diff
-             return null !== vZ && null !== CZ() && (!!qZ() || !uZ && (null !== (ZZ = null === (fZ = CZ()) || void 0 === fZ || null === (QZ = fZ.view) || void 0 === QZ ? void 0 : QZ.oC) && void 0 !== ZZ ? ZZ : 0) < KZ && gZ() - vZ < UZ)
+             return null !== Hh && null !== Wh() && (!!fh() || !th && (null !== (hh = null === (bh = Wh()) || void 0 === bh || null === (Bh = bh.view) || void 0 === Bh ? void 0 : Bh.pW) && void 0 !== hh ? hh : 0) < Th && nh() - Hh < qh)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1272` → after: `L1273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1273) · [Before (L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1272)

```diff
-             return null === QZ ? "The replay closed before the video finished." : (null !== (ZZ = null === (fZ = QZ.view) || void 0 === fZ ? void 0 : fZ.oC) && void 0 !== ZZ ? ZZ : 0) >= KZ ? null : uZ ? "The replay stopped before the video finished." : "The replay didn't start p … [truncated]
+             return null === Bh ? "The replay closed before the video finished." : (null !== (hh = null === (bh = Bh.view) || void 0 === bh ? void 0 : bh.pW) && void 0 !== hh ? hh : 0) >= Th ? null : th ? "The replay stopped before the video finished." : "The replay didn't start p … [truncated]
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1281` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1282) · [Before (L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1281)

```diff
-           holdInput: PZ.f
+           holdInput: sh.e
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1286` → after: `L1287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1287) · [Before (L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1286)

```diff
-   10654: (ZZ, fZ, QZ) => {
+   10690: (hh, bh, Bh) => {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1288-L1289` → after: `L1289-L1290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1289-L1290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1289-L1290) · [Before (L1288-L1289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1288-L1289)

```diff
-       d: () => gZ,
-       f: () => pZ,
+       e: () => nh,
+       g: () => Oh,
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1303` → after: `L1304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1304) · [Before (L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1303)

```diff
-       rZ = new RegExp(`^${GZ.replace(/\//g,"\\/")}\\d{8}\\/[${yZ}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+       Zh = new RegExp(`^${kh.replace(/\//g,"\\/")}\\d{8}\\/[${vh}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1310` → after: `L1311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2R1311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d66e0fe59303206737e28117bad14023af568477e441d0dd4cd4f51112ad24e2) · [After (L1311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1311) · [Before (L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmReplayVideoExport.js#L1310)

```diff
-     new RegExp(`(${rZ.source})|(${IZ.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
+     new RegExp(`(${Zh.source})|(${oh.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L83) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L83)

```diff
-         const vZ = rZ ? 1 << rZ : sZ,
+         const Hh = Zh ? 1 << Zh : Vh,
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L91)

```diff
-         const zZ = new QZ((1 == fZ ? uZ || qZ : fZ ? 0 : qZ) + 12);
+         const Xh = new Bh((1 == bh ? th || fh : bh ? 0 : fh) + 12);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L97) · [Before (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L97)

```diff
-           w: fZ && 1 != fZ ? fZ : zZ.subarray(12),
+           w: bh && 1 != bh ? bh : Xh.subarray(12),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L297) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L297)

```diff
-             (SZ ? bZ : cZ)(ZZ.subarray(GZ, GZ += WZ), LZ.subarray(eZ), sZ)
+             (Lh ? ih : Ch)(hh.subarray(kh, kh += Qh), ph.subarray(dh), Vh)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L362) · [Before (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L362)

```diff
-             sZ ? fZ.y += SZ : LZ = pZ(LZ, 0, SZ)
+             Vh ? bh.y += Lh : ph = Oh(ph, 0, Lh)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L440) · [Before (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L440)

```diff
-         this.stop(QZ instanceof RangeError ? `out of memory decoding ${this.href}: ${ZZ(QZ)}` : `${this.href} did not decode: ${ZZ(QZ)}`)
+         this.stop(Bh instanceof RangeError ? `out of memory decoding ${this.href}: ${hh(Bh)}` : `${this.href} did not decode: ${hh(Bh)}`)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L444) · [Before (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L444)

```diff
-       if (null === this.sC) {
+       if (null === this.WW) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L446) · [Before (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L446)

```diff
-         return this.href = fZ, void(this.sC = new WZ(QZ))
+         return this.href = bh, void(this.WW = new Qh(Bh))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-550027724ffa650fcb817f19835ea0c48ad4e3e477339ce7fa31af944927f997) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L449) · [Before (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/wasmZstdDecoder.js#L449)

```diff
-       const fZ = this.sC;
+       const bh = this.WW;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L1-L2) · [Before (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L1-L2)

```diff
- export const id = 95;
- export const ids = [95];
+ export const id = 96;
+ export const ids = [96];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L4-L28` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L4-L28) · [Before (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L4-L28)

```diff
-     42652: (ZZ, fZ, QZ) => {
-       QZ.r(fZ), QZ.d(fZ, {
-         noteWasmJoin: () => HZ,
-         noteWasmPick: () => iZ,
-         noteWebGpuLoss: () => PZ,
-         startWebGpuLossDebug: () => tZ
-       });
-       var aZ = QZ(481),
-         sZ = QZ(20),
-         GZ = QZ(6240),
-         pZ = QZ(116),
-         yZ = QZ(128),
-         rZ = QZ(42259),
-         NZ = QZ(34),
-         gZ = QZ(781),
-         IZ = QZ(806),
- ... (9 more removed lines; see GitHub link above)
+   42619: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       noteWasmJoin: () => Fh,
+       noteWasmPick: () => gh,
+       noteWebGpuLoss: () => sh,
+       startWebGpuLossDebug: () => Nh
+     });
+     var xh = Bh(429),
+       Vh = Bh(19),
+       kh = Bh(6288),
+       Oh = Bh(87),
+       vh = Bh(93),
+       Zh = Bh(987),
+       Rh = Bh(34),
+       nh = Bh(765),
+       oh = Bh(790),
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L30-L182` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L30-L31) · [Before (L30-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L30-L182)

```diff
-       function JZ(ZZ, fZ) {
-         return `"${(ZZ.length>fZ?`${ZZ.slice(0,fZ)}...`:ZZ).replace(/[^ -~]|["\\]/g,"?")}"`
-       }
- 
-       function cZ(ZZ) {
-         return ZZ ? "yes" : "no"
-       }
- 
-       function bZ(ZZ) {
-         var fZ, QZ;
-         const aZ = ZZ.storedRenderer;
-         return [`loss holds ${cZ(ZZ.lossHolds)}`, `stops packs ${cZ(ZZ.lossStopsPack)}`, `any loss ${cZ(ZZ.anyLoss)}`, `old intel ${cZ(ZZ.oldIntelDriver)}`, `few wasm memories ${cZ(ZZ.fewWasmMemories)}`, `default off for packs ${cZ(ZZ.defaultOffForPacks)}`, `default off reason ${ … [truncated]
-       }
- 
-       function AZ(ZZ) {
-         var fZ, QZ, aZ;
- ... (137 more removed lines; see GitHub link above)
+     function lh(hh, bh) {
+       return `"${(hh.length>bh?`${hh.slice(0,bh)}...`:hh).replace(/[^ -~]|["\\]/g,"?")}"`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L185-L186` → after: `L34-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L34-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L34-L162) · [Before (L185-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L185-L186)

```diff
-     function PZ(ZZ, fZ) {
-       const QZ = LZ.loss();
+     function Ch(hh) {
+       return hh ? "yes" : "no"
+     }
+ 
+     function ih(hh) {
+       var bh, Bh;
+       const xh = hh.storedRenderer;
+       return [`loss holds ${Ch(hh.lossHolds)}`, `stops packs ${Ch(hh.lossStopsPack)}`, `any loss ${Ch(hh.anyLoss)}`, `old intel ${Ch(hh.oldIntelDriver)}`, `few wasm memories ${Ch(hh.fewWasmMemories)}`, `default off for packs ${Ch(hh.defaultOffForPacks)}`, `default off reason ${nu … [truncated]
+     }
+ 
+     function Yh(hh) {
+       var bh, Bh, xh;
+       return `pick (wasm): backend ${null!==(bh=hh.backend)&&void 0!==bh?bh:"none"}, webgpu fallback ${null!==(Bh=hh.reason)&&void 0!==Bh?Bh:"none"}, from ${null!==(xh=hh.source)&&void 0!==xh?xh:"none"}, storage pull breaks ${Ch(hh.storagePullBreaks)}; packs run ${Ch("webgpu"===h … [truncated]
+     }
+ 
+     function Qh(hh, bh, Bh) {
+ ... (113 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L188-L192` → after: `L164-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L164-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L164-L168) · [Before (L188-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L188-L192)

```diff
-       if ("cap" === QZ) return void XZ("further losses not logged");
-       const aZ = dZ();
-       XZ(function(ZZ, fZ, QZ) {
-         return `loss (wasm): ${ZZ}${null===fZ?"":` ${JZ(fZ,nZ)}`}; ${QZ}`
-       }(ZZ, fZ, `stored ${EZ((0,vZ.q)().now)}; holds ${aZ.lossHolds?"yes":"no"}, stops packs ${aZ.lossStopsPack?"yes":"no"}`))
+       if ("cap" === vh) return void Jh(`join ${Vh}: further joins not logged`);
+       const Zh = function(hh, bh) {
+           return null !== hh ? `failed: ${hh}` : null === bh ? "joined" : `joined without the pack: ${bh}`
+         }(bh, xh),
+         Rh = (null !== bh && void 0 !== bh ? bh : xh) === Lh ? `; cause: ${function(hh,bh,Bh,xh){var Vh,kh,Oh,vh;return null===hh?"pick not seen":"off_after_loss"===hh.reason?`off after a loss, ${"pack"===hh.source?function(hh,bh){return hh?`stopping packs: iOS, ${null!==bh&&void … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L194-L201` → after: `L170-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8aR170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0a83b531dba40b93619eef82266fd7ecf84d0bba3857d78eec1dd5b1f1eb8f8a) · [After (L170-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L170-L182) · [Before (L194-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/webGpuLossDebug.js#L194-L201)

```diff
-   },
-   42259: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ,
-       d: () => sZ
-     });
-     const aZ = "renderer",
-       sZ = "bloxdRenderer"
+     `:"not_requested"===hh.reason?`
+     not requested, from $ {
+       null !== (Oh = hh.source) && void 0 !== Oh ? Oh : "none"
+     }(setting $ {
+       bh.setting ? "on" : "off"
+     })`:`
+     $ {
+       null !== (Vh = hh.reason) && void 0 !== Vh ? Vh : "none"
+     }, from $ {
+       null !== (kh = hh.source) && void 0 !== kh ? kh : "none"
+     }
+     `}(dh,Sh(),"ios"===(0,Oh.getOperatingSystem)(),function(){const hh=(0,Hh.s)().now;return"number"===typeof(null===hh||void 0===hh?void 0:hh.losses)?hh.losses:null}())}`: "";
+     "outcome" !== vh ? (Jh(`join ${Vh}: ${kh.text}`), kh.runs && (Jh(`join ${Vh}: needs WebGPU; ${null===dh?"pick not seen":Yh(dh)}`), Jh(`join ${Vh}: ${ih(Sh())}`)), Jh(`join ${Vh}: ${Zh}${Rh}`)) : Jh(`join ${Vh}: ${Zh}${Rh}`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (1293 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed)

#### 1. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1)

```diff
- /*! For license information please see vulf6.worldgenWorker.a441d607.chunk.js.LICENSE.txt */
+ /*! For license information please see vzkonn.worldgenWorker.abc1c2d3.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L4)

```diff
-       66868: (ZZ, fZ, QZ) => {
+       66815: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8-L10)

```diff
-         var aZ = QZ(66898),
-           sZ = QZ(66880),
-           GZ = QZ(66989);
+         var xh = Bh(66926),
+           Vh = Bh(66848),
+           kh = Bh(66972);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L54` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L50) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L54)

```diff
-           return 36 * (1 === aZ ? ZZ : fZ) + 2 + Math.floor(32 * rZ(ZZ, fZ, QZ ^ CZ ^ aZ))
+           return 36 * (1 === xh ? hh : bh) + 2 + Math.floor(32 * vh(hh, bh, Bh ^ oh ^ xh))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L56-L57` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L52) · [Before (L56-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L56-L57)

```diff
-         var qZ = QZ(66875),
-           zZ = QZ(66884);
+         var th = Bh(66824);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L83-L85` → after: `L75-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L75-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L75-L78) · [Before (L83-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L83-L85)

```diff
-           ! function(ZZ) {
-             ZZ !== WZ && (WZ = ZZ, SZ = (0, qZ.i)(ZZ), LZ = yZ(ZZ))
-           }(ZZ);
+           let {
+             salt: xh,
+             globalHeight: Vh
+           } = hh;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L133` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L126) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L133)

```diff
-               return aZ > QZ && (GZ = .25 - GZ), ZZ < 0 && (GZ = .5 - GZ), fZ < 0 ? 1 - GZ : GZ
+               return xh > Bh && (kh = .25 - kh), hh < 0 && (kh = .5 - kh), bh < 0 ? 1 - kh : kh
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L156` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L149) · [Before (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L156)

```diff
-             this.seed = ZZ, this.fine = QZ, this.lookAt = aZ, this.salt = void 0, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId … [truncated]
+             this.source = hh, this.fine = Bh, this.lookAt = xh, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L166` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L159) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L166)

```diff
-             return QZ && dZ(QZ, ZZ, fZ) ? QZ : null
+             return Bh && Lh(Bh, hh, bh) ? Bh : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L173` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L166) · [Before (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L173)

```diff
-                 if (GZ && sZ >= GZ.floorY - zZ.f && aZ <= GZ.topY + oZ) {
+                 if (kh && Vh >= kh.floorY - th.g && xh <= kh.topY + Xh) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L184` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L177) · [Before (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L184)

```diff
-             if (fZ >= iZ && fZ <= HZ && NZ(ZZ, fZ, QZ, 1779033703 ^ this.salt) < PZ) return this.copperId;
+             if (bh >= Ih && bh <= Jh && Zh(hh, bh, Bh, 1779033703 ^ this.source.salt) < Sh) return this.copperId;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L195` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L188) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L195)

```diff
-             return void 0 === aZ && (this.cells.size >= 4096 && this.cells.clear(), aZ = MZ(this.seed, ZZ, fZ, this.lookAt), this.cells.set(QZ, aZ)), this.lastCellX = ZZ, this.lastCellZ = fZ, this.lastHole = aZ, aZ
+             return void 0 === xh && (this.cells.size >= 4096 && this.cells.clear(), xh = Yh(this.source, hh, bh, this.lookAt), this.cells.set(Bh, xh)), this.lastCellX = hh, this.lastCellZ = bh, this.lastHole = xh, xh
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L198` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L191-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L191-L192) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L198)

```diff
-         var kZ = QZ(66918);
+         var Nh = Bh(66909),
+           gh = Bh(66826);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L202` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L196) · [Before (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L202)

```diff
-             this.IC = fZ, this.chances = sZ, this.mound = GZ, this.order = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"], this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = QZ.salt ^ pZ(aZ), this.sinkholes = QZ.sinkholes;
+             this.KW = bh, this.chances = Vh, this.mound = kh, this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = Bh.salt ^ Oh(xh), this.sinkholes = Bh.sinkholes;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L223` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L217) · [Before (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L223)

```diff
-               for (let sZ = 0; sZ < yZ.height && rZ + sZ < this.IC; sZ++) rZ + sZ >= 0 && ZZ.set(aZ - fZ, rZ + sZ, GZ - QZ, yZ.block);
+               for (let Vh = 0; Vh < Zh.height && vh + Vh < this.KW; Vh++) vh + Vh >= 0 && hh.set(xh - bh, vh + Vh, kh - Bh, Zh.block);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L228` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L222) · [Before (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L228)

```diff
-             for (const CZ of this.order) {
+             for (const Wh of gh.b) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L230` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L224) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L230)

```diff
-               if (gZ += null !== (IZ = this.chances[CZ]) && void 0 !== IZ ? IZ : 0, NZ < gZ) return void(VZ.has(CZ) && this.sinkholes.taking(aZ, GZ) || this.place(ZZ, aZ - fZ, pZ + 1 - sZ, GZ - QZ, CZ, rZ(aZ, GZ, 1540483477 ^ this.salt)))
+               if (nh += null !== (oh = this.chances[Wh]) && void 0 !== oh ? oh : 0, Rh < nh) return void(Fh.has(Wh) && this.sinkholes.taking(xh, kh) || this.place(hh, xh - bh, Oh + 1 - Vh, kh - Bh, Wh, vh(xh, kh, 1540483477 ^ this.salt)))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L235` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L229) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L235)

```diff
-                 QZ + sZ >= 0 && QZ + sZ < this.IC && ZZ.set(fZ, QZ + sZ, aZ, GZ)
+                 Bh + Vh >= 0 && Bh + Vh < this.KW && hh.set(bh, Bh + Vh, xh, kh)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L244` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L238) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L244)

```diff
-         class YZ extends kZ.g {
+         class qh extends Nh.d {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L246` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L240) · [Before (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L246)

```diff
-             super(ZZ, fZ, QZ, aZ, sZ, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = GZ, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flow … [truncated]
+             super(hh, bh, Bh, xh, Vh, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = kh, this.key = void 0, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeCh … [truncated]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L252` → after: `L246-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L246-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L246-L259) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L252)

```diff
-             super.init(), this.floraGenerator = new DZ(this.blockMetadata, this.IC, this.noise, this.seed, this.floraChances, ((ZZ, fZ) => this.mound(ZZ, fZ)))
+             super.init();
+             const hh = new sh(this.blockMetadata, this.KW, this.noise, this.seed, this.floraChances, ((hh, bh) => this.mound(hh, bh)));
+             this.floraGenerator = hh, this.floraSalt = hh.salt
+           }
+           wastelandTables() {
+             return {
+               shared: this.noise.shared,
+               look: this.key,
+               heights: this.heightNoises(),
+               canyonCut: this.canyonStrength * this.canyonDepth,
+               outcropChance: this.outcropChance,
+               floraSalt: this.floraSalt,
+               floraChances: this.floraChances
+             }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L290` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L297) · [Before (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L290)

```diff
-               return 0 === aZ || 1 === aZ && rZ(ZZ, fZ, QZ ^ CZ ^ 3) < .5 ? 2 - aZ : 0
+               return 0 === xh || 1 === xh && vh(hh, bh, Bh ^ oh ^ 3) < .5 ? 2 - xh : 0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L316` → after: `L324-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L324-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L324-L331) · [Before (L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L316)

```diff
-             this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = yZ(ZZ), this.sinkholes  … [truncated]
+             this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.shared = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = f … [truncated]
+               return Oh(`${hh}Wasteland`)
+             }(hh);
+             const xh = (0, zh.f)(hh);
+             this.sinkholes = new ah({
+               salt: this.salt,
+               globalHeight: xh
+             }, bh, ((hh, bh) => this.fine(hh, bh)), ((hh, bh) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L319` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L334) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L319)

```diff
-             })), this.canyon = new sZ.i([{
+             })), this.canyon = new Vh.l([{
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L322` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L337) · [Before (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L322)

```diff
-             }], `${ZZ}WastelandCanyon`), this.canyonWarp = new sZ.i([{
+             }], `${hh}WastelandCanyon`), this.canyonWarp = new Vh.l([{
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L325` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L340) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L325)

```diff
-             }], `${ZZ}WastelandCanyonWarp`), this.canyonMask = new sZ.i([{
+             }], `${hh}WastelandCanyonWarp`), this.canyonMask = new Vh.l([{
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L328` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L343) · [Before (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L328)

```diff
-             }], `${ZZ}WastelandCanyonMask`), this.patchNoise = new sZ.i([{
+             }], `${hh}WastelandCanyonMask`), this.patchNoise = new Vh.l([{
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L334` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L349) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L334)

```diff
-             }], `${ZZ}WastelandPatch`), this.fineNoise = new sZ.i([{
+             }], `${hh}WastelandPatch`), this.fineNoise = new Vh.l([{
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L340` → after: `L355-L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L355-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L355-L363) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L340)

```diff
-             }], `${ZZ}WastelandFine`)
+             }], `${hh}WastelandFine`), this.shared = {
+               salt: this.salt,
+               globalHeight: xh,
+               canyon: this.canyon,
+               canyonWarp: this.canyonWarp,
+               canyonMask: this.canyonMask,
+               patch: this.patchNoise,
+               fine: this.fineNoise
+             }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L363-L366` → after: `L386-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L386-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L386-L389) · [Before (L363-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L363-L366)

```diff
-         var TZ = QZ(4004),
-           RZ = QZ(472),
-           mZ = QZ(66910),
-           lZ = QZ(66906);
+         var jh = Bh(4618),
+           eh = Bh(419),
+           Gh = Bh(66939),
+           yh = Bh(66935);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L376-L377` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L399-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L399-L400) · [Before (L376-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L376-L377)

```diff
-             const ZZ = new mZ.b;
-             return ZZ.set(0, 0, 0, wZ("5BMAAh0CiAEBHQGIAQEdA4gBBB0BiAECHQ8AAoEBAYgBAYEBBIgBAYEBBYgBA4EBDwAFgQEBiAEFfwOBAQOIAQ8AAYIBBYABBX8BgAEBggEBgAEBggEBgAEBggEPAAGCAQWAAQV/AYIBBIABAYIBDwABggEFgAEFfwGAAQEAA4ABAYIBDwABggEFgAEFfwWAAQGCAQ8AAYIBAYABAQAMgAECggEPAAGCAQWAAQKCAQiAAQGCA … [truncated]
+             const hh = new Gh.c;
+             return hh.set(0, 0, 0, rh("5BMAAh0CiAEBHQGIAQEdA4gBBB0BiAECHQ8AAoEBAYgBAYEBBIgBAYEBBYgBA4EBDwAFgQEBiAEFfwOBAQOIAQ8AAYIBBYABBX8BgAEBggEBgAEBggEBgAEBggEPAAGCAQWAAQV/AYIBBIABAYIBDwABggEFgAEFfwGAAQEAA4ABAYIBDwABggEFgAEFfwWAAQGCAQ8AAYIBAYABAQAMgAECggEPAAGCAQWAAQKCAQiAAQGCA … [truncated]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L417-L418` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L440-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L440-L441) · [Before (L417-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L417-L418)

```diff
-               qualityDistribution: new TZ.e([{
-                 value: RZ.f.UNCOMMON,
+               qualityDistribution: new jh.i([{
+                 value: eh.i.UNCOMMON,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L421` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L444) · [Before (L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L421)

```diff
-                 value: RZ.f.RARE,
+                 value: eh.i.RARE,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L424` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L447) · [Before (L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L424)

```diff
-                 value: RZ.f.EPIC,
+                 value: eh.i.EPIC,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L432` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L455) · [Before (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L432)

```diff
-               mobTypeDistribution: new TZ.e([{
+               mobTypeDistribution: new jh.i([{
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L440` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L463) · [Before (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L440)

```diff
-           return (0, kZ.kb)(ZZ, [{
+           return (0, Nh.$)(hh, [{
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L450` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L473) · [Before (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L450)

```diff
-             super(ZZ, fZ, QZ, `${GZ}DustFlats`, pZ, yZ, af(aZ.j.MEDIUM, 1.25, Zf)), this.key = "dustFlats", this.floraChances = {
+             super(hh, bh, Bh, `${kh}DustFlats`, Oh, vh, hb(xh.h.MEDIUM, 1.25, Mh)), this.key = "dustFlats", this.floraChances = {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L454` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L477) · [Before (L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L454)

```diff
-             }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = KZ.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new sZ.i([{
+             }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = Wh.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new Vh.l([{
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L460` → after: `L483-L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L483-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L483-L486) · [Before (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L460)

```diff
-             }], `${GZ}DustFlatsHeight`)
+             }], `${kh}DustFlatsHeight`)
+           }
+           heightNoises() {
+             return [this.height]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L475` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L501) · [Before (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L475)

```diff
-             super(ZZ, fZ, QZ, `${aZ}ScorchedMesa`, GZ, pZ), this.key = "scorchedMesa", this.floraChances = {
+             super(hh, bh, Bh, `${xh}ScorchedMesa`, kh, Oh), this.key = "scorchedMesa", this.floraChances = {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L479` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L505) · [Before (L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L479)

```diff
-             }, this.outcropChance = KZ.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids[" … [truncated]
+             }, this.outcropChance = Wh.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids[" … [truncated]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L485` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L511) · [Before (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L485)

```diff
-             }], `${aZ}ScorchedMesaHeight`);
+             }], `${xh}ScorchedMesaHeight`);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L517` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L546) · [Before (L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L517)

```diff
-             super(ZZ, fZ, QZ, `${aZ}ShatteredHighlands`, GZ, pZ), this.key = "shatteredHighlands", this.floraChances = {
+             super(hh, bh, Bh, `${xh}ShatteredHighlands`, kh, Oh), this.key = "shatteredHighlands", this.floraChances = {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L520` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L549) · [Before (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L520)

```diff
-             }, this.outcropChance = KZ.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids[ … [truncated]
+             }, this.outcropChance = Wh.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids[ … [truncated]
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L523` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L552) · [Before (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L523)

```diff
-             }], `${aZ}HighlandsRidge1`), this.ridge2 = new sZ.i([{
+             }], `${xh}HighlandsRidge1`), this.ridge2 = new Vh.l([{
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L526` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L555) · [Before (L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L526)

```diff
-             }], `${aZ}HighlandsRidge2`), this.bumps = new sZ.i([{
+             }], `${xh}HighlandsRidge2`), this.bumps = new Vh.l([{
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L529` → after: `L558-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L558-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L558-L561) · [Before (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L529)

```diff
-             }], `${aZ}HighlandsBumps`)
+             }], `${xh}HighlandsBumps`)
+           }
+           heightNoises() {
+             return [this.ridge1, this.ridge2, this.bumps]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L540` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L572) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L540)

```diff
-             return 0 !== sZ ? sZ : fZ > 50 ? this.ids.Stone : fZ > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
+             return 0 !== Vh ? Vh : bh > 50 ? this.ids.Stone : bh > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L551` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L583) · [Before (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L551)

```diff
-               return null === pZ || NZ(ZZ >> 2, fZ, QZ >> 2, sZ) >= .25 ? null : NZ(ZZ, fZ, QZ, sZ) < .65 ? pZ : null
+               return null === Oh || Zh(hh >> 2, bh, Bh >> 2, Vh) >= .25 ? null : Zh(hh, bh, Bh, Vh) < .65 ? Oh : null
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L558` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L590) · [Before (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L558)

```diff
-             super(ZZ, fZ, QZ, `${GZ}RuinFields`, pZ, yZ, af(aZ.j.HIGH, 2.25, ff)), this.key = "ruinFields", this.floraChances = {
+             super(hh, bh, Bh, `${kh}RuinFields`, Oh, vh, hb(xh.h.HIGH, 2.25, Eh)), this.key = "ruinFields", this.floraChances = {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L563` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L595) · [Before (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L563)

```diff
-             }, this.outcropChance = KZ.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new sZ.i([{
+             }, this.outcropChance = Wh.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new Vh.l([{
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L569` → after: `L601-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L601-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L601-L604) · [Before (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L569)

```diff
-             }], `${GZ}RuinFieldsHeight`)
+             }], `${kh}RuinFieldsHeight`)
+           }
+           heightNoises() {
+             return [this.height]
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L581` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L616) · [Before (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L581)

```diff
-             super(ZZ, fZ, QZ, `${aZ}SaltFlats`, GZ, pZ), this.key = "saltFlats", this.floraChances = {
+             super(hh, bh, Bh, `${xh}SaltFlats`, kh, Oh), this.key = "saltFlats", this.floraChances = {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L584` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L619) · [Before (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L584)

```diff
-             }, this.outcropChance = KZ.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new sZ.i([{
+             }, this.outcropChance = Wh.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new Vh.l([{
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L590` → after: `L625-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L625-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L625-L628) · [Before (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L590)

```diff
-             }], `${aZ}SaltFlatsHeight`)
+             }], `${xh}SaltFlatsHeight`)
+           }
+           heightNoises() {
+             return [this.height]
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L608` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L646) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L608)

```diff
-             super(ZZ, fZ, QZ, `${aZ}SurvivorGrove`, GZ, pZ), this.key = "survivorGrove", this.floraChances = {
+             super(hh, bh, Bh, `${xh}SurvivorGrove`, kh, Oh), this.key = "survivorGrove", this.floraChances = {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L612` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L650) · [Before (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L612)

```diff
-             }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = KZ.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new sZ.i([{
+             }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = Wh.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new Vh.l([{
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L618` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L656-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L656-L659) · [Before (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L618)

```diff
-             }], `${aZ}SurvivorGroveHeight`)
+             }], `${xh}SurvivorGroveHeight`)
+           }
+           heightNoises() {
+             return [this.height]
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L633` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L674) · [Before (L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L633)

```diff
-               IC: fZ,
+               KW: bh,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L659` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L700) · [Before (L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L659)

```diff
-       444: (ZZ, fZ, QZ) => {
+       384: (hh, bh, Bh) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L661` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L702) · [Before (L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L661)

```diff
-           c: () => aZ
+           b: () => xh
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L669-L670` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L710-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L710-L711) · [Before (L669-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L669-L670)

```diff
-               if (void 0 !== QZ[ZZ]) throw new Error(`Duplicate value found in bi-directional table: ${String(ZZ)}`);
-               QZ[ZZ] = "string" === fZ ? aZ : Number(aZ)
+               if (void 0 !== Bh[hh]) throw new Error(`Duplicate value found in bi-directional table: ${String(hh)}`);
+               Bh[hh] = "string" === bh ? xh : Number(xh)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L682` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L729) · [Before (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L682)

```diff
-       66906: (ZZ, fZ, QZ) => {
+       66935: (hh, bh, Bh) => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L684` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L731) · [Before (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L684)

```diff
-           e: () => sZ
+           d: () => Vh
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L686` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L733) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L686)

```diff
-         var aZ = QZ(66910);
+         var xh = Bh(66939);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L689` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L736) · [Before (L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L689)

```diff
-             let GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new aZ.b,
+             let kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new xh.c,
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L715` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L762) · [Before (L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L715)

```diff
-       66910: (ZZ, fZ, QZ) => {
+       66939: (hh, bh, Bh) => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L717` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L764) · [Before (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L717)

```diff
-           b: () => aZ
+           c: () => xh
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L875` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L922) · [Before (L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L875)

```diff
-             super(`${aZ.name} has been mutated during iteration`)
+             super(`${xh.name} has been mutated during iteration`)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L879` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L926) · [Before (L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L879)

```diff
-       66980: (ZZ, fZ, QZ) => {
+       66907: (hh, bh, Bh) => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L881` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L928) · [Before (L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L881)

```diff
-           d: () => aZ,
+           b: () => xh,
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L887` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L934) · [Before (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L887)

```diff
-             this.name = ZZ, this.max = fZ, this.jV = QZ, this.head = new yZ(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
+             this.name = hh, this.max = bh, this.mD = Bh, this.head = new vh(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L919` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L966) · [Before (L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L919)

```diff
-             ZZ - this.epochStartMs >= this.jV && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = ZZ)
+             hh - this.epochStartMs >= this.mD && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = hh)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L949` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L996) · [Before (L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L949)

```diff
-           return ZZ > -GZ && ZZ < GZ && fZ > -GZ && fZ < GZ ? ZZ * (2 * GZ) + fZ : `${ZZ}|${fZ}`
+           return hh > -kh && hh < kh && bh > -kh && bh < kh ? hh * (2 * kh) + bh : `${hh}|${bh}`
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L961` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1008) · [Before (L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L961)

```diff
-       66916: (ZZ, fZ, QZ) => {
+       66946: (hh, bh, Bh) => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L969` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1016) · [Before (L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L969)

```diff
-           b: () => aZ
+           c: () => xh
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L972` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1019) · [Before (L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L972)

```diff
-       66918: (ZZ, fZ, QZ) => {
+       66909: (hh, bh, Bh) => {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L977-L978` → after: `L1026-L1030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1026-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1026-L1030) · [Before (L977-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L977-L978)

```diff
-           k: () => TZ,
-           o: () => RZ,
+           i: () => Eh,
+           j: () => Ih,
+           l: () => qh,
+           n: () => Mh,
+           p: () => Ah,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L980` → after: `L1032-L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1032-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1032-L1034) · [Before (L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L980)

```diff
-           v: () => MZ,
+           t: () => Jh,
+           w: () => Fh,
+           y: () => Sh,
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L982-L983` → after: `L1036-L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1036-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1036-L1039) · [Before (L982-L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L982-L983)

```diff
-           B: () => wZ,
-           F: () => xZ,
+           A: () => eh,
+           C: () => Nh,
+           E: () => zh,
+           H: () => ah,
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L985-L988` → after: `L1041-L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1041-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1041-L1042) · [Before (L985-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L985-L988)

```diff
-           K: () => XZ,
-           O: () => HZ,
-           Q: () => dZ,
-           U: () => VZ,
+           N: () => Uh,
+           R: () => Gh,
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L992-L998` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1045) · [Before (L992-L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L992-L998)

```diff
-           _: () => EZ,
-           bb: () => mZ,
-           db: () => lZ,
-           eb: () => FZ,
-           fb: () => PZ,
-           gb: () => iZ,
-           kb: () => LZ
+           $: () => ph
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1000-L1006` → after: `L1047-L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1047-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1047-L1053) · [Before (L1000-L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1000-L1006)

```diff
-         var aZ = QZ(66880),
-           sZ = QZ(472),
-           GZ = QZ(66923),
-           pZ = QZ(66898),
-           yZ = QZ(66906),
-           rZ = QZ(66910),
-           NZ = QZ(66916);
+         var xh = Bh(66848),
+           Vh = Bh(419),
+           kh = Bh(66918),
+           Oh = Bh(66926),
+           vh = Bh(66935),
+           Zh = Bh(66939),
+           Rh = Bh(66946);
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1009` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1056) · [Before (L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1009)

```diff
-           const aZ = new rZ.b;
+           const xh = new Zh.c;
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1012` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1059) · [Before (L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1012)

```diff
-             if (!(0, sZ.I)(ZZ)) throw new Error(`Duplicate chunk at ${GZ.chunkX}, ${GZ.chunkY}, ${GZ.chunkZ}`);
+             if (!(0, Vh.K)(hh)) throw new Error(`Duplicate chunk at ${kh.chunkX}, ${kh.chunkY}, ${kh.chunkZ}`);
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1015` → after: `L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1062) · [Before (L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1015)

```diff
-           return new yZ.e(ZZ, {
+           return new vh.d(hh, {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1030` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1077) · [Before (L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1030)

```diff
-             rle: (0, NZ.b)("8BsAAtMBHgAB0wG/BwAB0wEeAAXTARsABdMBoAYAAeAPHwAB4A8fAAHgDx8AAeAPGwAB0wEDAAHgDxsABtMBGQAH0wEZAAbTAdsCAAPTAR0ABNMBGwAF0wGcBAAH0wEYAArTARcAAdMBAwAE0wH4AQAB4A8fAAHgDx8AAeAPAtMBHAAF0wEaAAjTARkAB9MBHQAC0wE6AAEYoQMABNMBAgAB0wEYAAnTARYACtMBFwAC0wEEAALTAbYBAAHg … [truncated]
+             rle: (0, Rh.c)("8BsAAtMBHgAB0wG/BwAB0wEeAAXTARsABdMBoAYAAeAPHwAB4A8fAAHgDx8AAeAPGwAB0wEDAAHgDxsABtMBGQAH0wEZAAbTAdsCAAPTAR0ABNMBGwAF0wGcBAAH0wEYAArTARcAAdMBAwAE0wH4AQAB4A8fAAHgDx8AAeAPAtMBHAAF0wEaAAjTARkAB9MBHQAC0wE6AAEYoQMABNMBAgAB0wEYAAnTARYACtMBFwAC0wEEAALTAbYBAAHg … [truncated]
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1035` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1082) · [Before (L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1035)

```diff
-             rle: (0, NZ.b)("gIACAA==")
+             rle: (0, Rh.c)("gIACAA==")
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1045` → after: `L1092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1092) · [Before (L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1045)

```diff
-             rle: (0, NZ.b)("lAQAAdMBHAAB0wEBAAPTARoABtMB2QIAA9MBHQAG0wGTAwAB0wEeAALTAR4AAtMBKAAB4A8bAAHTAQMAAeAPBQAB0wEVAAXTAQQAAtMBFQAC0wEBAAbTARoABtMB2QIABNMBGwAI0wEaAALTAQIAAdMB0QIAAtMBHQAG0wEaAAbTARsABNMBYwAE0wEFAALTARUACtMBFgAK0wEWAAnTAbcCAArTARYACtMBFwAH0wHQAgAB0wEDAAHTARoA … [truncated]
+             rle: (0, Rh.c)("lAQAAdMBHAAB0wEBAAPTARoABtMB2QIAA9MBHQAG0wGTAwAB0wEeAALTAR4AAtMBKAAB4A8bAAHTAQMAAeAPBQAB0wEVAAXTAQQAAtMBFQAC0wEBAAbTARoABtMB2QIABNMBGwAI0wEaAALTAQIAAdMB0QIAAtMBHQAG0wEaAAbTARsABNMBYwAE0wEFAALTARUACtMBFgAK0wEWAAnTAbcCAArTARYACtMBFwAH0wHQAgAB0wEDAAHTARoA … [truncated]
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1050` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1097) · [Before (L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1050)

```diff
-             rle: (0, NZ.b)("gIACAA==")
+             rle: (0, Rh.c)("gIACAA==")
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1060` → after: `L1107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1107) · [Before (L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1060)

```diff
-             rle: (0, NZ.b)("7wMAAdIBGAAB0gEBAAHSAQQAAtIBFQAB0gECAAHSAQMAAdIBAQAB0gEBAAHSARoAAdIBuwYAAdIBHgAC0gEdAAHSAQEAAtIBHQAC0gEFAAHSAQEAAtIBGwAB0gEBAATSARQAAdIBHgAB0gECAAHSAQIAAeMPAwAC0gEVAAHSAQYAAtIBHAAB0gEBAAHSAQIAAdIB1wUAAtIBGwAC0gEhAALSAR0AAtIBBAAC0gEB4w8EAAHSAQ8ABdIBAwAB … [truncated]
+             rle: (0, Rh.c)("7wMAAdIBGAAB0gEBAAHSAQQAAtIBFQAB0gECAAHSAQMAAdIBAQAB0gEBAAHSARoAAdIBuwYAAdIBHgAC0gEdAAHSAQEAAtIBHQAC0gEFAAHSAQEAAtIBGwAB0gEBAATSARQAAdIBHgAB0gECAAHSAQIAAeMPAwAC0gEVAAHSAQYAAtIBHAAB0gEBAAHSAQIAAdIB1wUAAtIBGwAC0gEhAALSAR0AAtIBBAAC0gEB4w8EAAHSAQ8ABdIBAwAB … [truncated]
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1070` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1117) · [Before (L1070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1070)

```diff
-             rle: (0, NZ.b)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0A … [truncated]
+             rle: (0, Rh.c)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0A … [truncated]
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1075` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1122) · [Before (L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1075)

```diff
-             rle: (0, NZ.b)("gIACAA==")
+             rle: (0, Rh.c)("gIACAA==")
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1085` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1132) · [Before (L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1085)

```diff
-             rle: (0, NZ.b)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
+             rle: (0, Rh.c)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1095` → after: `L1142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1142) · [Before (L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1095)

```diff
-             rle: (0, NZ.b)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcA … [truncated]
+             rle: (0, Rh.c)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcA … [truncated]
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1105` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1152) · [Before (L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1105)

```diff
-             rle: (0, NZ.b)("jAIABNABHQAC0AEB5A8B0AHbBwAB5A8F0AEBqA0ZAAHQAQHkDwPQAQHkDwHQARsAAtABnwcAAtABGgABqA0I0AEXAAXQAQEAA9ABEgAC0AEFAALQAQYAAdABAeQPAdABtQEAA9ABHgAB0AG9BQAC0AEB5A8E0AEXAATQAQLkDwHQAQHkDwPQARIAAtABAeQPBNABAwAF0AEPAAXQAQoAAeQPAtABAeQPAdABDQAC0AEOAALQAZQBAAHQAQHk … [truncated]
+             rle: (0, Rh.c)("jAIABNABHQAC0AEB5A8B0AHbBwAB5A8F0AEBqA0ZAAHQAQHkDwPQAQHkDwHQARsAAtABnwcAAtABGgABqA0I0AEXAAXQAQEAA9ABEgAC0AEFAALQAQYAAdABAeQPAdABtQEAA9ABHgAB0AG9BQAC0AEB5A8E0AEXAATQAQLkDwHQAQHkDwPQARIAAtABAeQPBNABAwAF0AEPAAXQAQoAAeQPAtABAeQPAdABDQAC0AEOAALQAZQBAAHQAQHk … [truncated]
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1110` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1157) · [Before (L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1110)

```diff
-             rle: (0, NZ.b)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4A … [truncated]
+             rle: (0, Rh.c)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4A … [truncated]
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1120` → after: `L1167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1167) · [Before (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1120)

```diff
-             rle: (0, NZ.b)("qwIAAdABAagNAtABHAAE0AG7BwAD0AEB5A8B0AEB5A8aAAHkDwbQARkABdABuwcABtABFgAL0AEUAAHQAQHkDwPQAQkAAdABsgcABtABAeQPBNABFAAM0AEB5A8C0AEPAAPQAQHkDwLQAQQAAtABAgAF0AEOAAHQAQIAAdABCwAC0AGVAQAC0AEB5A8eAAHQAbwFAAHQAQGoDQTQAQGoDRYAAagNC9ABEwAQ0AEOAAHQAQEKBtABAgAB5A8B … [truncated]
+             rle: (0, Rh.c)("qwIAAdABAagNAtABHAAE0AG7BwAD0AEB5A8B0AEB5A8aAAHkDwbQARkABdABuwcABtABFgAL0AEUAAHQAQHkDwPQAQkAAdABsgcABtABAeQPBNABFAAM0AEB5A8C0AEPAAPQAQHkDwLQAQQAAtABAgAF0AEOAAHQAQIAAdABCwAC0AGVAQAC0AEB5A8eAAHQAbwFAAHQAQGoDQTQAQGoDRYAAagNC9ABEwAQ0AEOAAHQAQEKBtABAgAB5A8B … [truncated]
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1125` → after: `L1172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1172) · [Before (L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1125)

```diff
-             rle: (0, NZ.b)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoA … [truncated]
+             rle: (0, Rh.c)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoA … [truncated]
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1135` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1182) · [Before (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1135)

```diff
-             rle: (0, NZ.b)("1AQAAv8MHwAB/wz3AQAC/wwdAAH/DALgDAMAAf8MGQAB/wwCAAH/DAIAAf8MHwAB/wwfAAH/DOMDAAH/DB8AAf8MHwAB/wweAAL/DB4AAeAMAf8MHAAD/wwB3QwcAAH/DALdDHYAAf8MHwAB/wwfAAH/DB8AAuAMHwAB4AweAAH/DAHgDAkAAf8MFQAB/wwJAAL/DBoAAf8MAwAB/wz6AwAB/wwfAAH/DB8AAv8MAQAB4AwCAAH/DBkAAv8M … [truncated]
+             rle: (0, Rh.c)("1AQAAv8MHwAB/wz3AQAC/wwdAAH/DALgDAMAAf8MGQAB/wwCAAH/DAIAAf8MHwAB/wwfAAH/DOMDAAH/DB8AAf8MHwAB/wweAAL/DB4AAeAMAf8MHAAD/wwB3QwcAAH/DALdDHYAAf8MHwAB/wwfAAH/DB8AAuAMHwAB4AweAAH/DAHgDAkAAf8MFQAB/wwJAAL/DBoAAf8MAwAB/wz6AwAB/wwfAAH/DB8AAv8MAQAB4AwCAAH/DBkAAv8M … [truncated]
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1140` → after: `L1187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1187) · [Before (L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1140)

```diff
-             rle: (0, NZ.b)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHg … [truncated]
+             rle: (0, Rh.c)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHg … [truncated]
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1145` → after: `L1192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1192) · [Before (L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1145)

```diff
-             rle: (0, NZ.b)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8M … [truncated]
+             rle: (0, Rh.c)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8M … [truncated]
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1150` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1197) · [Before (L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1150)

```diff
-             rle: (0, NZ.b)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8M … [truncated]
+             rle: (0, Rh.c)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8M … [truncated]
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1155` → after: `L1202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1202) · [Before (L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1155)

```diff
-             rle: (0, NZ.b)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/ … [truncated]
+             rle: (0, Rh.c)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/ … [truncated]
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1160` → after: `L1207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1207) · [Before (L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1160)

```diff
-             rle: (0, NZ.b)("gIACAA==")
+             rle: (0, Rh.c)("gIACAA==")
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1165` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1212) · [Before (L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1165)

```diff
-             rle: (0, NZ.b)("gIACAA==")
+             rle: (0, Rh.c)("gIACAA==")
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1170` → after: `L1217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1217) · [Before (L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1170)

```diff
-             rle: (0, NZ.b)("gIACAA==")
+             rle: (0, Rh.c)("gIACAA==")
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1180` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1227) · [Before (L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1180)

```diff
-             rle: (0, NZ.b)("rgUAAv8MHgAD/wwdAAL/DAHgDJkBAAH/DB8AAf8MHAAC/wwBAAH/DBwAAuAMBP8MwQQAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DAHgDAH/DB0AAuAMAf8MHQAB4AwC/wwdAAH/DKABAAH/DBcAAf8MAeAMAf8MAgAB4AwCAAH/DMoFAAH/DBIAA/8MCgAB/wwTAAHgDAH/DAoAAf8MEgAB/wwB4AwB/wwKAAH/DBIAAf8MDAAB/wwN … [truncated]
+             rle: (0, Rh.c)("rgUAAv8MHgAD/wwdAAL/DAHgDJkBAAH/DB8AAf8MHAAC/wwBAAH/DBwAAuAMBP8MwQQAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DAHgDAH/DB0AAuAMAf8MHQAB4AwC/wwdAAH/DKABAAH/DBcAAf8MAeAMAf8MAgAB4AwCAAH/DMoFAAH/DBIAA/8MCgAB/wwTAAHgDAH/DAoAAf8MEgAB/wwB4AwB/wwKAAH/DBIAAf8MDAAB/wwN … [truncated]
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1185` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1232) · [Before (L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1185)

```diff
-             rle: (0, NZ.b)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/ … [truncated]
+             rle: (0, Rh.c)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/ … [truncated]
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1190` → after: `L1237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1237) · [Before (L1190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1190)

```diff
-             rle: (0, NZ.b)("BwAE/wwC4AwBAAH/DBsAAf8MAQAC/wwdAAL/DB8AAf8MAeAMAQAB/wwcAAHdDAH/DAHdDPkGAAP/DAPgDAL/DBoAA+AMAQAC/wwbAAP/DAHgDAH/DBsAAf8MAQAC/wwdAAHdDPsGAAH/DAEAAf8MBOAMHAAB/wwC4AwB/wwcAAHgDAP/DBwABP8MHAAB3QwBAAH/DAHdDPkGAAL/DAEAAf8MA+AMGwAB/wwBAAH/DAHgDB0AAuAMAv8MHAAB … [truncated]
+             rle: (0, Rh.c)("BwAE/wwC4AwBAAH/DBsAAf8MAQAC/wwdAAL/DB8AAf8MAeAMAQAB/wwcAAHdDAH/DAHdDPkGAAP/DAPgDAL/DBoAA+AMAQAC/wwbAAP/DAHgDAH/DBsAAf8MAQAC/wwdAAHdDPsGAAH/DAEAAf8MBOAMHAAB/wwC4AwB/wwcAAHgDAP/DBwABP8MHAAB3QwBAAH/DAHdDPkGAAL/DAEAAf8MA+AMGwAB/wwBAAH/DAHgDB0AAuAMAv8MHAAB … [truncated]
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1195` → after: `L1242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1242) · [Before (L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1195)

```diff
-             rle: (0, NZ.b)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
+             rle: (0, Rh.c)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
```
