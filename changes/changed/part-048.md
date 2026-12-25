# Changed — Bundle Modifications Report (Part 048 / 139)

- **Updated at**: `2026-12-26T06:01 JST`
- **Part**: `48 / 139` (**430** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 047](part-047.md) · [Part 049 →](part-049.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (4rici8.5a649d89 → bh5xp.f7492d1c · continued)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (701 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 64. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L742-L746` → after: `L742-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L742-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L742-L746) · [Before (L742-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L742-L746)

```diff
-         Ri = (0, ri.c)(ui),
-         Wi = (0, ri.c)(ei);
-       if (qi.g in ei && qi.i in ei) {
-         const ii = null !== Ri && void 0 !== Ri ? Ri : qi.i,
-           Ui = ii === qi.g ? qi.i : qi.g;
+         St = (0, Pt.b)(rt),
+         Nt = (0, Pt.b)(kt);
+       if (Ot.f in kt && Ot.h in kt) {
+         const tt = null !== St && void 0 !== St ? St : Ot.h,
+           Bt = tt === Ot.f ? Ot.h : Ot.f;
```

#### 65. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L748` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L748) · [Before (L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L748)

```diff
-         if (!(ii in ei)) ei[ii] = null !== (mi = ui[ii]) && void 0 !== mi ? mi : "";
+         if (!(tt in kt)) kt[tt] = null !== (gt = rt[tt]) && void 0 !== gt ? gt : "";
```

#### 66. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L752` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L752) · [Before (L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L752)

```diff
-       return Ri && !(Ri in ei) ? (Wi || (ei[Ri] = null !== (li = ui[Ri]) && void 0 !== li ? li : ""), ei) : (Wi || Ri || (ei[qi.g] = null !== (Ui = ei[qi.g]) && void 0 !== Ui ? Ui : "", delete ei[qi.i]), ei)
+       return St && !(St in kt) ? (Nt || (kt[St] = null !== (Lt = rt[St]) && void 0 !== Lt ? Lt : ""), kt) : (Nt || St || (kt[Ot.f] = null !== (Bt = kt[Ot.f]) && void 0 !== Bt ? Bt : "", delete kt[Ot.h]), kt)
```

#### 67. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L756-L757` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L756-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L756-L757) · [Before (L756-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L756-L757)

```diff
-       const Ui = (0, ri.c)(ui),
-         ei = qi.g in ui && qi.i in ui;
+       const Bt = (0, Pt.b)(rt),
+         kt = Ot.f in rt && Ot.h in rt;
```

#### 68. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L762` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L762) · [Before (L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L762)

```diff
-         Wi = (0, ji.o)(ei, (0, ri.p)(Ri, ui)),
+         Nt = (0, bt.j)(kt, (0, Pt.p)(St, rt)),
```

#### 69. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L764` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L764) · [Before (L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L764)

```diff
-         Gi = (0, gi.t)(mi.docKey);
+         Yt = (0, jt.z)(gt.docKey);
```

#### 70. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L768` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L768) · [Before (L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L768)

```diff
-         if (Ui && (0, gi.t)(Ui.docKey) === Gi && ii.getActivePath() === ui) {
+         if (Bt && (0, jt.z)(Bt.docKey) === Yt && tt.getActivePath() === rt) {
```

#### 71. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L775` → after: `L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L775) · [Before (L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L775)

```diff
-       } = await Ui.e(360).then((() => Ui(54751))), vi = ii.getCollabSnapshot(), Di = vi && (0, gi.t)(vi.docKey) === Gi ? vi : mi;
+       } = await Bt.e(360).then((() => Bt(54598))), dt = tt.getCollabSnapshot(), Ut = dt && (0, jt.z)(dt.docKey) === Yt ? dt : gt;
```

#### 72. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L786-L792` → after: `L786-L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L786-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L786-L792) · [Before (L786-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L786-L792)

```diff
-           mi = (0, gi.t)(ui.docKey);
-         Wi.length <= gi.f ? li.gameBridge.send("sendCodeCollab", {
-           kU: gi.c.Push,
-           jU: mi,
-           nU: ui.version,
-           EU: Wi
-         }) : await (0, Pi.postJsonWithMetricsCookiesAndJsonResponse)(`${ui.httpConfig.gsUrl}/code/collab-push`, Si.i["collab-push"].toBuffer({
+           gt = (0, jt.z)(rt.docKey);
+         Nt.length <= jt.h ? Lt.gameBridge.send("sendCodeCollab", {
+           VB: jt.c.Push,
+           TB: gt,
+           uB: rt.version,
+           qB: Nt
+         }) : await (0, nt.postJsonWithMetricsCookiesAndJsonResponse)(`${rt.httpConfig.gsUrl}/code/collab-push`, xt.i["collab-push"].toBuffer({
```

#### 73. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L824` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L824) · [Before (L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L824)

```diff
-             return (0, ji.o)(ei, (0, ri.p)(Ui, ui)) === ei
+             return (0, bt.j)(kt, (0, Pt.p)(Bt, rt)) === kt
```

#### 74. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L857-L858` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L857-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L857-L858) · [Before (L857-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L857-L858)

```diff
-           ui = await (0, iu.t)(ii);
-         return !!ui && (!!await (0, iu.i)(ui, "readwrite") && (this.handle = ui, this.linked = !0, await (0, iu.C)(ii, ui), await this.scaffoldLocalTypes(ui), !0))
+           rt = await (0, Et.r)(tt);
+         return !!rt && (!!await (0, Et.h)(rt, "readwrite") && (this.handle = rt, this.linked = !0, await (0, Et.C)(tt, rt), await this.scaffoldLocalTypes(rt), !0))
```

#### 75. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L867) · [Before (L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L867)

```diff
-                 return `${ii.name}:${Object.keys(null!==(ui=null===ii||void 0===ii?void 0:ii.files)&&void 0!==ui?ui:{}).sort().join(",")}`
+                 return `${tt.name}:${Object.keys(null!==(rt=null===tt||void 0===tt?void 0:tt.files)&&void 0!==rt?rt:{}).sort().join(",")}`
```

#### 76. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L872` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L872) · [Before (L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L872)

```diff
-             } = await Promise.all([Ui.e(119), Ui.e(361), Ui.e(368)]).then((() => Ui(55142)));
+             } = await Promise.all([Bt.e(119), Bt.e(361), Bt.e(368)]).then((() => Bt(55001)));
```

#### 77. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L904` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L904) · [Before (L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L904)

```diff
-             for (const [Ui, ei] of ui) this.lastSynced[Ui] !== ei && (await (0, iu.J)(ii, Ui, ei), this.lastSynced = {
+             for (const [Bt, kt] of rt) this.lastSynced[Bt] !== kt && (await (0, Et.L)(tt, Bt, kt), this.lastSynced = {
```

#### 78. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L922` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L922) · [Before (L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L922)

```diff
-             await this.onDiskFilesChanged(await (0, iu.v)(this.handle))
+             await this.onDiskFilesChanged(await (0, Et.y)(this.handle))
```

#### 79. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L934` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L934) · [Before (L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L934)

```diff
-             if (!await (0, iu.i)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
+             if (!await (0, Et.h)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
```

#### 80. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L937-L940` → after: `L937-L940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L937-L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L937-L940) · [Before (L937-L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L937-L940)

```diff
-               Ui = await (0, iu.v)(this.handle);
-             for (const ii of Object.keys(ui).filter(Fi.c)) {
-               if (Ui[ii] === iu.o) return void this.bridge.setMessage(`Move ${ii} outside the linked folder before syncing its placeholder.`, "warning");
-               Ui[ii] = Fi.o
+               Bt = await (0, Et.y)(this.handle);
+             for (const tt of Object.keys(rt).filter(At.e)) {
+               if (Bt[tt] === Et.m) return void this.bridge.setMessage(`Move ${tt} outside the linked folder before syncing its placeholder.`, "warning");
+               Bt[tt] = At.k
```

#### 81. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L943` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L943) · [Before (L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L943)

```diff
-               for (const ii of Object.keys(ui).filter(Fi.c)) await (0, iu.J)(this.handle, ii, Fi.o);
+               for (const tt of Object.keys(rt).filter(At.e)) await (0, Et.L)(this.handle, tt, At.k);
```

#### 82. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L949` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L949) · [Before (L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L949)

```diff
-               return null !== (0, ri.c)(ii)
+               return null !== (0, Pt.b)(tt)
```

#### 83. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L958` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L958) · [Before (L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L958)

```diff
-                 for (const ii of Object.keys(ui).filter(Fi.c)) await (0, iu.J)(this.handle, ii, Fi.o);
+                 for (const tt of Object.keys(rt).filter(At.e)) await (0, Et.L)(this.handle, tt, At.k);
```

#### 84. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L960` → after: `L960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L960) · [Before (L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L960)

```diff
-                   ...await (0, iu.v)(this.handle)
+                   ...await (0, Et.y)(this.handle)
```

#### 85. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L980` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L980) · [Before (L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L980)

```diff
-               Button: Qi.e,
+               Button: Wt.g,
```

#### 86. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L985` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L985) · [Before (L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L985)

```diff
-               Button: Qi.e,
+               Button: Wt.g,
```

#### 87. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L990` → after: `L990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L990) · [Before (L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L990)

```diff
-               Button: Qi.e,
+               Button: Wt.g,
```

#### 88. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L996` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L996) · [Before (L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L996)

```diff
-               children: [(0, Ni.jsx)(Uu.c, {
+               children: [(0, Ct.jsx)(rr.e, {
```

#### 89. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1019` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1019) · [Before (L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1019)

```diff
-                       children: this.bridge.t(`codeEditor:${Wi}`)
+                       children: this.bridge.t(`codeEditor:${Nt}`)
```

#### 90. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1022` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1022) · [Before (L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1022)

```diff
-                       children: this.bridge.t(`codeEditor:${mi}`)
+                       children: this.bridge.t(`codeEditor:${gt}`)
```

#### 91. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1033) · [Before (L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1033)

```diff
-               middleScreenPopupContainerClassName: Ai.e
+               middleScreenPopupContainerClassName: lt.b
```

#### 92. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1041` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1041) · [Before (L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1041)

```diff
-         this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, iu.D)(this.handle, (ii => {
+         this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, Et.G)(this.handle, (tt => {
```

#### 93. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1060-L1061` → after: `L1060-L1061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1060-L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1060-L1061) · [Before (L1060-L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1060-L1061)

```diff
-           if ((0, Fi.c)(Wi) && Ui[Wi] === iu.o) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
-         const ei = Object.keys(Ui).filter((ii => (0, Fi.c)(ii) && !(ii in ui)));
+           if ((0, At.e)(Nt) && Bt[Nt] === Et.m) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
+         const kt = Object.keys(Bt).filter((tt => (0, At.e)(tt) && !(tt in rt)));
```

#### 94. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1063` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1063) · [Before (L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1063)

```diff
-         for (const Wi of Object.keys(ui).filter(Fi.c))(Wi in Ui || ei.length > 0 || !(Wi in this.lastSynced)) && (Ui[Wi] = Fi.o);
+         for (const Nt of Object.keys(rt).filter(At.e))(Nt in Bt || kt.length > 0 || !(Nt in this.lastSynced)) && (Bt[Nt] = At.k);
```

#### 95. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1067` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1067) · [Before (L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1067)

```diff
-             await this.persistEntryRepair(ii, Ui), Ui = Wu(await (0, iu.v)(this.handle), this.lastSynced)
+             await this.persistEntryRepair(tt, Bt), Bt = Sr(await (0, Et.y)(this.handle), this.lastSynced)
```

#### 96. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1077` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1077) · [Before (L1077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1077)

```diff
-               for (const Ui of [...ii.creates, ...ii.updates, ...ii.deletes])(0, Fi.c)(Ui) || (Ui in ui ? this.lastLobbySeen[Ui] = ui[Ui] : delete this.lastLobbySeen[Ui]);
+               for (const Bt of [...tt.creates, ...tt.updates, ...tt.deletes])(0, At.e)(Bt) || (Bt in rt ? this.lastLobbySeen[Bt] = rt[Bt] : delete this.lastLobbySeen[Bt]);
```

#### 97. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1090-L1091` → after: `L1090-L1091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1090-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1090-L1091) · [Before (L1090-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1090-L1091)

```diff
-           for (const Ui of Object.keys(ii)) Ui in ui || await (0, iu.y)(this.handle, Ui);
-           for (const [Ui, ei] of Object.entries(ui)) ii[Ui] !== ei && await (0, iu.J)(this.handle, Ui, ei)
+           for (const Bt of Object.keys(tt)) Bt in rt || await (0, Et.z)(this.handle, Bt);
+           for (const [Bt, kt] of Object.entries(rt)) tt[Bt] !== kt && await (0, Et.L)(this.handle, Bt, kt)
```

#### 98. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1106` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1106) · [Before (L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1106)

```diff
-               if (ui in ii) await (0, iu.J)(this.handle, ui, ii[ui]), this.lastSynced = {
+               if (rt in tt) await (0, Et.L)(this.handle, rt, tt[rt]), this.lastSynced = {
```

#### 99. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1114) · [Before (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1114)

```diff
-                 await (0, iu.y)(this.handle, ui);
+                 await (0, Et.z)(this.handle, rt);
```

#### 100. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1134-L1135` → after: `L1134-L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1134-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1134-L1135) · [Before (L1134-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1134-L1135)

```diff
-           const Ui = (0, ri.c)(ii),
-             ei = (0, ri.c)(ui);
+           const Bt = (0, Pt.b)(tt),
+             kt = (0, Pt.b)(rt);
```

#### 101. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1150` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1150) · [Before (L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1150)

```diff
-         for (const Ii of Ri.creates)(0, Fi.c)(Ii) || (this.bridge.createFile(Ii, {
+         for (const Dt of St.creates)(0, At.e)(Dt) || (this.bridge.createFile(Dt, {
```

#### 102. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1153-L1155` → after: `L1153-L1155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1153-L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1153-L1155) · [Before (L1153-L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1153-L1155)

```diff
-         for (const Ii of Wi)(0, Fi.c)(Ii) || (this.bridge.deleteFile(Ii), await this.bridge.waitForLobbyPath(Ii, !1));
-         if (!(0, ri.c)(this.bridge.getLobbyFiles()) && !(0, ri.c)(ii)) {
-           if (this.bridge.createFile(qi.g, {
+         for (const Dt of Nt)(0, At.e)(Dt) || (this.bridge.deleteFile(Dt), await this.bridge.waitForLobbyPath(Dt, !1));
+         if (!(0, Pt.b)(this.bridge.getLobbyFiles()) && !(0, Pt.b)(tt)) {
+           if (this.bridge.createFile(Ot.f, {
```

#### 103. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1157-L1158` → after: `L1157-L1158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1157-L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1157-L1158) · [Before (L1157-L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1157-L1158)

```diff
-             }), await this.bridge.waitForLobbyPath(qi.g, !0), !this.handle) return;
-           await (0, iu.J)(this.handle, qi.g, ""), ii = {
+             }), await this.bridge.waitForLobbyPath(Ot.f, !0), !this.handle) return;
+           await (0, Et.L)(this.handle, Ot.f, ""), tt = {
```

#### 104. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1160` → after: `L1160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1160) · [Before (L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1160)

```diff
-             [qi.g]: ""
+             [Ot.f]: ""
```

#### 105. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1164` → after: `L1164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1164) · [Before (L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1164)

```diff
-         for (const Ii of Object.keys(ii))(0, Fi.c)(Ii) || mi[Ii] !== ii[Ii] && await lu(this.bridge, Ii, ii[Ii]);
+         for (const Dt of Object.keys(tt))(0, At.e)(Dt) || gt[Dt] !== tt[Dt] && await gr(this.bridge, Dt, tt[Dt]);
```

#### 106. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1166` → after: `L1166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1166) · [Before (L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1166)

```diff
-           Gi = Ui in li ? Ui : null !== (ui = (0, ri.c)(li)) && void 0 !== ui ? ui : qi.g;
+           Yt = Bt in Lt ? Bt : null !== (rt = (0, Pt.b)(Lt)) && void 0 !== rt ? rt : Ot.f;
```

#### 107. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1174` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1174) · [Before (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1174)

```diff
-         for (const mi of Ri.creates)(0, Fi.c)(mi) || (mi in this.bridge.getLobbyFiles() || (this.bridge.createFile(mi, {
+         for (const gt of St.creates)(0, At.e)(gt) || (gt in this.bridge.getLobbyFiles() || (this.bridge.createFile(gt, {
```

#### 108. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1177-L1178` → after: `L1177-L1178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1177-L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1177-L1178) · [Before (L1177-L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1177-L1178)

```diff
-         for (const mi of Wi)(0, Fi.c)(mi) ? await this.bridge.deleteSchematic(mi) : (this.bridge.deleteFile(mi), await this.bridge.waitForLobbyPath(mi, !1));
-         for (const mi of Ri.updates)(0, Fi.c)(mi) || await lu(this.bridge, mi, ii[mi]);
+         for (const gt of Nt)(0, At.e)(gt) ? await this.bridge.deleteSchematic(gt) : (this.bridge.deleteFile(gt), await this.bridge.waitForLobbyPath(gt, !1));
+         for (const gt of St.updates)(0, At.e)(gt) || await gr(this.bridge, gt, tt[gt]);
```

#### 109. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1182` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1182) · [Before (L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1182)

```diff
-     var Iu = Ui(1478);
+     var Yr = Bt(1465);
```

#### 110. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1202` → after: `L1202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1202) · [Before (L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1202)

```diff
-       return await (0, Pi.postBinaryWithMetricsCookiesAndCustomResponse)(`${ui}/code/schematics`, Si.Db.schematics.toBuffer({
+       return await (0, nt.postBinaryWithMetricsCookiesAndCustomResponse)(`${rt}/code/schematics`, xt.xb.schematics.toBuffer({
```

#### 111. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1210-L1212` → after: `L1210-L1212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1210-L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1210-L1212) · [Before (L1210-L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1210-L1212)

```diff
-     var Pu = Ui(433),
-       Du = Ui(2304),
-       Zu = Ui(38896);
+     var xr = Bt(459),
+       nr = Bt(2241),
+       Ur = Bt(38957);
```

#### 112. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1226` → after: `L1226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1226) · [Before (L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1226)

```diff
-           ii || Wi(`data:image/webp;base64,${ui.previewBase64}`)
+           tt || Nt(`data:image/webp;base64,${rt.previewBase64}`)
```

#### 113. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1236-L1237` → after: `L1236-L1237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1236-L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1236-L1237) · [Before (L1236-L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1236-L1237)

```diff
-           alt: `Preview of ${ui}`
-         }), !Ri && !mi && (0, Ni.jsx)(di.e, {
+           alt: `Preview of ${rt}`
+         }), !St && !gt && (0, Ct.jsx)(Zt.c, {
```

#### 114. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1244` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1244) · [Before (L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1244)

```diff
-           }), (0, Ni.jsx)(Qi.e, {
+           }), (0, Ct.jsx)(Wt.g, {
```

#### 115. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1253` → after: `L1253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1253) · [Before (L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1253)

```diff
-     var Qu = Ui(6413);
+     var ir = Bt(6236);
```

#### 116. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1283` → after: `L1283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1283) · [Before (L1283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1283)

```diff
-         ki = Object.keys(null !== (ui = null === li || void 0 === li ? void 0 : li.assets) && void 0 !== ui ? ui : {}).length,
+         ct = Object.keys(null !== (rt = null === Lt || void 0 === Lt ? void 0 : Lt.assets) && void 0 !== rt ? rt : {}).length,
```

#### 117. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1285` → after: `L1285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1285) · [Before (L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1285)

```diff
-         ni = ji ? (0, Fi.c)(ji) ? null !== li && void 0 !== li && li.assets[ji] && (mi || ji !== Ui) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
+         mt = bt ? (0, At.e)(bt) ? null !== Lt && void 0 !== Lt && Lt.assets[bt] && (gt || bt !== Bt) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
```

#### 118. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1299` → after: `L1299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1299) · [Before (L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1299)

```diff
-             if (console.error("Schematic asset operation failed", Ui), gi.current) ti(Ui instanceof Pu.d ? null !== (ui = Ui.errorMessageForUser) && void 0 !== ui ? ui : Ui.message : String(Ui));
+             if (console.error("Schematic asset operation failed", Bt), jt.current) wt(Bt instanceof xr.c ? null !== (rt = Bt.errorMessageForUser) && void 0 !== rt ? rt : Bt.message : String(Bt));
```

#### 119. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1315` → after: `L1315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1315) · [Before (L1315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1315)

```diff
-         children: [(0, Ni.jsx)(Uu.c, {
+         children: [(0, Ct.jsx)(rr.e, {
```

#### 120. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1333` → after: `L1333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1333) · [Before (L1333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1333)

```diff
-               children: (0, Ni.jsx)(Du.c, {
+               children: (0, Ct.jsx)(nr.e, {
```

#### 121. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1361` → after: `L1361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1361) · [Before (L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1361)

```diff
-                   schematics: null !== zi && void 0 !== zi ? zi : [],
+                   schematics: null !== ft && void 0 !== ft ? ft : [],
```

#### 122. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1373` → after: `L1373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1373) · [Before (L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1373)

```diff
-                 children: (0, Ni.jsx)(Qi.e, {
+                 children: (0, Ct.jsx)(Wt.g, {
```

#### 123. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1384` → after: `L1384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1384) · [Before (L1384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1384)

```diff
-               children: [(0, Ni.jsx)(Qi.e, {
+               children: [(0, Ct.jsx)(Wt.g, {
```

#### 124. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1391` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1391) · [Before (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1391)

```diff
-               }), (0, Ni.jsx)(Qi.e, {
+               }), (0, Ct.jsx)(Wt.g, {
```

#### 125. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1397` → after: `L1397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1397) · [Before (L1397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1397)

```diff
-                       const ii = await (0, Pi.postJsonWithMetricsCookiesAndJsonResponse)(`${Iu.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
+                       const tt = await (0, nt.postJsonWithMetricsCookiesAndJsonResponse)(`${Yr.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
```

#### 126. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1418` → after: `L1418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1418) · [Before (L1418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1418)

```diff
-                 if (Ui.size > Fi.g) return void ti("The schematic file is too large.");
+                 if (Bt.size > At.h) return void wt("The schematic file is too large.");
```

#### 127. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1443` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1443) · [Before (L1443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1443)

```diff
-                 children: [(0, Ni.jsx)(Qi.e, {
+                 children: [(0, Ct.jsx)(Wt.g, {
```

#### 128. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1454` → after: `L1454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1454) · [Before (L1454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1454)

```diff
-                 }), (0, Ni.jsx)(Qi.e, {
+                 }), (0, Ct.jsx)(Wt.g, {
```

#### 129. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1463` → after: `L1463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1463) · [Before (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1463)

```diff
-                 children: [(0, Ni.jsx)(Qi.e, {
+                 children: [(0, Ct.jsx)(Wt.g, {
```

#### 130. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1470` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1470) · [Before (L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1470)

```diff
-                 }), (0, Ni.jsx)(Qi.N, {
+                 }), (0, Ct.jsx)(Wt.R, {
```

#### 131. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1495` → after: `L1495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1495) · [Before (L1495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1495)

```diff
-         return (0, ri.n)(null === ui || void 0 === ui ? void 0 : ui.worldCodeEngine) && "boolean" === typeof ui.engineLocked && function(ii) {
+         return (0, Pt.m)(null === rt || void 0 === rt ? void 0 : rt.worldCodeEngine) && "boolean" === typeof rt.engineLocked && function(tt) {
```

#### 132. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1499` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1499) · [Before (L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1499)

```diff
-         }(ui.fallback) ? ui : (console.error("[CodeCollab] Malformed engine settings", ii), null)
+         }(rt.fallback) ? rt : (console.error("[CodeCollab] Malformed engine settings", tt), null)
```

#### 133. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1513-L1514` → after: `L1513-L1514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1513-L1514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1513-L1514) · [Before (L1513-L1514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1513-L1514)

```diff
-       } = (0, ti.H)(), Wi = void 0 !== Ui, mi = Wi ? (Gi = Ui, (li = ui) >= (0, ji.x)(Gi) ? "full" : li + Gi >= 48e4 ? "counter" : "none") : function(ii) {
-         return ii >= ji.e ? "full" : ii >= 3e4 ? "counter" : "none"
+       } = (0, wt.B)(), Nt = void 0 !== Bt, gt = Nt ? (Yt = Bt, (Lt = rt) >= (0, bt.u)(Yt) ? "full" : Lt + Yt >= 48e4 ? "counter" : "none") : function(tt) {
+         return tt >= bt.f ? "full" : tt >= 3e4 ? "counter" : "none"
```

#### 134. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1518-L1520` → after: `L1518-L1520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1518-L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1518-L1520) · [Before (L1518-L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1518-L1520)

```diff
-         vi = (0, ti.s)(Ri.code, Ii),
-         Si = (Wi ? ji.F : ji.e).toLocaleString(vi),
-         Pi = Wi ? ui + Ui : ui;
+         dt = (0, wt.m)(St.code, Dt),
+         xt = (Nt ? bt.C : bt.f).toLocaleString(dt),
+         nt = Nt ? rt + Bt : rt;
```

#### 135. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1545` → after: `L1545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1545) · [Before (L1545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1545)

```diff
-       } = (0, ti.H)(), {
+       } = (0, wt.B)(), {
```

#### 136. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1566-L1576` → after: `L1566-L1576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1566-L1576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1566-L1576) · [Before (L1566-L1576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1566-L1576)

```diff
-     var Ou = Ui(42476),
-       tu = Ui(8286),
-       Tu = Ui(42508),
-       qu = Ui(7103),
-       hu = Ui(42510),
-       gu = Ui(42516),
-       ru = Ui(42527),
-       ku = Ui(42536),
-       ju = Ui(96),
-       nu = Ui(1148),
-       Vu = Ui(42538);
+     var Xr = Bt(42586),
+       Qr = Bt(8228),
+       wr = Bt(42630),
+       hr = Bt(6920),
+       Or = Bt(42632),
+       jr = Bt(42634),
+       Pr = Bt(42646),
+       cr = Bt(42651),
+       br = Bt(91),
+       mr = Bt(1117),
+       yr = Bt(42659);
```

#### 137. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1634` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1634) · [Before (L1634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1634)

```diff
-       if ("join" in Ui) return Ui.join === ui ? ii : xu(ii, (ii => {
+       if ("join" in Bt) return Bt.join === rt ? tt : Ar(tt, (tt => {
```

#### 138. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1646` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1646) · [Before (L1646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1646)

```diff
-       return Fu(ii, ui).active === ui ? ii : xu(ii, (ii => ii.ids.includes(ui) ? {
+       return Jr(tt, rt).active === rt ? tt : Ar(tt, (tt => tt.ids.includes(rt) ? {
```

#### 139. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1668` → after: `L1668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1668) · [Before (L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1668)

```diff
-     const wu = new ru.b("codeEditorPanelDocks", Ku, (function(ii) {
+     const Hr = new Pr.c("codeEditorPanelDocks", Vr, (function(tt) {
```

#### 140. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1673` → after: `L1673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1673) · [Before (L1673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1673)

```diff
-             Ri = (Array.isArray(ei) ? ei : []).flatMap((ii => {
+             St = (Array.isArray(kt) ? kt : []).flatMap((tt => {
```

#### 141. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1678` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1678) · [Before (L1678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1678)

```diff
-               } = ii, Ri = (Array.isArray(Ui) ? Ui : []).filter((ii => !(!Hu.includes(ii) || ui.has(ii)) && (ui.add(ii), !0)));
+               } = tt, St = (Array.isArray(Bt) ? Bt : []).filter((tt => !(!Fr.includes(tt) || rt.has(tt)) && (rt.add(tt), !0)));
```

#### 142. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1681` → after: `L1681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1681) · [Before (L1681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1681)

```diff
-                 active: Ri.includes(ei) ? ei : Ri[0]
+                 active: St.includes(kt) ? kt : St[0]
```

#### 143. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1705` → after: `L1705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1705) · [Before (L1705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1705)

```diff
-       } = (0, ti.H)();
+       } = (0, wt.B)();
```

#### 144. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1727` → after: `L1727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1727) · [Before (L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1727)

```diff
-               "data-pad-key": `panelTab-${ii}`,
+               "data-pad-key": `panelTab-${tt}`,
```

#### 145. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1734` → after: `L1734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1734) · [Before (L1734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1734)

```diff
-               children: [Wi && (0, Ni.jsx)(Vi.e, {
+               children: [Nt && (0, Ct.jsx)(yt.b, {
```

#### 146. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1737` → after: `L1737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1737) · [Before (L1737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1737)

```diff
-               }), (0, Ni.jsx)(Vi.e, {
+               }), (0, Ct.jsx)(yt.b, {
```

#### 147. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1750` → after: `L1750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1750) · [Before (L1750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1750)

```diff
-               children: (0, Ni.jsx)(Vi.e, {
+               children: (0, Ct.jsx)(yt.b, {
```

#### 148. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1846` → after: `L1846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1846) · [Before (L1846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1846)

```diff
-                   onPress: Gi ? Ii : void 0,
+                   onPress: Yt ? Dt : void 0,
```

#### 149. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1856` → after: `L1856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1856) · [Before (L1856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1856)

```diff
-                 }), (null === Pi || void 0 === Pi ? void 0 : Pi.front) === li && (0, Ni.jsx)(Di.e, {
+                 }), (null === nt || void 0 === nt ? void 0 : nt.front) === Lt && (0, Ct.jsx)(Ut.d, {
```

#### 150. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L1940` → after: `L1940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L1940) · [Before (L1940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L1940)

```diff
-       for (const Gi of Wi.length > 0 ? Wi : ii) {
+       for (const Yt of Nt.length > 0 ? Nt : tt) {
```

#### 151. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2001` → after: `L2001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2001) · [Before (L2001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2001)

```diff
-           key: `edge-${di}`,
+           key: `edge-${Zt}`,
```

#### 152. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2009` → after: `L2009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2009) · [Before (L2009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2009)

```diff
-           key: `compass-${di}`,
+           key: `compass-${Zt}`,
```

#### 153. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2023` → after: `L2023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2023) · [Before (L2023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2023)

```diff
-             key: `tab-${di}`,
+             key: `tab-${Zt}`,
```

#### 154. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2041` → after: `L2041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2041) · [Before (L2041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2041)

```diff
-       return null !== (ei = null !== (Ri = ii.find((ii => Math.abs(ui - ii.x) <= 20 && Math.abs(Ui - ii.y) <= 20))) && void 0 !== Ri ? Ri : ii.find((ii => "tab" === ii.kind && (ii => {
+       return null !== (kt = null !== (St = tt.find((tt => Math.abs(rt - tt.x) <= 20 && Math.abs(Bt - tt.y) <= 20))) && void 0 !== St ? St : tt.find((tt => "tab" === tt.kind && (tt => {
```

#### 155. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2049` → after: `L2049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2049) · [Before (L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2049)

```diff
-       })(ii.preview)))) && void 0 !== ei ? ei : null
+       })(tt.preview)))) && void 0 !== kt ? kt : null
```

#### 156. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2074` → after: `L2074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2074) · [Before (L2074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2074)

```diff
-       } = (0, ti.H)(), {
+       } = (0, wt.B)(), {
```

#### 157. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2089` → after: `L2089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2089) · [Before (L2089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2089)

```diff
-         }), li && (0, Ni.jsx)(Di.e, {
+         }), Lt && (0, Ct.jsx)(Ut.d, {
```

#### 158. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2096` → after: `L2096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2096) · [Before (L2096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2096)

```diff
-             className: Oi()("PanelDockGuide", `PanelDockGuide-${ii.kind}`, {
+             className: Qt()("PanelDockGuide", `PanelDockGuide-${tt.kind}`, {
```

#### 159. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2105` → after: `L2105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2105) · [Before (L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2105)

```diff
-             children: [ui && (0, Ni.jsx)(Vi.e, {
+             children: [rt && (0, Ct.jsx)(yt.b, {
```

#### 160. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2108` → after: `L2108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2108) · [Before (L2108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2108)

```diff
-             }), !ui && (0, Ni.jsx)(Vi.e, {
+             }), !rt && (0, Ct.jsx)(yt.b, {
```

#### 161. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2112` → after: `L2112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2112) · [Before (L2112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2112)

```diff
-         })), (0, Ni.jsxs)(Di.e, {
+         })), (0, Ct.jsxs)(Ut.d, {
```

#### 162. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2130-L2132` → after: `L2130-L2132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2130-L2132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2130-L2132) · [Before (L2130-L2132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2130-L2132)

```diff
-     var XU = Ui(66),
-       QU = Ui(2190),
-       zU = Ui(7205);
+     var MB = Bt(56),
+       iB = Bt(2127),
+       WB = Bt(7030);
```

#### 163. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2139` → after: `L2139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2139) · [Before (L2139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2139)

```diff
-             if (!(0, QU.u)(ui)) return;
+             if (!(0, iB.v)(rt)) return;
```

#### 164. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2141` → after: `L2141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2141) · [Before (L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2141)

```diff
-           } else Ui = ii.code, Object.entries(Yi.x).some((ii => {
+           } else Bt = tt.code, Object.entries(Kt.t).some((tt => {
```

#### 165. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2143` → after: `L2143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2143) · [Before (L2143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2143)

```diff
-             const Ri = XU.e[ui];
+             const St = MB.c[rt];
```

#### 166. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2145` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2145) · [Before (L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2145)

```diff
-           })) && !(0, zU.h)(ii.target) && ii.preventDefault();
+           })) && !(0, WB.i)(tt.target) && tt.preventDefault();
```

#### 167. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2149` → after: `L2149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2149) · [Before (L2149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2149)

```diff
-         const ei = (0, QU.n)(ui);
+         const kt = (0, iB.p)(rt);
```

#### 168. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2178` → after: `L2178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2178) · [Before (L2178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2178)

```diff
-           codeWidth: ei.width - (null !== (ui = null === (Ui = ii.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === Ui ? void 0 : Ui.getBoundingClientRect().width) && void 0 !== ui ? ui : 0),
+           codeWidth: kt.width - (null !== (rt = null === (Bt = tt.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === Bt ? void 0 : Bt.getBoundingClientRect().width) && void 0 !== rt ? rt : 0),
```

#### 169. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2273-L2275` → after: `L2273-L2275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2273-L2275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2273-L2275) · [Before (L2273-L2275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2273-L2275)

```diff
-       const ii = (0, nu.n)(Vu.d),
-         [ui, Ui] = (0, ru.v)(wu),
-         ei = ii ? Ku : ui,
+       const tt = (0, mr.n)(yr.g),
+         [rt, Bt] = (0, Pr.u)(Hr),
+         kt = tt ? Vr : rt,
```

#### 170. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2305` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2305) · [Before (L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2305)

```diff
-       } = (0, ti.H)(), {
+       } = (0, wt.B)(), {
```

#### 171. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2407` → after: `L2407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2407) · [Before (L2407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2407)

```diff
-             right: ei ? `min(${Ui("right")}, calc(70% - ${Ui("left")}))` : Ui("right"),
+             right: kt ? `min(${Bt("right")}, calc(70% - ${Bt("left")}))` : Bt("right"),
```

#### 172. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2469` → after: `L2469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2469) · [Before (L2469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2469)

```diff
-         }), (0, Ni.jsx)(qu.d, {
+         }), (0, Ct.jsx)(hr.e, {
```

#### 173. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2484` → after: `L2484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2484) · [Before (L2484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2484)

```diff
-       const [Ri, Wi] = (0, ru.v)(ui);
+       const [St, Nt] = (0, Pr.u)(rt);
```

#### 174. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2496` → after: `L2496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2496) · [Before (L2496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2496)

```diff
-       } = (0, ti.H)(), ui = (0, Tu.e)(), Ui = (0, Tu.f)();
+       } = (0, wt.B)(), rt = (0, wr.e)(), Bt = (0, wr.g)();
```

#### 175. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2500` → after: `L2500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2500) · [Before (L2500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2500)

```diff
-           const Wi = Ou.r[ei],
+           const Nt = Xr.q[kt],
```

#### 176. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2505` → after: `L2505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2505) · [Before (L2505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2505)

```diff
-             checked: null !== (Ri = Ui.get(Wi)) && void 0 !== Ri ? Ri : !0 === mi.value,
+             checked: null !== (St = Bt.get(Nt)) && void 0 !== St ? St : !0 === gt.value,
```

#### 177. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2511` → after: `L2511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2511) · [Before (L2511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2511)

```diff
-               }, `rule:${Wi}`))
+               }, `rule:${Nt}`))
```

#### 178. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2521` → after: `L2521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2521) · [Before (L2521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2521)

```diff
-       } = (0, ti.H)(), {
+       } = (0, wt.B)(), {
```

#### 179. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2529` → after: `L2529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2529) · [Before (L2529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2529)

```diff
-         }), (0, Ni.jsx)(Qi.f, {
+         }), (0, Ct.jsx)(Wt.j, {
```

#### 180. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2547` → after: `L2547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2547) · [Before (L2547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2547)

```diff
-       } = (0, ti.H)(), [li] = (0, ru.v)(ru.h), {
+       } = (0, wt.B)(), [Lt] = (0, Pr.u)(Pr.i), {
```

#### 181. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2550` → after: `L2550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2550) · [Before (L2550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2550)

```diff
-       } = (0, gu.e)(hu.f);
+       } = (0, jr.g)(Or.e);
```

#### 182. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2553` → after: `L2553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2553) · [Before (L2553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2553)

```diff
-         children: [(0, Ni.jsx)(Uu.c, {
+         children: [(0, Ct.jsx)(rr.e, {
```

#### 183. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2571-L2572` → after: `L2571-L2572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2571-L2572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2571-L2572) · [Before (L2571-L2572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2571-L2572)

```diff
-           onChange: ku.f
-         }), ei && ru.h.canChange && (0, Ni.jsx)(gU, {
+           onChange: cr.g
+         }), kt && Pr.i.canChange && (0, Ct.jsx)(jB, {
```

#### 184. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2576` → after: `L2576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2576) · [Before (L2576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2576)

```diff
-           onChange: ku.b
+           onChange: cr.d
```

#### 185. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2578` → after: `L2578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2578) · [Before (L2578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2578)

```diff
-           setting: ru.l,
+           setting: Pr.o,
```

#### 186. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2582` → after: `L2582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2582) · [Before (L2582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2582)

```diff
-           setting: ru.q,
+           setting: Pr.r,
```

#### 187. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2591` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2591) · [Before (L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2591)

```diff
-           children: [(0, Ni.jsx)(tu.f, {
+           children: [(0, Ct.jsx)(Qr.g, {
```

#### 188. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2593` → after: `L2593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2593) · [Before (L2593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2593)

```diff
-             children: (0, Ni.jsx)(Du.c, {
+             children: (0, Ct.jsx)(nr.e, {
```

#### 189. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2600` → after: `L2600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2600) · [Before (L2600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2600)

```diff
-           }), (0, Ni.jsx)(Qi.C, {
+           }), (0, Ct.jsx)(Wt.D, {
```

#### 190. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2608-L2610` → after: `L2608-L2610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2608-L2610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2608-L2610) · [Before (L2608-L2610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2608-L2610)

```diff
-     var VU = Ui(1815),
-       HU = Ui(39059),
-       EU = Ui(39066);
+     var yB = Bt(1787),
+       FB = Bt(39121),
+       pB = Bt(39123);
```

#### 191. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2618` → after: `L2618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2618) · [Before (L2618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2618)

```diff
-       } = (0, ti.H)(), ei = [{
+       } = (0, wt.B)(), kt = [{
```

#### 192. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2630` → after: `L2630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2630) · [Before (L2630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2630)

```diff
-         children: [(0, Ni.jsx)(Uu.c, {
+         children: [(0, Ct.jsx)(rr.e, {
```

#### 193. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2634` → after: `L2634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2634) · [Before (L2634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2634)

```diff
-           children: ei.map((ii => (0, Ni.jsx)(Qi.e, {
+           children: kt.map((tt => (0, Ct.jsx)(Wt.g, {
```

#### 194. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2637` → after: `L2637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2637) · [Before (L2637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2637)

```diff
-               ui(), (0, EU.I)(ii.tutorial)
+               rt(), (0, pB.C)(tt.tutorial)
```

#### 195. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2644` → after: `L2644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2644) · [Before (L2644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2644)

```diff
-     var NU = Ui(45);
+     var sB = Bt(31);
```

#### 196. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2649` → after: `L2649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2649) · [Before (L2649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2649)

```diff
-       } = (0, ti.H)();
+       } = (0, wt.B)();
```

#### 197. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2668` → after: `L2668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2668) · [Before (L2668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2668)

```diff
-       } = (0, ti.H)(), Ri = (0, ei.useRef)(null), Wi = (0, ei.useRef)(ui);
+       } = (0, wt.B)(), St = (0, kt.useRef)(null), Nt = (0, kt.useRef)(rt);
```

#### 198. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2676` → after: `L2676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2676) · [Before (L2676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2676)

```diff
-             body: ii => (0, Ni.jsx)(Hi.j, {
+             body: tt => (0, Ct.jsx)(Ft.k, {
```

#### 199. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2688` → after: `L2688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2688) · [Before (L2688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2688)

```diff
-             middleScreenPopupContainerClassName: Ai.e
+             middleScreenPopupContainerClassName: lt.b
```

#### 200. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2698` → after: `L2698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2698) · [Before (L2698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2698)

```diff
-           !0 === NU.i.getItem(KU) || cU.some((ii => null !== (0, EU.l)(ii))) || Ei.NotificationProvider.hasPopup() || mi()
+           !0 === sB.i.getItem(VB) || TB.some((tt => null !== (0, pB.j)(tt))) || pt.NotificationProvider.hasPopup() || gt()
```

#### 201. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2704` → after: `L2704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2704) · [Before (L2704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2704)

```diff
-           ei = (0, EU.K)(Ui),
+           kt = (0, pB.F)(Bt),
```

#### 202. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2710` → after: `L2710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2710) · [Before (L2710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2710)

```diff
-       }), []), (0, Ni.jsxs)(Qi.e, {
+       }), []), (0, Ct.jsxs)(Wt.g, {
```

#### 203. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2714` → after: `L2714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2714) · [Before (L2714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2714)

```diff
-         children: [(0, Ni.jsx)(Vi.e, {
+         children: [(0, Ct.jsx)(yt.b, {
```

#### 204. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2722-L2725` → after: `L2722-L2725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2722-L2725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2722-L2725) · [Before (L2722-L2725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2722-L2725)

```diff
-     var FU = Ui(785),
-       xU = Ui(2579),
-       aU = Ui(42288),
-       AU = Ui(5928);
+     var JB = Bt(811),
+       AB = Bt(2532),
+       qB = Bt(42369),
+       zB = Bt(5798);
```

#### 205. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2740` → after: `L2740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2740) · [Before (L2740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2740)

```diff
-       } = (0, ti.H)(), Pi = "" !== Ui.trim(), Di = () => {
+       } = (0, wt.B)(), nt = "" !== Bt.trim(), Ut = () => {
```

#### 206. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2760` → after: `L2760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2760) · [Before (L2760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2760)

```diff
-         }), (0, Ni.jsx)(Qi.e, {
+         }), (0, Ct.jsx)(Wt.g, {
```

#### 207. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2765) · [Before (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2765)

```diff
-           children: (0, Ni.jsx)(Vi.e, {
+           children: (0, Ct.jsx)(yt.b, {
```

#### 208. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2778` → after: `L2778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2778) · [Before (L2778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2778)

```diff
-       } = (0, ti.H)(), {
+       } = (0, wt.B)(), {
```

#### 209. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2782` → after: `L2782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2782) · [Before (L2782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2782)

```diff
-       } = (0, AU.k)(), [li, Gi] = (0, ei.useState)(""), Ii = (0, ei.useRef)({
+       } = (0, zB.m)(), [Lt, Yt] = (0, kt.useState)(""), Dt = (0, kt.useRef)({
```

#### 210. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2801` → after: `L2801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2801) · [Before (L2801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2801)

```diff
-           children: (0, Ni.jsx)(aU.b, {
+           children: (0, Ct.jsx)(qB.e, {
```

#### 211. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2810` → after: `L2810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2810) · [Before (L2810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2810)

```diff
-             (0, AU.j)(li), Gi(""), Ii.current = {
+             (0, zB.l)(Lt), Yt(""), Dt.current = {
```

#### 212. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2815` → after: `L2815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2815) · [Before (L2815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2815)

```diff
-           maxLength: ni.Pc,
+           maxLength: mt.Dc,
```

#### 213. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2817` → after: `L2817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2817) · [Before (L2817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2817)

```diff
-           placeholder: mi ? Ui("touchOnly" === (0, FU.d)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
+           placeholder: gt ? Bt("touchOnly" === (0, JB.b)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
```

#### 214. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2827` → after: `L2827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2827) · [Before (L2827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2827)

```diff
-               AU.c.selectNextChannel(), ui.current.focus()
+               zB.e.selectNextChannel(), rt.current.focus()
```

#### 215. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2829` → after: `L2829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2829) · [Before (L2829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2829)

```diff
-             children: (0, Ni.jsx)(xU.b, {
+             children: (0, Ct.jsx)(AB.c, {
```

#### 216. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2835` → after: `L2835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2835) · [Before (L2835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2835)

```diff
-             if ("ArrowUp" !== ii.key && "ArrowDown" !== ii.key || !ui && "" !== li) "Tab" === ii.key && !ii.shiftKey && mi && (ii.preventDefault(), AU.c.selectNextChannel());
+             if ("ArrowUp" !== tt.key && "ArrowDown" !== tt.key || !rt && "" !== Lt) "Tab" === tt.key && !tt.shiftKey && gt && (tt.preventDefault(), zB.e.selectNextChannel());
```

#### 217. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2839` → after: `L2839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2839) · [Before (L2839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2839)

```diff
-               Ii.current = (0, AU.i)(Ui + ("ArrowUp" === ii.key ? 1 : -1)), Gi(Ii.current.text)
+               Dt.current = (0, zB.j)(Bt + ("ArrowUp" === tt.key ? 1 : -1)), Yt(Dt.current.text)
```

#### 218. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2845-L2847` → after: `L2845-L2847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2845-L2847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2845-L2847) · [Before (L2845-L2847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2845-L2847)

```diff
-     var JU = Ui(22),
-       wU = Ui(2586),
-       BU = Ui(1609);
+     var eB = Bt(13),
+       HB = Bt(2534),
+       vB = Bt(1590);
```

#### 219. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2854` → after: `L2854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2854) · [Before (L2854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2854)

```diff
-         return null !== (ii = null === (ui = this.last) || void 0 === ui ? void 0 : ui.rect) && void 0 !== ii ? ii : null
+         return null !== (tt = null === (rt = this.last) || void 0 === rt ? void 0 : rt.rect) && void 0 !== tt ? tt : null
```

#### 220. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2898` → after: `L2898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2898) · [Before (L2898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2898)

```diff
-         ]) void 0 === ei ? ui.removeProperty(Ui) : ui.setProperty(Ui, `${ei}px`)
+         ]) void 0 === kt ? rt.removeProperty(Bt) : rt.setProperty(Bt, `${kt}px`)
```

#### 221. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2900` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2900) · [Before (L2900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2900)

```diff
-     var CU = Ui(1598);
+     var RB = Bt(1582);
```

#### 222. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2903` → after: `L2903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2903) · [Before (L2903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2903)

```diff
-       return (0, CU.u)().some((ui => ui !== ii))
+       return (0, RB.v)().some((rt => rt !== tt))
```

#### 223. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2918` → after: `L2918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2918) · [Before (L2918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2918)

```diff
-       } = (0, ti.H)(), mi = (0, ei.useRef)(null), Gi = (0, ei.useRef)(null);
+       } = (0, wt.B)(), gt = (0, kt.useRef)(null), Yt = (0, kt.useRef)(null);
```

#### 224. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2925` → after: `L2925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2925) · [Before (L2925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2925)

```diff
-             ii(mi.current, ue(null !== Ui && void 0 !== Ui ? Ui : li.gameBridge.lookup("localPos", null), !1));
+             tt(gt.current, tk(null !== Bt && void 0 !== Bt ? Bt : Lt.gameBridge.lookup("localPos", null), !1));
```

#### 225. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2929` → after: `L2929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2929) · [Before (L2929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2929)

```diff
-         return Ui(), (0, BU.gb)(Ui)
+         return Bt(), (0, vB.kb)(Bt)
```

#### 226. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2953-L2954` → after: `L2953-L2954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2953-L2954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2953-L2954) · [Before (L2953-L2954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2953-L2954)

```diff
-     var ee = Ui(42545),
-       Re = Ui(1965);
+     var Bk = Bt(42665),
+       kk = Bt(1929);
```

#### 227. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2971` → after: `L2971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2971) · [Before (L2971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2971)

```diff
-         const Ri = (0, BU.cb)((ui => {
+         const St = (0, vB.fb)((rt => {
```

#### 228. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2978` → after: `L2978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2978) · [Before (L2978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2978)

```diff
-           (Ii = Gi) === (vi = ii) || null !== Ii && null !== vi && Ii.name === vi.name && (0, ee.g)(Ii.pos, vi.pos) && (0, ee.g)(Ii.normal, vi.normal) || (ii = Gi, Wi(Gi), li.gameBridge.send("setBlockHighlight", Gi))
+           (Dt = Yt) === (dt = tt) || null !== Dt && null !== dt && Dt.name === dt.name && (0, Bk.c)(Dt.pos, dt.pos) && (0, Bk.c)(Dt.normal, dt.normal) || (tt = Yt, Nt(Yt), Lt.gameBridge.send("setBlockHighlight", Yt))
```

#### 229. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2993` → after: `L2993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L2993) · [Before (L2993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L2993)

```diff
-         vi = ui ? (0, Re.h)(Ii, "pointerup") : null,
+         dt = rt ? (0, kk.e)(Dt, "pointerup") : null,
```

#### 230. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3031` → after: `L3031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3031) · [Before (L3031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3031)

```diff
-       } = (0, ti.H)(), {
+       } = (0, wt.B)(), {
```

#### 231. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3046` → after: `L3046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3046) · [Before (L3046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3046)

```diff
-           "none" !== Ui && (Ii("none"), (0, CU.C)(ui.request), "mouse" === Ui && ii())
+           "none" !== Bt && (Dt("none"), (0, RB.A)(rt.request), "mouse" === Bt && tt())
```

#### 232. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3048` → after: `L3048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3048) · [Before (L3048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3048)

```diff
-           ie(ui.request) ? Gi(!0) : (Ii("mouse" === ii && "touchOnly" !== (0, FU.d)() ? "mouse" : "touch"), (0, CU.y)(ui.request))
+           EB(rt.request) ? Yt(!0) : (Dt("mouse" === tt && "touchOnly" !== (0, JB.b)() ? "mouse" : "touch"), (0, RB.z)(rt.request))
```

#### 233. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3050-L3051` → after: `L3050-L3051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3050-L3051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3050-L3051) · [Before (L3050-L3051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3050-L3051)

```diff
-         return (0, Wi.h)("pointerLockUpdate", (ii => {
-           ii && "touch" === mi.current && "touchOnly" !== (0, FU.d)() ? Ii("mouse") : ii || "mouse" !== mi.current || vi()
+         return (0, Nt.e)("pointerLockUpdate", (tt => {
+           tt && "touch" === gt.current && "touchOnly" !== (0, JB.b)() ? Dt("mouse") : tt || "mouse" !== gt.current || dt()
```

#### 234. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3057` → after: `L3057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3057) · [Before (L3057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3057)

```diff
-           return ii(), (0, CU.n)(ii)
+           return tt(), (0, RB.q)(tt)
```

#### 235. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3061` → after: `L3061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3061) · [Before (L3061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3061)

```diff
-             (0, zU.h)(ii.target) && vi()
+             (0, WB.i)(tt.target) && dt()
```

#### 236. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3069` → after: `L3069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3069) · [Before (L3069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3069)

```diff
-           "none" !== mi.current && ui.wanted() && (0, CU.C)(ui.request)
+           "none" !== gt.current && rt.wanted() && (0, RB.A)(rt.request)
```

#### 237. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3076` → after: `L3076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3076) · [Before (L3076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3076)

```diff
-       }(Di, Gi), si = (0, nu.n)(Vu.d);
+       }(Ut, Yt), Xt = (0, mr.n)(yr.g);
```

#### 238. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3088` → after: `L3088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3088) · [Before (L3088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3088)

```diff
-             "none" !== Ri.current && LU(null !== (ui = null === ii || void 0 === ii ? void 0 : ii.rect) && void 0 !== ui ? ui : null), (0, BU.jb)().setGameView(ii)
+             "none" !== St.current && GB(null !== (rt = null === tt || void 0 === tt ? void 0 : tt.rect) && void 0 !== rt ? rt : null), (0, vB.rb)().setGameView(tt)
```

#### 239. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3091` → after: `L3091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3091) · [Before (L3091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3091)

```diff
-           const ei = (0, BU._)((() => {
+           const kt = (0, vB.db)((() => {
```

#### 240. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3095` → after: `L3095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3095) · [Before (L3095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3095)

```diff
-             ei(), JU.c.set({
+             kt(), eB.e.set({
```

#### 241. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3101` → after: `L3101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3101) · [Before (L3101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3101)

```diff
-           ii && (ii.sync(), LU("none" === ui ? null : ii.rect), JU.c.set({
+           tt && (tt.sync(), GB("none" === rt ? null : tt.rect), eB.e.set({
```

#### 242. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3117-L3118` → after: `L3117-L3118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3117-L3118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3117-L3118) · [Before (L3117-L3118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3117-L3118)

```diff
-         Ri.h.dS("CodeEditorInsertText", {
-           text: `[${ii.join(", ")}]`,
+         St.g.Fx("CodeEditorInsertText", {
+           text: `[${tt.join(", ")}]`,
```

#### 243. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3120` → after: `L3120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3120) · [Before (L3120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3120)

```diff
-         }), (0, Vu.d)() && mi("hidden")
+         }), (0, yr.g)() && gt("hidden")
```

#### 244. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3125` → after: `L3125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3125) · [Before (L3125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3125)

```diff
-         } = (0, vi.j)("freeCamera"), Ui = (0, ei.useRef)(ui), Ri = (0, ei.useRef)(ui);
+         } = (0, dt.h)("freeCamera"), Bt = (0, kt.useRef)(rt), St = (0, kt.useRef)(rt);
```

#### 245. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3135` → after: `L3135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3135) · [Before (L3135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3135)

```diff
-       }(), ni = (0, Xi.o)("hideCoordinates"), Hi = (0, vi.j)("localPlayerAlive"), Ei = !Hi || di;
+       }(), mt = (0, it.n)("hideCoordinates"), Ft = (0, dt.h)("localPlayerAlive"), pt = !Ft || Zt;
```

#### 246. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3141-L3142` → after: `L3141-L3142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3141-L3142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3141-L3142) · [Before (L3141-L3142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3141-L3142)

```diff
-       const fi = ji.on ? Qi.j : Qi.e,
-         yi = Ti ? Qi.j : Qi.e;
+       const st = bt.on ? Wt.l : Wt.g,
+         Vt = ht ? Wt.l : Wt.g;
```

#### 247. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3151` → after: `L3151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3151) · [Before (L3151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3151)

```diff
-           }), "touch" === Zi && !si && (0, Ni.jsx)(Qi.e, {
+           }), "touch" === Mt && !Xt && (0, Ct.jsx)(Wt.g, {
```

#### 248. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3155` → after: `L3155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3155) · [Before (L3155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3155)

```diff
-           }), !Ei && ji.allowed && !Si && (0, Ni.jsx)(VU.i, {
+           }), !pt && bt.allowed && !xt && (0, Ct.jsx)(yB.h, {
```

#### 249. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3163` → after: `L3163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3163) · [Before (L3163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3163)

```diff
-               children: (0, Ni.jsx)(Vi.e, {
+               children: (0, Ct.jsx)(yt.b, {
```

#### 250. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3167` → after: `L3167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3167) · [Before (L3167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3167)

```diff
-           }), !Ei && li && (0, Ni.jsx)(VU.i, {
+           }), !pt && Lt && (0, Ct.jsx)(yB.h, {
```

#### 251. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3176` → after: `L3176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3176) · [Before (L3176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3176)

```diff
-               children: [(0, Ni.jsx)(Vi.e, {
+               children: [(0, Ct.jsx)(yt.b, {
```

#### 252. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3209-L3210` → after: `L3209-L3210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3209-L3210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3209-L3210) · [Before (L3209-L3210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3209-L3210)

```diff
-             }), (0, Ni.jsx)(Qi.e, {
-               onClick: QU.e,
+             }), (0, Ct.jsx)(Wt.g, {
+               onClick: iB.f,
```

#### 253. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3217-L3220` → after: `L3217-L3220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3217-L3220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3217-L3220) · [Before (L3217-L3220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3217-L3220)

```diff
-     var Ie = Ui(5328),
-       ve = Ui(5062),
-       Se = Ui(42552),
-       Pe = Ui(42557);
+     var Yk = Bt(5200),
+       Dk = Bt(4957),
+       dk = Bt(42667),
+       xk = Bt(42669);
```

#### 254. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3262` → after: `L3262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3262) · [Before (L3262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3262)

```diff
-       } = (0, ti.H)(), [Wi, mi] = (0, ei.useState)(!1), li = (0, Ou.q)(ui.kind), {
+       } = (0, wt.B)(), [Nt, gt] = (0, kt.useState)(!1), Lt = (0, Xr.m)(rt.kind), {
```

#### 255. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3278` → after: `L3278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3278) · [Before (L3278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3278)

```diff
-             children: li ? (0, Se.d)(ui.text, void 0, void 0 === ui.callback).text : ui.text
+             children: Lt ? (0, dk.b)(rt.text, void 0, void 0 === rt.callback).text : rt.text
```

#### 256. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3299` → after: `L3299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3299) · [Before (L3299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3299)

```diff
-             }) : `${Gi.path}:${Gi.line}`
+             }) : `${Yt.path}:${Yt.line}`
```

#### 257. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3326` → after: `L3326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3326) · [Before (L3326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3326)

```diff
-       } = (0, ti.H)(), Gi = (0, ei.useRef)(null), Ii = (0, ei.useRef)(!0), vi = (0, ei.useRef)(0);
+       } = (0, wt.B)(), Yt = (0, kt.useRef)(null), Dt = (0, kt.useRef)(!0), dt = (0, kt.useRef)(0);
```

#### 258. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3341` → after: `L3341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3341) · [Before (L3341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3341)

```diff
-         if (!(0, Pe.b)(ei, Ri)) continue;
+         if (!(0, xk.c)(kt, St)) continue;
```

#### 259. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3359` → after: `L3359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3359) · [Before (L3359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3359)

```diff
-           children: [(null !== (ui = Si.get(0)) && void 0 !== ui ? ui : []).map(Pi), Ui.runs.map((ii => {
+           children: [(null !== (rt = xt.get(0)) && void 0 !== rt ? rt : []).map(nt), Bt.runs.map((tt => {
```

#### 260. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3367` → after: `L3367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3367) · [Before (L3367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3367)

```diff
-               }), (null !== (ui = Si.get(ii.id)) && void 0 !== ui ? ui : []).map(Pi)]
+               }), (null !== (rt = xt.get(tt.id)) && void 0 !== rt ? rt : []).map(nt)]
```

#### 261. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3383` → after: `L3383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3383) · [Before (L3383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3383)

```diff
-       } = (0, ti.H)(), li = (0, ve.d)(ui), [Gi, Ii] = (0, ei.useState)("all"), vi = 0 === li.entries.length && 0 === li.runs.length;
+       } = (0, wt.B)(), Lt = (0, Dk.c)(rt), [Yt, Dt] = (0, kt.useState)("all"), dt = 0 === Lt.entries.length && 0 === Lt.runs.length;
```

#### 262. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3393` → after: `L3393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3393) · [Before (L3393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3393)

```diff
-           }), Ri && (0, Ni.jsx)(VU.i, {
+           }), St && (0, Ct.jsx)(yB.h, {
```

#### 263. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3396` → after: `L3396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3396) · [Before (L3396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3396)

```diff
-             children: (0, Ni.jsxs)(Qi.j, {
+             children: (0, Ct.jsxs)(Wt.l, {
```

#### 264. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3399` → after: `L3399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3399) · [Before (L3399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3399)

```diff
-               children: [(0, Ni.jsx)(Vi.e, {
+               children: [(0, Ct.jsx)(yt.b, {
```

#### 265. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3403` → after: `L3403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3403) · [Before (L3403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3403)

```diff
-           }), (0, Ni.jsx)(VU.i, {
+           }), (0, Ct.jsx)(yB.h, {
```

#### 266. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3406` → after: `L3406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3406) · [Before (L3406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3406)

```diff
-             children: (0, Ni.jsx)(Qi.e, {
+             children: (0, Ct.jsx)(Wt.g, {
```

#### 267. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3412` → after: `L3412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3412) · [Before (L3412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3412)

```diff
-               children: (0, Ni.jsx)(Vi.e, {
+               children: (0, Ct.jsx)(yt.b, {
```

#### 268. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3419` → after: `L3419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3419) · [Before (L3419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3419)

```diff
-           children: (0, Ni.jsx)(Ie.e, {
+           children: (0, Ct.jsx)(Yk.c, {
```

#### 269. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3446` → after: `L3446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3446) · [Before (L3446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3446)

```diff
-     var de = Ui(42561);
+     var Kk = Bt(42671);
```

#### 270. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3455` → after: `L3455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3455) · [Before (L3455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3455)

```diff
-       const [mi, li] = (0, ru.v)(ru.j), Gi = null !== ui && mi, Ii = (0, ei.useCallback)((() => {
+       const [gt, Lt] = (0, Pr.u)(Pr.m), Yt = null !== rt && gt, Dt = (0, kt.useCallback)((() => {
```

#### 271. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3467` → after: `L3467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3467) · [Before (L3467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3467)

```diff
-             return de.c.subscribeErrors((ui => {
+             return Kk.f.subscribeErrors((rt => {
```

#### 272. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3472` → after: `L3472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3472) · [Before (L3472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3472)

```diff
-               ei && Ri !== ii && !(0, Vu.d)() && (ii = Ri, Ui())
+               kt && St !== tt && !(0, yr.g)() && (tt = St, Bt())
```

#### 273. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3475` → after: `L3475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3475) · [Before (L3475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3475)

```diff
-           let Wi = null !== (ei = null === (Ri = ii.getState().runs.at(-1)) || void 0 === Ri ? void 0 : Ri.id) && void 0 !== ei ? ei : 0;
+           let Nt = null !== (kt = null === (St = tt.getState().runs.at(-1)) || void 0 === St ? void 0 : St.id) && void 0 !== kt ? kt : 0;
```

#### 274. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3478` → after: `L3478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3478) · [Before (L3478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3478)

```diff
-             "failed" !== (null === ui || void 0 === ui ? void 0 : ui.verdict) || ui.id === Wi || (0, Vu.d)() || (Wi = ui.id, Ui())
+             "failed" !== (null === rt || void 0 === rt ? void 0 : rt.verdict) || rt.id === Nt || (0, yr.g)() || (Nt = rt.id, Bt())
```

#### 275. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3502-L3506` → after: `L3502-L3506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3502-L3506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3502-L3506) · [Before (L3502-L3506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3502-L3506)

```diff
-     var Oe = Ui(5934),
-       te = Ui(42258),
-       Te = Ui(42583),
-       qe = Ui(42569),
-       he = Ui(42576);
+     var Xk = Bt(5806),
+       Qk = Bt(42338),
+       wk = Bt(42689),
+       hk = Bt(42678),
+       Ok = Bt(42680);
```

#### 276. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3518` → after: `L3518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3518) · [Before (L3518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3518)

```diff
-         this.state = re, this.nextRunId = 1, this.merger = new qe.d, this.listeners = new Set, this.getState = () => this.state, this.subscribe = ii => (this.listeners.add(ii), () => {
+         this.state = Pk, this.nextRunId = 1, this.merger = new hk.e, this.listeners = new Set, this.getState = () => this.state, this.subscribe = tt => (this.listeners.add(tt), () => {
```

#### 277. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3526` → after: `L3526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3526) · [Before (L3526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3526)

```diff
-             runs: this.state.runs.filter((ui => ui === ii || (0, Pe.f)(ui)))
+             runs: this.state.runs.filter((rt => rt === tt || (0, xk.g)(rt)))
```

#### 278. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3543` → after: `L3543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3543) · [Before (L3543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3543)

```diff
-           runs: null === ei ? Ui : Ui.slice(1),
+           runs: null === kt ? Bt : Bt.slice(1),
```

#### 279. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3554` → after: `L3554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3554) · [Before (L3554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3554)

```diff
-         Ui && (0, Pe.f)(Ui) && this.setState({
+         Bt && (0, xk.g)(Bt) && this.setState({
```

#### 280. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3565` → after: `L3565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3565) · [Before (L3565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3565)

```diff
-           li = void 0 === mi ? ui : {
+           Lt = void 0 === gt ? rt : {
```

#### 281. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3572` → after: `L3572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3572) · [Before (L3572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3572)

```diff
-           Gi = null !== (Ri = null === (Wi = this.state.runs.at(-1)) || void 0 === Wi ? void 0 : Wi.id) && void 0 !== Ri ? Ri : 0,
+           Yt = null !== (St = null === (Nt = this.state.runs.at(-1)) || void 0 === Nt ? void 0 : Nt.id) && void 0 !== St ? St : 0,
```

#### 282. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3634` → after: `L3634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3634) · [Before (L3634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3634)

```diff
-         null !== Ui && void 0 !== Ui && Ui.codeBlock && (null === (ei = this.blocks.get(ge(Ui.codeBlock.pos))) || void 0 === ei || ei.addLine((0, Oe.i)(ui), Ui, this.deps.now()))
+         null !== Bt && void 0 !== Bt && Bt.codeBlock && (null === (kt = this.blocks.get(jk(Bt.codeBlock.pos))) || void 0 === kt || kt.addLine((0, Xk.g)(rt), Bt, this.deps.now()))
```

#### 283. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3637-L3638` → after: `L3637-L3638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3637-L3638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3637-L3638) · [Before (L3637-L3638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3637-L3638)

```diff
-       source: new he.e,
-       onNextLeave: te.c,
+       source: new Ok.d,
+       onNextLeave: Qk.b,
```

#### 284. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3647` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3647) · [Before (L3647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3647)

```diff
-         MS: ui,
+         Nn: rt,
```

#### 285. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3655` → after: `L3655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3655) · [Before (L3655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3655)

```diff
-       } = (0, ti.H)(), li = Ri ? "ai" : "hidden" !== ui ? "world" : "code", Gi = [{
+       } = (0, wt.B)(), Lt = St ? "ai" : "hidden" !== rt ? "world" : "code", Yt = [{
```

#### 286. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3668` → after: `L3668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3668) · [Before (L3668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3668)

```diff
-         children: (0, Ni.jsx)(Ie.e, {
+         children: (0, Ct.jsx)(Yk.c, {
```

#### 287. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3679-L3680` → after: `L3679-L3680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3679-L3680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3679-L3680) · [Before (L3679-L3680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3679-L3680)

```diff
-     var Ve = Ui(1569),
-       He = Ui(2921);
+     var yk = Bt(1559),
+       Fk = Bt(2889);
```

#### 288. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3689` → after: `L3689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3689) · [Before (L3689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3689)

```diff
-       } = (0, ti.H)(), [Wi, mi] = (0, ei.useState)(!1), li = Wi || ui, Gi = (0, ei.useRef)(null), Ii = (0, ei.useRef)(null), vi = (0, ei.useCallback)((() => {
+       } = (0, wt.B)(), [Nt, gt] = (0, kt.useState)(!1), Lt = Nt || rt, Yt = (0, kt.useRef)(null), Dt = (0, kt.useRef)(null), dt = (0, kt.useCallback)((() => {
```

#### 289. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3692` → after: `L3692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3692) · [Before (L3692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3692)

```diff
-       return (0, He.b)(Gi, vi), YU(Wi, vi), (0, Ve.q)("popup", Ii, vi, li), (0, Ni.jsxs)("div", {
+       return (0, Fk.b)(Yt, dt), fB(Nt, dt), (0, yk.z)("popup", Dt, dt, Lt), (0, Ct.jsxs)("div", {
```

#### 290. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3695` → after: `L3695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3695) · [Before (L3695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3695)

```diff
-         children: [(0, Ni.jsx)(VU.i, {
+         children: [(0, Ct.jsx)(yB.h, {
```

#### 291. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3699` → after: `L3699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3699) · [Before (L3699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3699)

```diff
-           children: (0, Ni.jsxs)(Qi.C, {
+           children: (0, Ct.jsxs)(Wt.D, {
```

#### 292. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3705` → after: `L3705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3705) · [Before (L3705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3705)

```diff
-             children: [Ri("codeEditorPanels:windows"), (0, Ni.jsx)(Vi.e, {
+             children: [St("codeEditorPanels:windows"), (0, Ct.jsx)(yt.b, {
```

#### 293. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3710` → after: `L3710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3710) · [Before (L3710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3710)

```diff
-         }), li && (0, Ni.jsx)(Di.e, {
+         }), Lt && (0, Ct.jsx)(Ut.d, {
```

#### 294. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3728` → after: `L3728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3728) · [Before (L3728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3728)

```diff
-       } = (0, ti.H)();
+       } = (0, wt.B)();
```

#### 295. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3733` → after: `L3733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3733) · [Before (L3733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3733)

```diff
-         children: [(0, Ni.jsx)(Vi.e, {
+         children: [(0, Ct.jsx)(yt.b, {
```

#### 296. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3738` → after: `L3738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3738) · [Before (L3738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3738)

```diff
-         }), (0, Ni.jsx)(qu.d, {
+         }), (0, Ct.jsx)(hr.e, {
```

#### 297. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3744-L3749` → after: `L3744-L3749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3744-L3749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3744-L3749) · [Before (L3744-L3749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3744-L3749)

```diff
-     var Ne = Ui(39181),
-       ye = Ui(6793),
-       Ke = Ui(1329),
-       ce = Ui(1347),
-       oe = Ui(39094),
-       Fe = Ui(39089);
+     var sk = Bt(39244),
+       Ck = Bt(6604),
+       Vk = Bt(1316),
+       Tk = Bt(1326),
+       uk = Bt(39155),
+       Jk = Bt(39149);
```

#### 298. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3751-L3752` → after: `L3751-L3752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3751-L3752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3751-L3752) · [Before (L3751-L3752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3751-L3752)

```diff
-         request: CU.e,
-         wanted: () => (0, ce.h)(Ke.h.stack())
+         request: RB.d,
+         wanted: () => (0, Tk.f)(Vk.g.stack())
```

#### 299. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3755-L3756` → after: `L3755-L3756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3755-L3756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3755-L3756) · [Before (L3755-L3756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3755-L3756)

```diff
-         request: CU.f,
-         wanted: () => null !== Ke.h.topDialog()
+         request: RB.h,
+         wanted: () => null !== Vk.g.topDialog()
```

#### 300. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3758` → after: `L3758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3758) · [Before (L3758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3758)

```diff
-     var Ae = Ui(1915);
+     var zk = Bt(1879);
```

#### 301. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3761` → after: `L3761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3761) · [Before (L3761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3761)

```diff
-       return (0, Ae.k)({
+       return (0, zk.m)({
```

#### 302. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3771` → after: `L3771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3771) · [Before (L3771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3771)

```diff
-           (0, zU.h)(ii.target) && !(0, zU.b)(ii) && (0, Yi.u)(ii.code) && (ii.stopPropagation(), ii.preventDefault(), function(ii) {
+           (0, WB.i)(tt.target) && !(0, WB.c)(tt) && (0, Kt.s)(tt.code) && (tt.stopPropagation(), tt.preventDefault(), function(tt) {
```

#### 303. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3779` → after: `L3779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3779) · [Before (L3779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3779)

```diff
-         const ei = (0, QU.b)(Me);
+         const kt = (0, iB.d)(lk);
```

#### 304. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3785-L3790` → after: `L3785-L3790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3785-L3790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3785-L3790) · [Before (L3785-L3790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3785-L3790)

```diff
-     var Je = Ui(42590),
-       we = Ui(1970),
-       Be = Ui(4528);
-     const pe = (0, ei.lazy)((() => Promise.all([Ui.e(363), Ui.e(360), Ui.e(362), Ui.e(359), Ui.e(119), Ui.e(361), Ui.e(140), Ui.e(169), Ui.e(358)]).then((() => Ui(54738))))),
-       Le = (0, ei.lazy)((() => Promise.all([Ui.e(114), Ui.e(116), Ui.e(117), Ui.e(115), Ui.e(365)]).then((() => Ui(54910))))),
-       Ce = (0, ei.lazy)((() => Promise.all([Ui.e(363), Ui.e(362), Ui.e(119), Ui.e(116), Ui.e(117), Ui.e(115), Ui.e(361), Ui.e(140), Ui.e(128)]).then((() => Ui(54917)))));
+     var Hk = Bt(42691),
+       vk = Bt(1938),
+       Ik = Bt(4403);
+     const Gk = (0, kt.lazy)((() => Promise.all([Bt.e(363), Bt.e(360), Bt.e(362), Bt.e(359), Bt.e(119), Bt.e(361), Bt.e(140), Bt.e(169), Bt.e(358)]).then((() => Bt(54583))))),
+       Rk = (0, kt.lazy)((() => Promise.all([Bt.e(114), Bt.e(116), Bt.e(117), Bt.e(115), Bt.e(365)]).then((() => Bt(54753))))),
+       Ek = (0, kt.lazy)((() => Promise.all([Bt.e(363), Bt.e(362), Bt.e(119), Bt.e(116), Bt.e(117), Bt.e(115), Bt.e(361), Bt.e(140), Bt.e(128)]).then((() => Bt(54762)))));
```

#### 305. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3806` → after: `L3806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3806) · [Before (L3806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3806)

```diff
-       return (0, Pi.postJsonWithMetricsCookiesAndJsonResponse)(`${ui}/code/get-lobby-code`, Si.Db["get-lobby-code"].toBuffer({
+       return (0, nt.postJsonWithMetricsCookiesAndJsonResponse)(`${rt}/code/get-lobby-code`, xt.xb["get-lobby-code"].toBuffer({
```

#### 306. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3843` → after: `L3843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3843) · [Before (L3843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3843)

```diff
-           mu = Uu.message ? Uu : {
+           Nr = rr.message ? rr : {
```

#### 307. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3848-L3849` → after: `L3848-L3849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3848-L3849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3848-L3849) · [Before (L3848-L3849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3848-L3849)

```diff
-           [Pu, Du] = (0, ru.v)(ru.m),
-           [Zu, Xu] = (0, ru.v)(ru.e),
+           [xr, nr] = (0, Pr.u)(Pr.p),
+           [Ur, Mr] = (0, Pr.u)(Pr.e),
```

#### 308. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3866` → after: `L3866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3866) · [Before (L3866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3866)

```diff
-         } = (0, JU.j)(["worldPanelHud"]), Eu = (0, Ke.l)(), fu = ii => {
+         } = (0, eB.j)(["worldPanelHud"]), pr = (0, Vk.m)(), ar = tt => {
```

#### 309. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3869` → after: `L3869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3869) · [Before (L3869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3869)

```diff
-         (0, Wi.h)("OpenReportMenu", (() => {
+         (0, Nt.e)("OpenReportMenu", (() => {
```

#### 310. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3871` → after: `L3871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3871) · [Before (L3871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3871)

```diff
-         })), (0, Wi.h)("OpenStoreFromCodeEditor", (() => {
+         })), (0, Nt.e)("OpenStoreFromCodeEditor", (() => {
```

#### 311. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3875-L3876` → after: `L3875-L3876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3875-L3876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3875-L3876) · [Before (L3875-L3876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3875-L3876)

```diff
-             ui = (0, ce.w)(Eu);
-           null === ii || "report" === ii && ("makeReport" === ui || "makeDiscordReport" === ui) || "store" === ii && Eu.some((ii => "page" === ii.kind)) || (ku.current = null, Eu.every((ii => "pause" === ii.kind)) ? Ri.h.dS("EditCodeBlock", {
+             rt = (0, Tk.A)(pr);
+           null === tt || "report" === tt && ("makeReport" === rt || "makeDiscordReport" === rt) || "store" === tt && pr.some((tt => "page" === tt.kind)) || (cr.current = null, pr.every((tt => "pause" === tt.kind)) ? St.g.Fx("EditCodeBlock", {
```

#### 312. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3879` → after: `L3879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3879) · [Before (L3879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3879)

```diff
-           }) : (0, EU.z)())
+           }) : (0, pB.t)())
```

#### 313. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3883` → after: `L3883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3883) · [Before (L3883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3883)

```diff
-           bi && ((0, ce.k)(Eu, mi.r.WORLD_CODE) ? oi ? Nu.current && (Nu.current = !1, ju.current = ie.current, Ri.h.dS("EditLobbyCode", {
+           et && ((0, Tk.j)(pr, gt.j.WORLD_CODE) ? Jt ? sr.current && (sr.current = !1, br.current = EB.current, St.g.Fx("EditLobbyCode", {
```

#### 314. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3885` → after: `L3885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3885) · [Before (L3885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3885)

```diff
-           })) : Nu.current = !0 : Nu.current && (Nu.current = !1, (0, EU.z)()))
+           })) : sr.current = !0 : sr.current && (sr.current = !1, (0, pB.t)()))
```

#### 315. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3893` → after: `L3893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3893) · [Before (L3893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3893)

```diff
-           return (0, Wi.h)("CodeEditorAiHelperShown", (ii => {
+           return (0, Nt.e)("CodeEditorAiHelperShown", (tt => {
```

#### 316. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3896` → after: `L3896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3896) · [Before (L3896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3896)

```diff
-             RR = ii, Ri.h.dS("CodeEditorAiHelperShown", ii)
+             SS = tt, St.g.Fx("CodeEditorAiHelperShown", tt)
```

#### 317. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3898-L3900` → after: `L3898-L3900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3898-L3900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3898-L3900) · [Before (L3898-L3900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3898-L3900)

```diff
-         }(), [cu, ou] = (0, ei.useState)(null), [Fu, xu] = (0, ei.useState)([]), [au, Au] = (0, ei.useState)(0), [Mu, bu] = (0, ei.useState)(0), [Ju, wu] = (0, ei.useState)(""), pu = (0, ei.useRef)(null), [Lu, Cu] = (0, ei.useState)(bi ? Je.g : null), iU = bi || null !== wi, uU = … [truncated]
-           [qi.g]: ""
-         }), [jU, NU] = (0, ei.useState)(void 0), yU = `${OU.gameNameWithVariation}/${OU.lobbyName}`;
+         }(), [Tr, ur] = (0, kt.useState)(null), [Jr, Ar] = (0, kt.useState)([]), [qr, zr] = (0, kt.useState)(0), [lr, or] = (0, kt.useState)(0), [er, Hr] = (0, kt.useState)(""), Ir = (0, kt.useRef)(null), [Gr, Rr] = (0, kt.useState)(et ? Hk.f : null), Er = et || null !== vt, tB = … [truncated]
+           [Ot.f]: ""
+         }), [bB, sB] = (0, kt.useState)(void 0), CB = `${XB.gameNameWithVariation}/${XB.lobbyName}`;
```

#### 318. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3909` → after: `L3909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3909) · [Before (L3909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3909)

```diff
-           ii.revision < FU.current.revision || (FU.current = ii, cU(ii), Wu(ii.startupError ? `Schematics could not load: ${ii.startupError}` : ""), null === (ui = De.current) || void 0 === ui || ui.onLobbyFilesChanged({
+           tt.revision < JB.current.revision || (JB.current = tt, TB(tt), Sr(tt.startupError ? `Schematics could not load: ${tt.startupError}` : ""), null === (rt = nk.current) || void 0 === rt || rt.onLobbyFilesChanged({
```

#### 319. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3911` → after: `L3911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3911) · [Before (L3911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3911)

```diff
-             ...(0, Fi.k)(ii.assets)
+             ...(0, At.j)(tt.assets)
```

#### 320. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3913) · [Before (L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3913)

```diff
-         }), []), [aU, AU] = (0, ei.useState)(qi.g), [MU, wU] = (0, ei.useState)(null), [BU, pU] = (0, ei.useState)(null), LU = (0, ei.useRef)(!1), CU = (0, ei.useRef)(null), ie = (0, ei.useRef)(aU);
+         }), []), [qB, zB] = (0, kt.useState)(Ot.f), [lB, HB] = (0, kt.useState)(null), [vB, IB] = (0, kt.useState)(null), GB = (0, kt.useRef)(!1), RB = (0, kt.useRef)(null), EB = (0, kt.useRef)(qB);
```

#### 321. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3926` → after: `L3926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3926) · [Before (L3926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3926)

```diff
-           Se = (0, iu.p)(),
+           dk = (0, Et.n)(),
```

#### 322. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3943-L3945` → after: `L3943-L3945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3943-L3945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3943-L3945) · [Before (L3943-L3945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3943-L3945)

```diff
-               kU: gi.c.Leave,
-               jU: (0, gi.t)(CU.current),
-               RS: !!ii || null
+               VB: jt.c.Leave,
+               TB: (0, jt.z)(RB.current),
+               Wx: !!tt || null
```

#### 323. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3954-L3955` → after: `L3954-L3955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3954-L3955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3954-L3955) · [Before (L3954-L3955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3954-L3955)

```diff
-               kU: gi.c.Join,
-               jU: (0, gi.t)(ui)
+               VB: jt.c.Join,
+               TB: (0, jt.z)(rt)
```

#### 324. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3969` → after: `L3969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3969) · [Before (L3969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3969)

```diff
-                   Pe.current = Pe.current.filter((ii => ii !== Ri)), Ui(new Error(`Timed out joining ${ii}`))
+                   xk.current = xk.current.filter((tt => tt !== St)), Bt(new Error(`Timed out joining ${tt}`))
```

#### 325. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3982` → after: `L3982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3982) · [Before (L3982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3982)

```diff
-               if (Date.now() - ei > Ui) throw new Error(`Timed out waiting for lobby path ${ii} present=${ui}`);
+               if (Date.now() - kt > Bt) throw new Error(`Timed out waiting for lobby path ${tt} present=${rt}`);
```

#### 326. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3988` → after: `L3988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3988) · [Before (L3988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3988)

```diff
-               Ui = qi.g in ui && qi.i in ui;
+               Bt = Ot.f in rt && Ot.h in rt;
```

#### 327. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3992` → after: `L3992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3992) · [Before (L3992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3992)

```diff
-                 const Ri = Ui && (0, ri.j)(ii) ? ii === qi.g ? qi.i : qi.g : null !== (ei = (0, ri.c)(ui)) && void 0 !== ei ? ei : qi.g;
+                 const St = Bt && (0, Pt.j)(tt) ? tt === Ot.f ? Ot.h : Ot.f : null !== (kt = (0, Pt.b)(rt)) && void 0 !== kt ? kt : Ot.f;
```

#### 328. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L3999-L4000` → after: `L3999-L4000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R3999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L3999-L4000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L3999-L4000) · [Before (L3999-L4000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L3999-L4000)

```diff
-                 kU: gi.c.DeleteFile,
-                 jU: (0, gi.t)({
+                 VB: jt.c.DeleteFile,
+                 TB: (0, jt.z)({
```

#### 329. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4004` → after: `L4004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4004) · [Before (L4004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4004)

```diff
-                 WS: ii
+                 Kx: tt
```

#### 330. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4013` → after: `L4013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4013) · [Before (L4013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4013)

```diff
-               ei = Ui && ui in Ui.files ? ui : "index.ts";
+               kt = Bt && rt in Bt.files ? rt : "index.ts";
```

#### 331. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4033` → after: `L4033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4033) · [Before (L4033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4033)

```diff
-               he(null !== (mi = (0, ri.c)(ii)) && void 0 !== mi ? mi : qi.g)
+               Ok(null !== (gt = (0, Pt.b)(tt)) && void 0 !== gt ? gt : Ot.f)
```

#### 332. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4037` → after: `L4037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4037) · [Before (L4037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4037)

```diff
-               ...(0, Fi.k)(FU.current.assets)
+               ...(0, At.j)(JB.current.assets)
```

#### 333. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4048` → after: `L4048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4048) · [Before (L4048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4048)

```diff
-               ...(0, Fi.k)(ui.assets)
+               ...(0, At.j)(rt.assets)
```

#### 334. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4057` → after: `L4057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4057) · [Before (L4057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4057)

```diff
-           He = oi && (0, Be.m)(Eu);
+           Fk = Jt && (0, Ik.j)(pr);
```

#### 335. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4076-L4078` → after: `L4076-L4078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4076-L4078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4076-L4078) · [Before (L4076-L4078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4076-L4078)

```diff
-             CU.current && ("lobby" === CU.current.kind && de.c.startRun(), li.gameBridge.send("sendCodeCollab", {
-               kU: gi.c.Submit,
-               jU: (0, gi.t)(CU.current),
+             RB.current && ("lobby" === RB.current.kind && Kk.f.startRun(), Lt.gameBridge.send("sendCodeCollab", {
+               VB: jt.c.Submit,
+               TB: (0, jt.z)(RB.current),
```

#### 336. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4080` → after: `L4080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4080) · [Before (L4080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4080)

```diff
-                 EU: "keepOpen"
+                 qB: "keepOpen"
```

#### 337. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4086` → after: `L4086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4086) · [Before (L4086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4086)

```diff
-             "exportButton" === eU && ((0, EU.e)("exportButton"), SU.current = !0), (0, Gi.f)(ii), PU.current = !0, Ve()
+             "exportButton" === BB && ((0, pB.e)("exportButton"), dB.current = !0), (0, Yt.h)(tt), xB.current = !0, yk()
```

#### 338. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4092-L4094` → after: `L4092-L4094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4092-L4094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4092-L4094) · [Before (L4092-L4094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4092-L4094)

```diff
-               kU: gi.c.ReloadAsVariation,
-               jU: (0, gi.t)(CU.current),
-               EU: ii
+               VB: jt.c.ReloadAsVariation,
+               TB: (0, jt.z)(RB.current),
+               qB: tt
```

#### 339. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4102-L4103` → after: `L4102-L4103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4102-L4103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4102-L4103) · [Before (L4102-L4103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4102-L4103)

```diff
-               kU: gi.c.SetEngine,
-               jU: (0, gi.t)({
+               VB: jt.c.SetEngine,
+               TB: (0, jt.z)({
```

#### 340. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4107` → after: `L4107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4107) · [Before (L4107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4107)

```diff
-               EU: ii
+               qB: tt
```

#### 341. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4115` → after: `L4115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4115) · [Before (L4115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4115)

```diff
-                   ei = (0, ji.o)(ii, Ui);
+                   kt = (0, bt.j)(tt, Bt);
```

#### 342. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4124` → after: `L4124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4124) · [Before (L4124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4124)

```diff
-         (0, Wi.h)("EditLobbyCode", (ii => {
+         (0, Nt.e)("EditLobbyCode", (tt => {
```

#### 343. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4131-L4133` → after: `L4131-L4133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4131-L4133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4131-L4133) · [Before (L4131-L4133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4131-L4133)

```diff
-             [qi.g]: ""
-           }), sU(null), AU(qi.g), wU(null), pU(null), me.current = null, le.current = null, null === (ui = De.current) || void 0 === ui || ui.stopContinuousSync(), (0, ce.k)(Ke.h.stack(), mi.r.WORLD_CODE) || xi(), eR(ei), Ye(qi.g))
-         })), (0, Wi.h)("EditCodeBlock", (ii => {
+             [Ot.f]: ""
+           }), ZB(null), zB(Ot.f), HB(null), IB(null), Nk.current = null, gk.current = null, null === (rt = nk.current) || void 0 === rt || rt.stopContinuousSync(), (0, Tk.j)(Vk.g.stack(), gt.j.WORLD_CODE) || qt(), kS(kt), fk(Ot.f))
+         })), (0, Nt.e)("EditCodeBlock", (tt => {
```

#### 344. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4142` → after: `L4142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4142) · [Before (L4142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4142)

```diff
-               Ji.current = "", wu(""), xi(), "codeEditor" === (null === (Ri = Ke.h.topDialog()) || void 0 === Ri ? void 0 : Ri.menu) && eR(ei);
+               Ht.current = "", Hr(""), qt(), "codeEditor" === (null === (St = Vk.g.topDialog()) || void 0 === St ? void 0 : St.menu) && kS(kt);
```

#### 345. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4147` → after: `L4147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4147) · [Before (L4147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4147)

```diff
-                 Wi = (0, gi.t)(ii);
+                 Nt = (0, jt.z)(tt);
```

#### 346. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4149-L4150` → after: `L4149-L4150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4149-L4150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4149-L4150) · [Before (L4149-L4150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4149-L4150)

```diff
-                 kU: gi.c.Join,
-                 jU: (0, gi.t)(ii)
+                 VB: jt.c.Join,
+                 TB: (0, jt.z)(tt)
```

#### 347. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4153-L4154` → after: `L4153-L4154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4153-L4154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4153-L4154) · [Before (L4153-L4154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4153-L4154)

```diff
-         })), (0, Wi.h)("codeCollabRejoin", (ii => {
-           const ui = CU.current ? (0, gi.t)(CU.current) : null;
+         })), (0, Nt.e)("codeCollabRejoin", (tt => {
+           const rt = RB.current ? (0, jt.z)(RB.current) : null;
```

#### 348. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4159` → after: `L4159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4159) · [Before (L4159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4159)

```diff
-             clientID: (0, Ki.d)()
+             clientID: (0, Tt.e)()
```

#### 349. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4161` → after: `L4161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4161) · [Before (L4161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4161)

```diff
-         })), (0, Wi.h)("codeCollab", (ii => {
+         })), (0, Nt.e)("codeCollab", (tt => {
```

#### 350. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4163-L4164` → after: `L4163-L4164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4163-L4164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4163-L4164) · [Before (L4163-L4164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4163-L4164)

```diff
-           const Ui = CU.current ? (0, gi.t)(CU.current) : null;
-           if (ii.type === gi.e.LobbyFilesChanged && bi) {
+           const Bt = RB.current ? (0, jt.z)(RB.current) : null;
+           if (tt.type === jt.g.LobbyFilesChanged && et) {
```

#### 351. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4173-L4174` → after: `L4173-L4174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4173-L4174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4173-L4174) · [Before (L4173-L4174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4173-L4174)

```diff
-           if (ii.type === gi.e.EngineSettings && bi) return void sU(Yu(ii.engineSettings));
-           const ei = ii.type === gi.e.Joined ? (0, gi.g)(ii.docKey) : null,
+           if (tt.type === jt.g.EngineSettings && et) return void ZB(fr(tt.engineSettings));
+           const kt = tt.type === jt.g.Joined ? (0, jt.i)(tt.docKey) : null,
```

#### 352. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4177` → after: `L4177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4177) · [Before (L4177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4177)

```diff
-             if (ii.type !== gi.e.ForceClose) {
+             if (tt.type !== jt.g.ForceClose) {
```

#### 353. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4179` → after: `L4179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4179) · [Before (L4179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4179)

```diff
-                 if (ii.type === gi.e.Joined) {
+                 if (tt.type === jt.g.Joined) {
```

#### 354. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4183` → after: `L4183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4183) · [Before (L4183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4183)

```diff
-                     Di = (0, Ki.d)(),
+                     Ut = (0, Tt.e)(),
```

#### 355. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4190` → after: `L4190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4190) · [Before (L4190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4190)

```diff
-                     Yi = null !== (mi = (0, gi.g)(ii.docKey)) && void 0 !== mi ? mi : CU.current;
+                     Kt = null !== (gt = (0, jt.i)(tt.docKey)) && void 0 !== gt ? gt : RB.current;
```

#### 356. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4203-L4204` → after: `L4203-L4204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4203-L4204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4203-L4204) · [Before (L4203-L4204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4203-L4204)

```diff
-                     const Ri = null !== (Ui = ui.code) && void 0 !== Ui ? Ui : "",
-                       Wi = null !== (ei = ui.collabVersion) && void 0 !== ei ? ei : 0;
+                     const St = null !== (Bt = rt.code) && void 0 !== Bt ? Bt : "",
+                       Nt = null !== (kt = rt.collabVersion) && void 0 !== kt ? kt : 0;
```

#### 357. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4242` → after: `L4242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4242) · [Before (L4242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4242)

```diff
-                   })) : (0, Pi.postJsonWithMetricsCookiesAndJsonResponse)(`${Xi}/code/get-code-block`, Si.Db["get-code-block"].toBuffer({
+                   })) : (0, nt.postJsonWithMetricsCookiesAndJsonResponse)(`${it}/code/get-code-block`, xt.xb["get-code-block"].toBuffer({
```

#### 358. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4251` → after: `L4251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4251) · [Before (L4251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4251)

```diff
-                 } else if (ii.type === gi.e.Presence) {
+                 } else if (tt.type === jt.g.Presence) {
```

#### 359. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4263` → after: `L4263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4263) · [Before (L4263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4263)

```diff
-               oi && bi && "keptOpen" === ii.updates && Ri.h.dS("CodeEditorKeepEdits");
+               Jt && et && "keptOpen" === tt.updates && St.g.Fx("CodeEditorKeepEdits");
```

#### 360. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4266` → after: `L4266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4266) · [Before (L4266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4266)

```diff
-               if (!bi || "close" === ii.updates) return (0, ye.i)(), void(oi && ai());
+               if (!et || "close" === tt.updates) return (0, Ck.h)(), void(Jt && zt());
```

#### 361. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4272` → after: `L4272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4272) · [Before (L4272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4272)

```diff
-                 ni = ki && (ji || ki.toPath in Ti || (0, ri.j)(ki.toPath)) ? ki.toPath : ie.current in Ti ? ie.current : null !== (li = (0, ri.c)(Ti)) && void 0 !== li ? li : qi.g;
+                 mt = ct && (bt || ct.toPath in ht || (0, Pt.j)(ct.toPath)) ? ct.toPath : EB.current in ht ? EB.current : null !== (Lt = (0, Pt.b)(ht)) && void 0 !== Lt ? Lt : Ot.f;
```

#### 362. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4275` → after: `L4275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4275) · [Before (L4275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4275)

```diff
-         })), (0, Wi.h)("WorldLinkedSchematic", (ii => {
+         })), (0, Nt.e)("WorldLinkedSchematic", (tt => {
```

#### 363. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4277-L4278` → after: `L4277-L4278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4277-L4278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4277-L4278) · [Before (L4277-L4278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4277-L4278)

```diff
-         })), (0, Wi.h)("refetchCode", (() => {
-           zi.featureFlags.canSeePlayerWrittenText && oi && LU.current && (uU || (ze(), bi ? Ri.h.dS("EditLobbyCode", {
+         })), (0, Nt.e)("refetchCode", (() => {
+           ft.featureFlags.canSeePlayerWrittenText && Jt && GB.current && (tB || (Wk(), et ? St.g.Fx("EditLobbyCode", {
```

#### 364. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4280` → after: `L4280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4280) · [Before (L4280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4280)

```diff
-           }) : Ri.h.dS("EditCodeBlock", {
+           }) : St.g.Fx("EditCodeBlock", {
```

#### 365. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4292` → after: `L4292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4292) · [Before (L4292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4292)

```diff
-           oi && uU && ("docsButton" === mU && Qu ? (0, EU.e)("docsButton") : mU && EU.h.includes(mU) && !Qu && (Ou(!0), Ku(!1)))
+           Jt && tB && ("docsButton" === NB && ir ? (0, pB.e)("docsButton") : NB && pB.f.includes(NB) && !ir && (Xr(!0), Vr(!1)))
```

#### 366. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4298` → after: `L4298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4298) · [Before (L4298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4298)

```diff
-           oi && uU && iU && ("aiHelperButton" === vU && yu ? (0, EU.e)("aiHelperButton") : vU && EU.c.includes(vU) && !yu && (Ku(!0), Ou(!1)))
+           Jt && tB && Er && ("aiHelperButton" === DB && Cr ? (0, pB.e)("aiHelperButton") : DB && pB.d.includes(DB) && !Cr && (Vr(!0), Xr(!1)))
```

#### 367. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4302-L4303` → after: `L4302-L4303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4302-L4303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4302-L4303) · [Before (L4302-L4303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4302-L4303)

```diff
-           return (0, EU.C)(ii, !0), () => {
-             (0, EU.C)(ii, !1)
+           return (0, pB.u)(tt, !0), () => {
+             (0, pB.u)(tt, !1)
```

#### 368. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4307` → after: `L4307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4307) · [Before (L4307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4307)

```diff
-             SU.current ? SU.current = !1 : (0, EU.z)()
+             dB.current ? dB.current = !1 : (0, pB.t)()
```

#### 369. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4310` → after: `L4310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4310) · [Before (L4310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4310)

```diff
-           (0, EU.G)("exportButton", !!UU)
+           (0, pB.y)("exportButton", !!rB)
```

#### 370. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4314-L4315` → after: `L4314-L4315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4314-L4315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4314-L4315) · [Before (L4314-L4315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4314-L4315)

```diff
-         } = (0, ti.H)(), ZR = !yu && au > Mu, XR = ZR ? Qi.N : Qi.C, QR = (0, ei.useCallback)(((ii, ui, Ui) => {
-           Ri.h.dS("CodeEditorGoToLine", {
+         } = (0, wt.B)(), MS = !Cr && qr > lr, iS = MS ? Wt.R : Wt.D, WS = (0, kt.useCallback)(((tt, rt, Bt) => {
+           St.g.Fx("CodeEditorGoToLine", {
```

#### 371. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4320` → after: `L4320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4320) · [Before (L4320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4320)

```diff
-         }), [bi, he]), zR = (0, ei.useMemo)((() => bi ? de.c : wi && je.forBlock(wi)), [bi, wi]), YR = (0, ei.useCallback)((() => {
+         }), [et, Ok]), fS = (0, kt.useMemo)((() => et ? Kk.f : vt && bk.forBlock(vt)), [et, vt]), KS = (0, kt.useCallback)((() => {
```

#### 372. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4322-L4323` → after: `L4322-L4323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4322-L4323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4322-L4323) · [Before (L4322-L4323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4322-L4323)

```diff
-           "codeBlock" === (null === ii || void 0 === ii ? void 0 : ii.kind) ? Ri.h.dS("codeCollabRun", {
-             docKey: (0, gi.t)(ii),
+           "codeBlock" === (null === tt || void 0 === tt ? void 0 : tt.kind) ? St.g.Fx("codeCollabRun", {
+             docKey: (0, jt.z)(tt),
```

#### 373. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4329` → after: `L4329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4329) · [Before (L4329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4329)

```diff
-           run: dR ? YR : null,
+           run: ZS ? KS : null,
```

#### 374. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4359` → after: `L4359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4359) · [Before (L4359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4359)

```diff
-             ...(0, Fi.k)(FU.current.assets)
+             ...(0, At.j)(JB.current.assets)
```

#### 375. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4389-L4390` → after: `L4389-L4390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4389-L4390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4389-L4390) · [Before (L4389-L4390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4389-L4390)

```diff
-               kU: gi.c.CreateFile,
-               jU: (0, gi.t)({
+               VB: jt.c.CreateFile,
+               TB: (0, jt.z)({
```

#### 376. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4394` → after: `L4394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4394) · [Before (L4394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4394)

```diff
-               WS: ii
+               Kx: tt
```

#### 377. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4398` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4398) · [Before (L4398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4398)

```diff
-             const Ui = (0, gi.t)({
+             const Bt = (0, jt.z)({
```

#### 378. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4406-L4409` → after: `L4406-L4409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4406-L4409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4406-L4409) · [Before (L4406-L4409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4406-L4409)

```diff
-               kU: gi.c.RenameFile,
-               jU: Ui,
-               WS: ii,
-               mS: ui
+               VB: jt.c.RenameFile,
+               TB: Bt,
+               Kx: tt,
+               Zx: rt
```

#### 379. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4433` → after: `L4433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4433) · [Before (L4433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4433)

```diff
-             return (0, iu.e)(ii, ui)
+             return (0, Et.f)(tt, rt)
```

#### 380. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4449` → after: `L4449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4449) · [Before (L4449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4449)

```diff
-             return void 0 !== ei && "codeBlock" === (null === Ri || void 0 === Ri ? void 0 : Ri.kind) && (!(null === (Ui = Xe.current) || void 0 === Ui || !Ui.call(Xe, (0, gi.t)(Ri), ei)) && (Ji.current = ei, wu(ei), !0))
+             return void 0 !== kt && "codeBlock" === (null === St || void 0 === St ? void 0 : St.kind) && (!(null === (Bt = Mk.current) || void 0 === Bt || !Bt.call(Mk, (0, jt.z)(St), kt)) && (Ht.current = kt, Hr(kt), !0))
```

#### 381. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4454-L4456` → after: `L4454-L4456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4454-L4456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4454-L4456) · [Before (L4454-L4456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4454-L4456)

```diff
-               const Ui = await UR(qi.g);
-               return !1 === Ui.canSeeCode ? null : null !== (ii = Ui.files) && void 0 !== ii ? ii : {
-                 [qi.g]: null !== (ui = Ui.code) && void 0 !== ui ? ui : ""
+               const Bt = await BS(Ot.f);
+               return !1 === Bt.canSeeCode ? null : null !== (tt = Bt.files) && void 0 !== tt ? tt : {
+                 [Ot.f]: null !== (rt = Bt.code) && void 0 !== rt ? rt : ""
```

#### 382. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4466` → after: `L4466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4466) · [Before (L4466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4466)

```diff
-             Ri.h.dS("CodeEditorGoToLine", {
+             St.g.Fx("CodeEditorGoToLine", {
```

#### 383. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4477-L4479` → after: `L4477-L4479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4477-L4479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4477-L4479) · [Before (L4477-L4479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4477-L4479)

```diff
-             const Ui = (0, zi.isTouchscreen)() ? "open World Code again" : `press ${null!==(ii=null===(ui=Yi.x.OpenCodeEditor)||void 0===ui?void 0:ui[0])&&void 0!==ii?ii:"F8"}`,
-               ei = bi ? `\ud83e\udd16 Try out your change, then ${Ui} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
-             Ri.h.dS("chat", {
+             const Bt = (0, ft.isTouchscreen)() ? "open World Code again" : `press ${null!==(tt=null===(rt=Kt.t.OpenCodeEditor)||void 0===rt?void 0:rt[0])&&void 0!==tt?tt:"F8"}`,
+               kt = et ? `\ud83e\udd16 Try out your change, then ${Bt} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
+             St.g.Fx("chat", {
```

#### 384. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4483` → after: `L4483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4483) · [Before (L4483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4483)

```diff
-                   color: ni.v.cyanUiText
+                   color: mt.w.cyanUiText
```

#### 385. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4493` → after: `L4493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4493) · [Before (L4493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4493)

```diff
-                 Ae(), Ri.h.dS("chat", {
+                 zk(), St.g.Fx("chat", {
```

#### 386. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4497` → after: `L4497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4497) · [Before (L4497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4497)

```diff
-                       color: ni.v.cyanUiText
+                       color: mt.w.cyanUiText
```

#### 387. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4505` → after: `L4505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4505) · [Before (L4505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4505)

```diff
-                 (0, QU.q)() || (bi ? Ri.h.dS("EditLobbyCode", {
+                 (0, iB.s)() || (et ? St.g.Fx("EditLobbyCode", {
```

#### 388. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4507` → after: `L4507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4507) · [Before (L4507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4507)

```diff
-                 }) : Ri.h.dS("EditCodeBlock", {
+                 }) : St.g.Fx("EditCodeBlock", {
```

#### 389. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4521` → after: `L4521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4521) · [Before (L4521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4521)

```diff
-             Ri.h.dS("WorldCodeAiDraft", {
+             St.g.Fx("WorldCodeAiDraft", {
```

#### 390. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4524` → after: `L4524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4524) · [Before (L4524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4524)

```diff
-             }), Ri.h.dS("EditLobbyCode", {
+             }), St.g.Fx("EditLobbyCode", {
```

#### 391. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4529` → after: `L4529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4529) · [Before (L4529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4529)

```diff
-             ii.codeBlock && !bi && VR.current(), ii.codeBlock ? Ri.h.dS("EditCodeBlock", {
+             tt.codeBlock && !et && FS.current(), tt.codeBlock ? St.g.Fx("EditCodeBlock", {
```

#### 392. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4532` → after: `L4532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4532) · [Before (L4532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4532)

```diff
-             }) : Ri.h.dS("EditLobbyCode", {
+             }) : St.g.Fx("EditLobbyCode", {
```

#### 393. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4536` → after: `L4536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4536) · [Before (L4536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4536)

```diff
-         (0, Wi.h)("WorldCodeAiDraft", (ii => {
+         (0, Nt.e)("WorldCodeAiDraft", (tt => {
```

#### 394. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4539-L4540` → after: `L4539-L4540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4539-L4540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4539-L4540) · [Before (L4539-L4540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4539-L4540)

```diff
-         const fR = !!uU && !!mU && EU.h.includes(mU),
-           NR = !!uU && !!vU && EU.c.includes(vU);
+         const sS = !!tB && !!NB && pB.f.includes(NB),
+           CS = !!tB && !!DB && pB.d.includes(DB);
```

#### 395. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4548` → after: `L4548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4548) · [Before (L4548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4548)

```diff
-             MS: KR,
+             Nn: TS,
```

#### 396. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4560` → after: `L4560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4560) · [Before (L4560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4560)

```diff
-               Ii.current = null, Gi((ii => "hidden" === ii ? ii : (0, Vu.d)() ? "hidden" : "shown"))
+               Dt.current = null, Yt((tt => "hidden" === tt ? tt : (0, yr.g)() ? "hidden" : "shown"))
```

#### 397. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4569` → after: `L4569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4569) · [Before (L4569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4569)

```diff
-             const Si = "hidden" !== li && (0, Vu.d)();
+             const xt = "hidden" !== Lt && (0, yr.g)();
```

#### 398. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4580` → after: `L4580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4580) · [Before (L4580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4580)

```diff
-               "hidden" === li ? (Gi("shown"), (0, Vu.d)() && mi()) : Gi("hidden")
+               "hidden" === Lt ? (Yt("shown"), (0, yr.g)() && gt()) : Yt("hidden")
```

#### 399. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4583` → after: `L4583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4583) · [Before (L4583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4583)

```diff
-               MS: li,
+               Nn: Lt,
```

#### 400. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4605` → after: `L4605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4605) · [Before (L4605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4605)

```diff
-         (0, Wi.h)("WorldCodeAiSelection", (ii => {
+         (0, Nt.e)("WorldCodeAiSelection", (tt => {
```

#### 401. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4611` → after: `L4611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4611) · [Before (L4611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4611)

```diff
-         (0, ei.useEffect)((() => de.c.subscribeErrors((ii => {
+         (0, kt.useEffect)((() => Kk.f.subscribeErrors((tt => {
```

#### 402. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4615` → after: `L4615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4615) · [Before (L4615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4615)

```diff
-           (bi || null !== pu.current) && (xu((ii => [...ii, ui].slice(-10))), Au((ii => ii + 1)), (0, ye.g)(ui))
+           (et || null !== Ir.current) && (Ar((tt => [...tt, rt].slice(-10))), zr((tt => tt + 1)), (0, Ck.e)(rt))
```

#### 403. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4627` → after: `L4627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4627) · [Before (L4627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4627)

```diff
-           oi || (null === (ii = De.current) || void 0 === ii || ii.stopContinuousSync(), ze(!1), PU.current && (PU.current = !1, (0, Ii.c)()))
+           Jt || (null === (tt = nk.current) || void 0 === tt || tt.stopContinuousSync(), Wk(!1), xB.current && (xB.current = !1, (0, Dt.e)()))
```

#### 404. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4648` → after: `L4648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4648) · [Before (L4648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4648)

```diff
-               middleScreenPopupContainerClassName: Ai.e
+               middleScreenPopupContainerClassName: lt.b
```

#### 405. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4660` → after: `L4660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4660) · [Before (L4660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4660)

```diff
-           uW = iW("worldView") && !(bi && null !== (0, ce.I)(Eu)),
+           rN = tN("worldView") && !(et && null !== (0, Tk.O)(pr)),
```

#### 406. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4674` → after: `L4674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4674) · [Before (L4674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4674)

```diff
-             unlock: bi ? xe : ae
+             unlock: et ? Ak : qk
```

#### 407. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4679` → after: `L4679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4679) · [Before (L4679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4679)

```diff
-               children: (0, Ni.jsx)(di.e, {})
+               children: (0, Ct.jsx)(Zt.c, {})
```

#### 408. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4690` → after: `L4690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4690) · [Before (L4690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4690)

```diff
-               children: (0, Ni.jsx)(di.e, {})
+               children: (0, Ct.jsx)(Zt.c, {})
```

#### 409. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4694-L4695` → after: `L4694-L4695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4694-L4695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4694-L4695) · [Before (L4694-L4695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4694-L4695)

```diff
-               chatKey: `${OU.gameNameWithVariation}/${OU.lobbyName}/aiHelper`,
-               historyKey: `${OU.gameNameWithVariation}/${OU.lobbyName}/${Lu.key}`,
+               chatKey: `${XB.gameNameWithVariation}/${XB.lobbyName}/aiHelper`,
+               historyKey: `${XB.gameNameWithVariation}/${XB.lobbyName}/${Gr.key}`,
```

#### 410. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4697` → after: `L4697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4697) · [Before (L4697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4697)

```diff
-               files: Lu.codeBlock ? gR : rU,
+               files: Gr.codeBlock ? PS : PB,
```

#### 411. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4703` → after: `L4703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4703) · [Before (L4703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4703)

```diff
-               applyFiles: Lu.codeBlock ? qR : TR,
+               applyFiles: Gr.codeBlock ? OS : hS,
```

#### 412. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4707-L4709` → after: `L4707-L4709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4707-L4709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4707-L4709) · [Before (L4707-L4709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4707-L4709)

```diff
-               goToLine: Lu.codeBlock ? rR : QR,
-               openWorldCode: Lu.codeBlock ? HR : void 0,
-               readWorldCode: Lu.codeBlock ? hR : void 0,
+               goToLine: Gr.codeBlock ? cS : WS,
+               openWorldCode: Gr.codeBlock ? pS : void 0,
+               readWorldCode: Gr.codeBlock ? jS : void 0,
```

#### 413. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4712` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4712) · [Before (L4712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4712)

```diff
-               openTarget: uU ? ER : void 0,
+               openTarget: tB ? aS : void 0,
```

#### 414. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4726` → after: `L4726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4726) · [Before (L4726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4726)

```diff
-             children: [(0, Ni.jsx)(VU.i, {
+             children: [(0, Ct.jsx)(yB.h, {
```

#### 415. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4730` → after: `L4730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4730) · [Before (L4730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4730)

```diff
-               children: (0, Ni.jsx)(HU.h, {
+               children: (0, Ct.jsx)(FB.i, {
```

#### 416. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4735` → after: `L4735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4735) · [Before (L4735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4735)

```diff
-                 children: (0, Ni.jsx)(Qi.j, {
+                 children: (0, Ct.jsx)(Wt.l, {
```

#### 417. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4748` → after: `L4748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4748) · [Before (L4748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4748)

```diff
-               MS: KR,
+               Nn: TS,
```

#### 418. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4755` → after: `L4755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4755) · [Before (L4755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4755)

```diff
-           SW = uU && (0, Ni.jsx)(VU.i, {
+           xN = tB && (0, Ct.jsx)(yB.h, {
```

#### 419. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4758` → after: `L4758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4758) · [Before (L4758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4758)

```diff
-             children: (0, Ni.jsx)(HU.h, {
+             children: (0, Ct.jsx)(FB.i, {
```

#### 420. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4763` → after: `L4763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4763) · [Before (L4763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4763)

```diff
-               children: (0, Ni.jsx)(Qi.e, {
+               children: (0, Ct.jsx)(Wt.g, {
```

#### 421. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4772` → after: `L4772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4772) · [Before (L4772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4772)

```diff
-                     middleScreenPopupContainerClassName: Ai.e
+                     middleScreenPopupContainerClassName: lt.b
```

#### 422. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4777` → after: `L4777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4777) · [Before (L4777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4777)

```diff
-                   children: (0, Ni.jsx)(Vi.e, {
+                   children: (0, Ct.jsx)(yt.b, {
```

#### 423. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4785` → after: `L4785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4785) · [Before (L4785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4785)

```diff
-             children: [(0, Ni.jsx)(HU.d, {
+             children: [(0, Ct.jsx)(FB.b, {
```

#### 424. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4790` → after: `L4790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4790) · [Before (L4790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4790)

```diff
-             }), (0, Ni.jsx)(HU.d, {
+             }), (0, Ct.jsx)(FB.b, {
```

#### 425. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4809` → after: `L4809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4809) · [Before (L4809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4809)

```diff
-               peers: null !== (ui = null === hU || void 0 === hU ? void 0 : hU.peers) && void 0 !== ui ? ui : []
+               peers: null !== (rt = null === OB || void 0 === OB ? void 0 : OB.peers) && void 0 !== rt ? rt : []
```

#### 426. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4851` → after: `L4851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4851) · [Before (L4851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4851)

```diff
-                       middleScreenPopupContainerClassName: Ai.e
+                       middleScreenPopupContainerClassName: lt.b
```

#### 427. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4858` → after: `L4858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4858) · [Before (L4858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4858)

```diff
-                   pluginNames: null !== tR && void 0 !== tR ? tR : WR,
+                   pluginNames: null !== wS && void 0 !== wS ? wS : NS,
```

#### 428. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4866-L4867` → after: `L4866-L4867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4866-L4867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4866-L4867) · [Before (L4866-L4867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4866-L4867)

```diff
-                       kU: gi.c.CreateFile,
-                       jU: (0, gi.t)({
+                       VB: jt.c.CreateFile,
+                       TB: (0, jt.z)({
```

#### 429. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4871` → after: `L4871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4871) · [Before (L4871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4871)

```diff
-                       WS: ii
+                       Kx: tt
```

#### 430. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4879-L4880` → after: `L4879-L4880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4879-L4880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4879-L4880) · [Before (L4879-L4880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4879-L4880)

```diff
-                       kU: gi.c.RenameFile,
-                       jU: (0, gi.t)({
+                       VB: jt.c.RenameFile,
+                       TB: (0, jt.z)({
```

#### 431. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4884-L4885` → after: `L4884-L4885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4884-L4885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4884-L4885) · [Before (L4884-L4885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4884-L4885)

```diff
-                       WS: ii,
-                       mS: ui
+                       Kx: tt,
+                       Zx: rt
```

#### 432. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4889` → after: `L4889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4889) · [Before (L4889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4889)

```diff
-                     const [Ui] = (0, ri.o)([ie.current], ii, ui);
+                     const [Bt] = (0, Pt.n)([EB.current], tt, rt);
```

#### 433. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4894-L4895` → after: `L4894-L4895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4894-L4895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4894-L4895) · [Before (L4894-L4895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4894-L4895)

```diff
-                       kU: gi.c.RenameFolder,
-                       jU: (0, gi.t)({
+                       VB: jt.c.RenameFolder,
+                       TB: (0, jt.z)({
```

#### 434. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4899-L4900` → after: `L4899-L4900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4899-L4900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4899-L4900) · [Before (L4899-L4900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4899-L4900)

```diff
-                       WS: ii,
-                       mS: ui
+                       Kx: tt,
+                       Zx: rt
```

#### 435. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4907` → after: `L4907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4907) · [Before (L4907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4907)

```diff
-                     children: (0, Ni.jsx)(di.e, {})
+                     children: (0, Ct.jsx)(Zt.c, {})
```

#### 436. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4912-L4913` → after: `L4912-L4913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4912-L4913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4912-L4913) · [Before (L4912-L4913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4912-L4913)

```diff
-                     files: bi ? rU : void 0,
-                     activePath: bi ? aU : void 0,
+                     files: et ? PB : void 0,
+                     activePath: et ? qB : void 0,
```

#### 437. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4942` → after: `L4942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4942) · [Before (L4942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4942)

```diff
-                 children: mu.message && (0, Ni.jsx)(Di.e, {
+                 children: Nr.message && (0, Ct.jsx)(Ut.d, {
```

#### 438. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4951` → after: `L4951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4951) · [Before (L4951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4951)

```diff
-               length: null !== (si = null === (fi = rU[aU]) || void 0 === fi ? void 0 : fi.length) && void 0 !== si ? si : 0,
+               length: null !== (Xt = null === (st = PB[qB]) || void 0 === st ? void 0 : st.length) && void 0 !== Xt ? Xt : 0,
```

#### 439. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4959` → after: `L4959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4959) · [Before (L4959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4959)

```diff
-               children: [(0, Ni.jsx)(VU.i, {
+               children: [(0, Ct.jsx)(yB.h, {
```

#### 440. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4962` → after: `L4962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4962) · [Before (L4962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4962)

```diff
-                 children: (0, Ni.jsx)(Qi.e, {
+                 children: (0, Ct.jsx)(Wt.g, {
```

#### 441. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4968` → after: `L4968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4968) · [Before (L4968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4968)

```diff
-                   children: (0, Ni.jsx)(Vi.e, {
+                   children: (0, Ct.jsx)(yt.b, {
```

#### 442. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4972` → after: `L4972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4972) · [Before (L4972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4972)

```diff
-               }), (0, Ni.jsx)(VU.i, {
+               }), (0, Ct.jsx)(yB.h, {
```

#### 443. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4975` → after: `L4975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4975) · [Before (L4975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4975)

```diff
-                 children: (0, Ni.jsx)(Qi.j, {
+                 children: (0, Ct.jsx)(Wt.l, {
```

#### 444. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4985` → after: `L4985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4985) · [Before (L4985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4985)

```diff
-                 children: [(0, Ni.jsx)(HU.h, {
+                 children: [(0, Ct.jsx)(FB.i, {
```

#### 445. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4992` → after: `L4992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L4992) · [Before (L4992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L4992)

```diff
-                   onPrevious: Qu && "welcome" === WU ? SR : void 0,
+                   onPrevious: ir && "welcome" === SB ? xS : void 0,
```

#### 446. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5016` → after: `L5016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5016) · [Before (L5016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5016)

```diff
-               }), iU && (0, Ni.jsx)(HU.h, {
+               }), Er && (0, Ct.jsx)(FB.i, {
```

#### 447. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5023` → after: `L5023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5023) · [Before (L5023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5023)

```diff
-                 onPrevious: yu && "welcome" === IU ? PR : void 0,
+                 onPrevious: Cr && "welcome" === YB ? nS : void 0,
```

#### 448. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5031` → after: `L5031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5031) · [Before (L5031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5031)

```diff
-               }), (0, Ni.jsx)(VU.i, {
+               }), (0, Ct.jsx)(yB.h, {
```

#### 449. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5034` → after: `L5034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5034) · [Before (L5034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5034)

```diff
-                 children: (0, Ni.jsx)(Qi.e, {
+                 children: (0, Ct.jsx)(Wt.g, {
```

#### 450. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5037` → after: `L5037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5037) · [Before (L5037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5037)

```diff
-                     Ri.h.dS("FormatCode")
+                     St.g.Fx("FormatCode")
```

#### 451. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5041` → after: `L5041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5041) · [Before (L5041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5041)

```diff
-               }), (0, Ni.jsx)(VU.i, {
+               }), (0, Ct.jsx)(yB.h, {
```

#### 452. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5044` → after: `L5044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5044) · [Before (L5044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5044)

```diff
-                 children: (0, Ni.jsx)(Qi.e, {
+                 children: (0, Ct.jsx)(Wt.g, {
```

#### 453. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5061` → after: `L5061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5061) · [Before (L5061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5061)

```diff
-               }), (0, Ni.jsx)(VU.i, {
+               }), (0, Ct.jsx)(yB.h, {
```

#### 454. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5064) · [Before (L5064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5064)

```diff
-                 children: (0, Ni.jsx)(Qi.e, {
+                 children: (0, Ct.jsx)(Wt.g, {
```

#### 455. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5071` → after: `L5071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5071) · [Before (L5071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5071)

```diff
-               }), !bi && (0, Ni.jsx)(VU.i, {
+               }), !et && (0, Ct.jsx)(yB.h, {
```

#### 456. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5075` → after: `L5075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5075) · [Before (L5075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5075)

```diff
-                 children: (0, Ni.jsx)(HU.h, {
+                 children: (0, Ct.jsx)(FB.i, {
```

#### 457. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5082` → after: `L5082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5082) · [Before (L5082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5082)

```diff
-                   children: (0, Ni.jsx)(Qi.C, {
+                   children: (0, Ct.jsx)(Wt.D, {
```

#### 458. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5085` → after: `L5085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5085) · [Before (L5085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5085)

```diff
-                       "worldCodeButton" === eU && ((0, EU.e)("worldCodeButton"), SU.current = !0), Ri.h.dS("EditLobbyCode", {
+                       "worldCodeButton" === BB && ((0, pB.e)("worldCodeButton"), dB.current = !0), St.g.Fx("EditLobbyCode", {
```

#### 459. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5092` → after: `L5092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5092) · [Before (L5092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5092)

```diff
-               }), (bi || ee || iU) && (0, Ni.jsx)(VU.i, {
+               }), (et || Bk || Er) && (0, Ct.jsx)(yB.h, {
```

#### 460. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5095` → after: `L5095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5095) · [Before (L5095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5095)

```diff
-                 children: (0, Ni.jsx)(Qi.e, {
+                 children: (0, Ct.jsx)(Wt.g, {
```

#### 461. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5100` → after: `L5100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5100) · [Before (L5100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5100)

```diff
-                   children: (0, Ni.jsx)(Vi.e, {
+                   children: (0, Ct.jsx)(yt.b, {
```

#### 462. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5105` → after: `L5105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5105) · [Before (L5105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5105)

```diff
-             }), zU && (0, Ni.jsx)(Hi.c, {
+             }), WB && (0, Ct.jsx)(Ft.b, {
```

#### 463. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5126` → after: `L5126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5126) · [Before (L5126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5126)

```diff
-         return bi ? oi && (0, Ni.jsxs)(oe.c, {
+         return et ? Jt && (0, Ct.jsxs)(uk.b, {
```

#### 464. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5130` → after: `L5130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5130) · [Before (L5130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5130)

```diff
-           children: [(0, Ni.jsx)(Fe.f, {
+           children: [(0, Ct.jsx)(Jk.h, {
```

#### 465. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5154` → after: `L5154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5154) · [Before (L5154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5154)

```diff
-               children: [SW, (0, Ni.jsx)(VU.i, {
+               children: [xN, (0, Ct.jsx)(yB.h, {
```

#### 466. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5161` → after: `L5161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5161) · [Before (L5161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5161)

```diff
-                   children: (0, Ni.jsx)(Qi.h, {
+                   children: (0, Ct.jsx)(Wt.k, {
```

#### 467. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5171` → after: `L5171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5171) · [Before (L5171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5171)

```diff
-   42538: (ii, ui, Ui) => {
+   42659: (tt, rt, Bt) => {
```

#### 468. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5174` → after: `L5174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5174) · [Before (L5174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5174)

```diff
-       d: () => vi
+       g: () => dt
```

#### 469. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5176-L5177` → after: `L5176-L5177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5176-L5177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5176-L5177) · [Before (L5176-L5177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5176-L5177)

```diff
-     var ei = Ui(80),
-       Ri = Ui(1320),
+     var kt = Bt(69),
+       St = Bt(1313),
```

#### 470. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5179-L5180` → after: `L5179-L5180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5179-L5180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5179-L5180) · [Before (L5179-L5180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5179-L5180)

```diff
-       mi = Ui(1939),
-       li = Ui(1366);
+       gt = Bt(1902),
+       Lt = Bt(1338);
```

#### 471. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5209` → after: `L5209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5209) · [Before (L5209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5209)

```diff
-         className: Wi()("ResizableSidePanel", ui && `ResizableSidePanel-${ui}`, Si, {
+         className: Nt()("ResizableSidePanel", rt && `ResizableSidePanel-${rt}`, xt, {
```

#### 472. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5215` → after: `L5215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5215) · [Before (L5215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5215)

```diff
-           [di ? "height" : "width"]: null !== Zi && void 0 !== Zi ? Zi : Ui
+           [Zt ? "height" : "width"]: null !== Mt && void 0 !== Mt ? Mt : Bt
```

#### 473. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5230` → after: `L5230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5230) · [Before (L5230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5230)

```diff
-                 "auto" === Ri || Ri.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${Ri} isn't a length, so it may be squeezed`);
+                 "auto" === St || St.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${St} isn't a length, so it may be squeezed`);
```

#### 474. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5253` → after: `L5253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5253) · [Before (L5253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5253)

```diff
-         }), vi && (0, li.jsx)(mi.h, {
+         }), dt && (0, Lt.jsx)(gt.k, {
```

#### 475. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5260` → after: `L5260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5260) · [Before (L5260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5260)

```diff
-   42552: (ii, ui, Ui) => {
+   42667: (tt, rt, Bt) => {
```

#### 476. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5262` → after: `L5262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5262) · [Before (L5262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5262)

```diff
-       d: () => Ri
+       b: () => St
```

#### 477. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5264` → after: `L5264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5264) · [Before (L5264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5264)

```diff
-     var ei = Ui(42476);
+     var kt = Bt(42586);
```

#### 478. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5272` → after: `L5272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5272) · [Before (L5272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5272)

```diff
-             ei = new RegExp(`(^|[^\\w$.])${Ui}\\s*\\(`),
+             kt = new RegExp(`(^|[^\\w$.])${Bt}\\s*\\(`),
```

#### 479. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5285` → after: `L5285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5285) · [Before (L5285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5285)

```diff
-       const Ui = ii.replace(ei.m, ""),
+       const Bt = tt.replace(kt.k, ""),
```

#### 480. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5303` → after: `L5303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5303) · [Before (L5303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5303)

```diff
-             when: `in ${ei[1]}`,
+             when: `in ${kt[1]}`,
```

#### 481. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5310` → after: `L5310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5310) · [Before (L5310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5310)

```diff
-         Gi = mi && ui ? ` ${mi}` : "",
+         Yt = gt && rt ? ` ${gt}` : "",
```

#### 482. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5314-L5315` → after: `L5314-L5315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5314-L5315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5314-L5315) · [Before (L5314-L5315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5314-L5315)

```diff
-         const ii = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (vi = null === (Si = Wi[0]) || void 0 === Si ? void 0 : Si.trim()) && void 0 !== vi ? vi : ""),
-           ui = null === (Pi = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (Di = null === (Zi = Wi[1]) || void 0 === Zi ? void 0 : Zi.trim()) && void 0 !== Di ? Di : "")) || void 0 === Pi ? void 0 : Pi[1],
+         const tt = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (dt = null === (xt = Nt[0]) || void 0 === xt ? void 0 : xt.trim()) && void 0 !== dt ? dt : ""),
+           rt = null === (nt = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (Ut = null === (Mt = Nt[1]) || void 0 === Mt ? void 0 : Mt.trim()) && void 0 !== Ut ? Ut : "")) || void 0 === nt ? void 0 : nt[1],
```

#### 483. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5318` → after: `L5318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5318) · [Before (L5318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5318)

```diff
-             return /^(a|an|the)\s/i.test(ui) || !/^[a-z]/i.test(ui) ? ui : `${/^[aeiou]/i.test(ui)?"an":"a"} ${ui}`
+             return /^(a|an|the)\s/i.test(rt) || !/^[a-z]/i.test(rt) ? rt : `${/^[aeiou]/i.test(rt)?"an":"a"} ${rt}`
```

#### 484. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5320` → after: `L5320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5320) · [Before (L5320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5320)

```diff
-         return Ui && null !== ii && void 0 !== ii && ii[3] ? `api.${Ii[1]} needs ${Ui}, but it got ${ii[3]}${Gi}.` : ii ? `api.${Ii[1]} couldn't use its ${Xi=Number(ii[1]),1===Xi?"first":2===Xi?"second":3===Xi?"third":4===Xi?"fourth":`#${Xi}`} argument${Gi}.${Ui?` It needs ${Ui}. … [truncated]
+         return Bt && null !== tt && void 0 !== tt && tt[3] ? `api.${Dt[1]} needs ${Bt}, but it got ${tt[3]}${Yt}.` : tt ? `api.${Dt[1]} couldn't use its ${it=Number(tt[1]),1===it?"first":2===it?"second":3===it?"third":4===it?"fourth":`#${it}`} argument${Yt}.${Bt?` It needs ${Bt}. … [truncated]
```

#### 485. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5324` → after: `L5324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5324) · [Before (L5324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5324)

```diff
-       if (Qi) return Qi[1] ? `${Qi[1]} isn't a function${Gi}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${Gi}. Check each name it calls is spelt exactly right.`;
+       if (Wt) return Wt[1] ? `${Wt[1]} isn't a function${Yt}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${Yt}. Check each name it calls is spelt exactly right.`;
```

#### 486. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5326` → after: `L5326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5326) · [Before (L5326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5326)

```diff
-       if (zi) return `${zi[1]} isn't defined${Gi}. Check the spelling, or create it before using it.`;
+       if (ft) return `${ft[1]} isn't defined${Yt}. Check the spelling, or create it before using it.`;
```

#### 487. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5330-L5331` → after: `L5330-L5331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5330-L5331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5330-L5331) · [Before (L5330-L5331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5330-L5331)

```diff
-         const ii = null !== (di = Yi[1]) && void 0 !== di ? di : Yi[3];
-         return `Your code tried to read${ii?` .${ii}`:" something"} from ${Yi[2]}${Gi}: a value it expected wasn't there.`
+         const tt = null !== (Zt = Kt[1]) && void 0 !== Zt ? Zt : Kt[3];
+         return `Your code tried to read${tt?` .${tt}`:" something"} from ${Kt[2]}${Yt}: a value it expected wasn't there.`
```

#### 488. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5336-L5337` → after: `L5336-L5337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5336-L5337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5336-L5337) · [Before (L5336-L5337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5336-L5337)

```diff
-         const ii = null !== (Oi = si[1]) && void 0 !== Oi ? Oi : si[3];
-         return `Your code tried to set ${ii?`.${ii}`:"something"} on ${si[2]}${Gi}: a value it expected wasn't there.`
+         const tt = null !== (Qt = Xt[1]) && void 0 !== Qt ? Qt : Xt[3];
+         return `Your code tried to set ${tt?`.${tt}`:"something"} on ${Xt[2]}${Yt}: a value it expected wasn't there.`
```

#### 489. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5346` → after: `L5346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5346) · [Before (L5346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5346)

```diff
-             thing: `the text "${ui}"`,
+             thing: `the text "${rt}"`,
```

#### 490. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5349` → after: `L5349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5349) · [Before (L5349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5349)

```diff
-             thing: `the value ${ui}`,
+             thing: `the value ${rt}`,
```

#### 491. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5352` → after: `L5352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5352) · [Before (L5352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5352)

```diff
-             thing: `the number ${ui}`,
+             thing: `the number ${rt}`,
```

#### 492. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5356` → after: `L5356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5356) · [Before (L5356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5356)

```diff
-         return `Your code tried to give ${ei} a .${ii}${Gi}, but ${Ri} can't hold anything.`
+         return `Your code tried to give ${kt} a .${tt}${Yt}, but ${St} can't hold anything.`
```

#### 493. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5358` → after: `L5358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/267.js#L5358) · [Before (L5358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/267.js#L5358)

```diff
-       return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(li) ? `A function kept calling itself and never stopped${Gi}.` : `Your code hit an error${Gi}: ${li.replace(/^\w*Error:\s*/,"")}`
+       return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(Lt) ? `A function kept calling itself and never stopped${Yt}.` : `Your code hit an error${Yt}: ${Lt.replace(/^\w*Error:\s*/,"")}`
```
