# Changed — Bundle Modifications Report (Part 043 / 140)

- **Updated at**: `2026-12-30T21:02 JST`
- **Part**: `43 / 140` (**432** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 042](part-042.md) · [Part 044 →](part-044.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/212.js` (damc28.c01b215b → sc9uua.5741bbec · continued)

- **File**: `bundles/bloxd.io/chunks/js/212.js` (356 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02)

#### 189. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2234` → after: `L2234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2234) · [Before (L2234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2234)

```diff
-         const dw = vw ? null === (ww = Iw.current) || void 0 === ww ? void 0 : ww.querySelector(`[data-hud-row="${vw}"]`) : null;
+         const Hm = Dm ? null === (mm = pm.current) || void 0 === mm ? void 0 : mm.querySelector(`[data-hud-row="${Dm}"]`) : null;
```

#### 190. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2247` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2247) · [Before (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2247)

```diff
-             ww - sw > kx ? ow() : Cx() ? Kw = null : null === Kw ? Kw = ww : ww - Kw >= lx && (ow(), function(ww) {
+             mm - dm > eU ? Am() : PU() ? xm = null : null === xm ? xm = mm : mm - xm >= TU && (Am(), function(mm) {
```

#### 191. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2269-L2271` → after: `L2269-L2271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2269-L2271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2269-L2271) · [Before (L2269-L2271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2269-L2271)

```diff
-         children: (0, uw.n)(Vw).filter((ww => xw.has(ww.id) && (Mw || !(0, Jw.V)(ww.id, Vw)))).map((xw => {
-           const sw = (0, Jw.H)(ow, xw.id),
-             Kw = (0, Jw.A)(ow, xw.id),
+         children: (0, Tm.r)(sm).filter((mm => Um.has(mm.id) && (Im || !(0, Xm.V)(mm.id, sm)))).map((Um => {
+           const dm = (0, Xm.I)(Am, Um.id),
+             xm = (0, Xm.t)(Am, Um.id),
```

#### 192. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2280` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2280) · [Before (L2280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2280)

```diff
-               Grandchild: (0, uw.m)(xw.id, Vw).length > 1
+               Grandchild: (0, Tm.n)(Um.id, sm).length > 1
```

#### 193. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2293` → after: `L2293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2293) · [Before (L2293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2293)

```diff
-                   children: [(0, uw.v)(xw.id, bw, dw, mw), 1 !== sw[2] && !Iw && (0, Nw.jsxs)(Nw.Fragment, {
+                   children: [(0, Tm.x)(Um.id, bm, Hm, am), 1 !== dm[2] && !pm && (0, Mm.jsxs)(Mm.Fragment, {
```

#### 194. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2312` → after: `L2312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2312) · [Before (L2312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2312)

```diff
-               }), (0, Jw.Z)(xw.id) && (0, Nw.jsx)(Rw, {
+               }), (0, Xm.X)(Um.id) && (0, Mm.jsx)(ym, {
```

#### 195. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2315` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2315) · [Before (L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2315)

```diff
-                 name: (0, uw.v)(xw.id, bw, dw, mw),
+                 name: (0, Tm.x)(Um.id, bm, Hm, am),
```

#### 196. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2317` → after: `L2317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2317) · [Before (L2317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2317)

```diff
-               }), !(0, Jw.Z)(xw.id) && (0, Nw.jsx)(lw, {
+               }), !(0, Xm.X)(Um.id) && (0, Mm.jsx)(Sm, {
```

#### 197. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2349` → after: `L2349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2349) · [Before (L2349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2349)

```diff
-     var ex = xw(7522);
+     var yU = Um(7532);
```

#### 198. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2352` → after: `L2352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2352) · [Before (L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2352)

```diff
-         const dw = Od.v * ("sides" === ww ? window.innerWidth : window.innerHeight);
+         const Hm = BH.t * ("sides" === mm ? window.innerWidth : window.innerHeight);
```

#### 199. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2361` → after: `L2361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2361) · [Before (L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2361)

```diff
-       Bx = ww => `${ww}px`;
+       fU = mm => `${mm}px`;
```

#### 200. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2371-L2372` → after: `L2371-L2372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2371-L2372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2371-L2372) · [Before (L2371-L2372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2371-L2372)

```diff
-       } = (0, sw.I)(), Ow = (0, Od.A)(null !== dw && void 0 !== dw ? dw : Xx, window.innerWidth, window.innerHeight, Zd(document).map(Math.round)), Ww = (0, Kw.useRef)(null !== dw && void 0 !== dw ? dw : Xx);
-       Ww.current = null !== dw && void 0 !== dw ? dw : Xx;
+       } = (0, dm.I)(), Bm = (0, BH.z)(null !== Hm && void 0 !== Hm ? Hm : OU, window.innerWidth, window.innerHeight, WH(document).map(Math.round)), Pm = (0, xm.useRef)(null !== Hm && void 0 !== Hm ? Hm : OU);
+       Pm.current = null !== Hm && void 0 !== Hm ? Hm : OU;
```

#### 201. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2375` → after: `L2375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2375) · [Before (L2375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2375)

```diff
-         return (0, Nw.jsx)(Dw.j, {
+         return (0, Mm.jsx)(km.f, {
```

#### 202. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2401` → after: `L2401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2401) · [Before (L2401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2401)

```diff
-           }), (0, Nw.jsx)(Cw.Y, {
+           }), (0, Mm.jsx)(Fm.X, {
```

#### 203. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2430` → after: `L2430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2430) · [Before (L2430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2430)

```diff
-       } = (0, sw.I)(), ow = (0, Jw.wb)(), {
+       } = (0, dm.I)(), Am = (0, Xm.rb)(), {
```

#### 204. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2432` → after: `L2432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2432) · [Before (L2432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2432)

```diff
-       } = (0, Hw.o)(["clientEscMenuOptions"]), Ow = (0, pw.j)(), Ww = vw.experimentalNewHud, Sw = ow.hudLayouts[Ow], [bw, mw] = (0, Kw.useState)(null), {
+       } = (0, hm.l)(["clientEscMenuOptions"]), Bm = (0, tm.j)(), Pm = Dm.experimentalNewHud, Lm = Am.hudLayouts[Bm], [bm, am] = (0, xm.useState)(null), {
```

#### 205. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2438` → after: `L2438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2438) · [Before (L2438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2438)

```diff
-         const [sw, ow] = (0, Kw.useState)((() => (0, Jw.eb)(xw).some((dw => void 0 !== ww.hudElements[dw] || ww.hudLocked.includes(dw))))), vw = (0, Kw.useCallback)((ww => {
+         const [dm, Am] = (0, xm.useState)((() => (0, Xm.bb)(Um).some((Hm => void 0 !== mm.hudElements[Hm] || mm.hudLocked.includes(Hm))))), Dm = (0, xm.useCallback)((mm => {
```

#### 206. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2448` → after: `L2448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2448) · [Before (L2448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2448)

```diff
-           dw((dw => [...new Set([...Object.keys(dw), ...Object.keys(ww)])].every((xw => dw[xw] === ww[xw])) ? dw : ww))
+           Hm((Hm => [...new Set([...Object.keys(Hm), ...Object.keys(mm)])].every((Um => Hm[Um] === mm[Um])) ? Hm : mm))
```

#### 207. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2454` → after: `L2454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2454) · [Before (L2454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2454)

```diff
-         Pw((ww => (null === ww || void 0 === ww ? void 0 : ww.size) === sw.length && sw.every((dw => ww.has(dw))) ? ww : new Set(sw)))
+         Km((mm => (null === mm || void 0 === mm ? void 0 : mm.size) === dm.length && dm.every((Hm => mm.has(Hm))) ? mm : new Set(dm)))
```

#### 208. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2457` → after: `L2457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2457) · [Before (L2457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2457)

```diff
-       } = (0, Hw.o)(["gameState"]), [iw] = (0, Kw.useState)((() => "inGame" === Uw ? (0, Hd.w)(document) : Hd.b)), aw = (0, Kw.useRef)(null), Aw = (0, ex.q)(vw.joystickMode), hw = vw.touchActionButtons, qw = (0, Kw.useMemo)((() => (0, Hd.t)(iw, hw)), [iw, hw]), rw = (0, Kw.useMem … [truncated]
+       } = (0, hm.l)(["gameState"]), [Cm] = (0, xm.useState)((() => "inGame" === Zm ? (0, hH.y)(document) : hH.d)), nm = (0, xm.useRef)(null), om = (0, yU.t)(Dm.joystickMode), Jm = Dm.touchActionButtons, um = (0, xm.useMemo)((() => (0, hH.u)(Cm, Jm)), [Cm, Jm]), em = (0, xm.useMem … [truncated]
```

#### 209. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2471` → after: `L2471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2471) · [Before (L2471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2471)

```diff
-             Ow((0, Jw.v)())
+             Bm((0, Xm.m)())
```

#### 210. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2476` → after: `L2476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2476) · [Before (L2476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2476)

```diff
-             Ow((0, Jw.v)()), ww() && (sw.current = (0, Jw.v)())
+             Bm((0, Xm.m)()), mm() && (dm.current = (0, Xm.m)())
```

#### 211. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2481` → after: `L2481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2481) · [Before (L2481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2481)

```diff
-               Ow((0, Jw.v)());
+               Bm((0, Xm.m)());
```

#### 212. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2483` → after: `L2483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2483) · [Before (L2483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2483)

```diff
-               vw(xw.current.length), ww && Ww((() => (0, Jw.pb)(ww)))
+               Dm(Um.current.length), mm && Pm((() => (0, Xm.lb)(mm)))
```

#### 213. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2496` → after: `L2496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2496) · [Before (L2496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2496)

```diff
-           const sw = (0, Jw.v)(),
+           const dm = (0, Xm.m)(),
```

#### 214. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2498` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2498) · [Before (L2498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2498)

```diff
-           return (0, Jw.pb)(null !== (dw = null === (xw = aw.current) || void 0 === xw ? void 0 : xw.keepLocks(sw, Kw)) && void 0 !== dw ? dw : Kw)
+           return (0, Xm.lb)(null !== (Hm = null === (Um = nm.current) || void 0 === Um ? void 0 : Um.keepLocks(dm, xm)) && void 0 !== Hm ? Hm : xm)
```

#### 215. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2500-L2501` → after: `L2500-L2501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2500-L2501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2500-L2501) · [Before (L2500-L2501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2500-L2501)

```diff
-         Zw = (ww, dw) => Fw((xw => (0, Jw.yb)(xw, Ow, ww, dw))),
-         Xw = ww => ("joystick" !== ww || Aw) && !(0, vd.z)(ww, Sw.hudElements[ww], Ww),
+         fm = (mm, Hm) => Om((Um => (0, Xm.tb)(Um, Bm, mm, Hm))),
+         Gm = mm => ("joystick" !== mm || om) && !(0, DH.v)(mm, Lm.hudElements[mm], Pm),
```

#### 216. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2503-L2505` → after: `L2503-L2505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2503-L2505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2503-L2505) · [Before (L2503-L2505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2503-L2505)

```diff
-         Lw = new Set((0, uw.n)(Ww).map((ww => ww.id)).filter((ww => {
-           const dw = Jw.B[ww].hiddenByDefault && !(0, Hd.l)(iw, ww);
-           return null === Iw || Iw.has(ww) || (0, Jw.A)(Sw.hudElements, ww) && !dw
+         Ym = new Set((0, Tm.r)(Pm).map((mm => mm.id)).filter((mm => {
+           const Hm = Xm.x[mm].hiddenByDefault && !(0, hH.o)(Cm, mm);
+           return null === pm || pm.has(mm) || (0, Xm.t)(Lm.hudElements, mm) && !Hm
```

#### 217. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2527` → after: `L2527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2527) · [Before (L2527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2527)

```diff
-               value: `size:${ww}`
+               value: `size:${mm}`
```

#### 218. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2535` → after: `L2535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2535) · [Before (L2535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2535)

```diff
-               value: `${dw?"hide":"show"}:${ww}`
+               value: `${Hm?"hide":"show"}:${mm}`
```

#### 219. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2541` → after: `L2541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2541) · [Before (L2541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2541)

```diff
-             } : Jw.c)
+             } : Xm.b)
```

#### 220. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2546` → after: `L2546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2546) · [Before (L2546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2546)

```diff
-             Fw((xw => (0, Jw.Ab)(xw, Ow, ww, dw)))
+             Om((Um => (0, Xm.xb)(Um, Bm, mm, Hm)))
```

#### 221. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2551` → after: `L2551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2551) · [Before (L2551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2551)

```diff
-               children: [(0, Nw.jsx)(jw.b, {
+               children: [(0, Mm.jsx)(zm.d, {
```

#### 222. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2554` → after: `L2554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2554) · [Before (L2554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2554)

```diff
-                 names: (0, uw.r)(nw, hw, xw, qw)
+                 names: (0, Tm.u)(Nm, Jm, Um, um)
```

#### 223. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2574` → after: `L2574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2574) · [Before (L2574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2574)

```diff
-             if (dw && (0, vd.z)(ww, Sw.hudElements[ww], Ww) && Bw(ww)) return xw("hudLayout:rowIconNote");
+             if (Hm && (0, DH.v)(mm, Lm.hudElements[mm], Pm) && wm(mm)) return Um("hudLayout:rowIconNote");
```

#### 224. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2576-L2577` → after: `L2576-L2577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2576-L2577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2576-L2577) · [Before (L2576-L2577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2576-L2577)

```diff
-             return dw && vw ? xw(vw) : (0, uw.w)(ww) && (0, Jw.A)(Sw.hudElements, ww) ? xw("hudLayout:inventoryHiddenNote", {
-               name: (0, uw.v)(ww, hw, xw, qw)
+             return Hm && Dm ? Um(Dm) : (0, Tm.y)(mm) && (0, Xm.t)(Lm.hudElements, mm) ? Um("hudLayout:inventoryHiddenNote", {
+               name: (0, Tm.x)(mm, Jm, Um, um)
```

#### 225. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2595` → after: `L2595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2595) · [Before (L2595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2595)

```diff
-             value: `move:${ww}`
+             value: `move:${mm}`
```

#### 226. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2613` → after: `L2613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2613) · [Before (L2613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2613)

```diff
-         closePopup: Qw ? zw : null,
+         closePopup: gm ? Em : null,
```

#### 227. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2631` → after: `L2631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2631) · [Before (L2631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2631)

```diff
-           }), (0, Nw.jsx)(Dw.j, {
+           }), (0, Mm.jsx)(km.f, {
```

#### 228. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2633` → after: `L2633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2633) · [Before (L2633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2633)

```diff
-             min: Jw.f,
+             min: Xm.c,
```

#### 229. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2637` → after: `L2637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2637) · [Before (L2637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2637)

```diff
-             format: ww => `${Math.round(100*ww)}%`,
+             format: mm => `${Math.round(100*mm)}%`,
```

#### 230. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2646` → after: `L2646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2646) · [Before (L2646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2646)

```diff
-               (0, Jw.jb)(ww), (0, Ew.reportAnalyticsClick)({
+               (0, Xm.gb)(mm), (0, qm.reportAnalyticsClick)({
```

#### 231. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2651` → after: `L2651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2651) · [Before (L2651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2651)

```diff
-           }), (0, Nw.jsx)(Dw.g, {
+           }), (0, Mm.jsx)(km.d, {
```

#### 232. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2653` → after: `L2653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2653) · [Before (L2653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2653)

```diff
-             options: Jw.O.map((ww => ({
+             options: Xm.N.map((mm => ({
```

#### 233. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2655` → after: `L2655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2655) · [Before (L2655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2655)

```diff
-               label: xw(`hudLayout:shape_${ww}`)
+               label: Um(`hudLayout:shape_${mm}`)
```

#### 234. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2673` → after: `L2673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2673) · [Before (L2673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2673)

```diff
-               Fw((dw => (0, Jw.Bb)(dw, Ow, ww)))
+               Om((Hm => (0, Xm.Ab)(Hm, Bm, mm)))
```

#### 235. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2679` → after: `L2679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2679) · [Before (L2679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2679)

```diff
-           }), (0, Nw.jsx)(Dw.d, {
+           }), (0, Mm.jsx)(km.c, {
```

#### 236. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2683` → after: `L2683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2683) · [Before (L2683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2683)

```diff
-               (0, Jw.nb)(ww)
+               (0, Xm.hb)(mm)
```

#### 237. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2686` → after: `L2686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2686) · [Before (L2686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2686)

```diff
-           }), (0, Nw.jsx)(Cw.P, {
+           }), (0, Mm.jsx)(Fm.N, {
```

#### 238. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2706` → after: `L2706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2706) · [Before (L2706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2706)

```diff
-       return (0, aw.createPortal)((0, Nw.jsx)(hw.c, {
+       return (0, nm.createPortal)((0, Mm.jsx)(Jm.e, {
```

#### 239. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2709` → after: `L2709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2709) · [Before (L2709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2709)

```diff
-         body: (0, Nw.jsx)(hw.j, {
+         body: (0, Mm.jsx)(Jm.m, {
```

#### 240. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2716` → after: `L2716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2716) · [Before (L2716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2716)

```diff
-               dw(), (0, Jw.db)()
+               Hm(), (0, Xm._)()
```

#### 241. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2724` → after: `L2724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2724) · [Before (L2724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2724)

```diff
-       }), (0, ix.d)())
+       }), (0, jU.e)())
```

#### 242. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2751` → after: `L2751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2751) · [Before (L2751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2751)

```diff
-           children: [(0, Nw.jsx)(Tw, {}), (0, Nw.jsx)(yw, {}), (0, Nw.jsx)(Vw.c, {}), (0, Nw.jsx)(iw, {})]
+           children: [(0, Mm.jsx)(jm, {}), (0, Mm.jsx)(Qm, {}), (0, Mm.jsx)(sm.d, {}), (0, Mm.jsx)(Cm, {})]
```

#### 243. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2755-L2757` → after: `L2755-L2757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2755-L2757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2755-L2757) · [Before (L2755-L2757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2755-L2757)

```diff
-     var os = xw(13539),
-       vs = xw(13536),
-       Os = xw(2456);
+     var dd = Um(13653),
+       xd = Um(13651),
+       Ad = Um(2317);
```

#### 244. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2762` → after: `L2762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2762) · [Before (L2762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2762)

```diff
-       } = (0, sw.I)(), dw = (0, os.g)(), xw = vs.g.filter((ww => void 0 !== dw[ww])).length;
+       } = (0, dm.I)(), Hm = (0, dd.k)(), Um = xd.f.filter((mm => void 0 !== Hm[mm])).length;
```

#### 245. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2768` → after: `L2768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2768) · [Before (L2768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2768)

```diff
-           children: [vs.g.map(((ww, xw) => (0, Nw.jsx)(Ss, {
+           children: [xd.f.map(((mm, Um) => (0, Mm.jsx)(Bd, {
```

#### 246. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2772` → after: `L2772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2772) · [Before (L2772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2772)

```diff
-           }, ww))), xw > 1 && (0, Nw.jsx)(Cw.P, {
+           }, mm))), Um > 1 && (0, Mm.jsx)(Fm.N, {
```

#### 247. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2774` → after: `L2774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2774) · [Before (L2774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2774)

```diff
-             onClick: os.d,
+             onClick: dd.f,
```

#### 248. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2789` → after: `L2789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2789) · [Before (L2789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2789)

```diff
-       } = (0, sw.I)(), Ow = vw(dw), Ww = null !== ow && void 0 !== ow ? ow : Ow, Hw = (0, Kw.useRef)(null);
+       } = (0, dm.I)(), Bm = Dm(Hm), Pm = null !== Am && void 0 !== Am ? Am : Bm, hm = (0, xm.useRef)(null);
```

#### 249. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2794` → after: `L2794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2794) · [Before (L2794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2794)

```diff
-           ww && (null !== (xw = (0, os.b)()[dw]) && void 0 !== xw ? xw : Ow) === Ww && (0, os.f)(dw, ww.value, Ow)
+           mm && (null !== (Um = (0, dd.e)()[Hm]) && void 0 !== Um ? Um : Bm) === Pm && (0, dd.j)(Hm, mm.value, Bm)
```

#### 250. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2796` → after: `L2796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2796) · [Before (L2796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2796)

```diff
-       }), [dw, Ow, Ww]), (0, Nw.jsxs)(Sw.e, {
+       }), [Hm, Bm, Pm]), (0, Mm.jsxs)(Lm.d, {
```

#### 251. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2805` → after: `L2805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2805) · [Before (L2805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2805)

```diff
-           maxLength: Sd.zc,
+           maxLength: LH.Dc,
```

#### 252. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2816` → after: `L2816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2816) · [Before (L2816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2816)

```diff
-             xw && ((0, os.f)(dw, xw.value, Ow), xw.value = null !== (ww = (0, os.b)()[dw]) && void 0 !== ww ? ww : Ow)
+             Um && ((0, dd.j)(Hm, Um.value, Bm), Um.value = null !== (mm = (0, dd.e)()[Hm]) && void 0 !== mm ? mm : Bm)
```

#### 253. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2818` → after: `L2818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2818) · [Before (L2818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2818)

```diff
-         }, Ww), (0, Nw.jsx)(Cw.Y, {
+         }, Pm), (0, Mm.jsx)(Fm.X, {
```

#### 254. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2825` → after: `L2825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2825) · [Before (L2825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2825)

```diff
-             (0, os.e)(dw)
+             (0, dd.i)(Hm)
```

#### 255. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2827` → after: `L2827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2827) · [Before (L2827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2827)

```diff
-           children: (0, Nw.jsx)(jw.b, {
+           children: (0, Mm.jsx)(zm.d, {
```

#### 256. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2833` → after: `L2833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2833) · [Before (L2833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2833)

```diff
-     var Cs = xw(7425);
+     var Pd = Um(7430);
```

#### 257. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2842` → after: `L2842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2842) · [Before (L2842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2842)

```diff
-       } = (0, Hw.o)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Ow = (0, Yw.l)("ezBridging"), Ww = (0, Yw.l)("ezTowering"), Sw = "inGame" !== vw || !0 === Ow, tw = "inGame" !== vw || !0 === Ww, [, Mw] = (0, Kw.useReducer)((ww => ww + 1), 0), Vw = (0, nw.d)(), [Iw, Pw … [truncated]
+       } = (0, hm.l)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Bm = (0, Rm.n)("ezBridging"), Pm = (0, Rm.n)("ezTowering"), Lm = "inGame" !== Dm || !0 === Bm, lm = "inGame" !== Dm || !0 === Pm, [, Im] = (0, xm.useReducer)((mm => mm + 1), 0), sm = (0, Nm.i)(), [pm, Km … [truncated]
```

#### 258. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2849` → after: `L2849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2849) · [Before (L2849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2849)

```diff
-           }), (0, Nw.jsx)(Cw.Y, {
+           }), (0, Mm.jsx)(Fm.X, {
```

#### 259. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2851` → after: `L2851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2851) · [Before (L2851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2851)

```diff
-               Hw.c.set({
+               hm.d.set({
```

#### 260. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2857` → after: `L2857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2857) · [Before (L2857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2857)

```diff
-         }), (0, bw.isTouchscreen)() && !(0, bw.isMobile)() && (0, Nw.jsx)(Dw.d, {
+         }), (0, bm.isTouchscreen)() && !(0, bm.isMobile)() && (0, Mm.jsx)(km.c, {
```

#### 261. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2861` → after: `L2861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2861) · [Before (L2861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2861)

```diff
-             (0, Cs.d)(ww), Pw(ww)
+             (0, Pd.b)(mm), Km(mm)
```

#### 262. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2863` → after: `L2863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2863) · [Before (L2863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2863)

```diff
-         }), dw && (0, Nw.jsx)(Ks, {}), "mouseOnly" !== (0, mw.d)() && (0, Nw.jsx)(Dw.j, {
+         }), Hm && (0, Mm.jsx)(Ud, {}), "mouseOnly" !== (0, am.c)() && (0, Mm.jsx)(km.f, {
```

#### 263. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2870` → after: `L2870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2870) · [Before (L2870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2870)

```diff
-             Hw.c.setClientEscMenuOptions({
+             hm.d.setClientEscMenuOptions({
```

#### 264. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2874` → after: `L2874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2874) · [Before (L2874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2874)

```diff
-         }), !(0, bw.isMobile)() && (0, Nw.jsx)(Dw.j, {
+         }), !(0, bm.isMobile)() && (0, Mm.jsx)(km.f, {
```

#### 265. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2881` → after: `L2881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2881) · [Before (L2881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2881)

```diff
-             Hw.c.setClientEscMenuOptions({
+             hm.d.setClientEscMenuOptions({
```

#### 266. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2887` → after: `L2887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2887) · [Before (L2887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2887)

```diff
-           children: [Sw && (0, Nw.jsx)(Dw.d, {
+           children: [Lm && (0, Mm.jsx)(km.c, {
```

#### 267. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2891` → after: `L2891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2891) · [Before (L2891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2891)

```diff
-               Hw.c.setClientEscMenuOptions({
+               hm.d.setClientEscMenuOptions({
```

#### 268. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2896` → after: `L2896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2896) · [Before (L2896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2896)

```diff
-           }), tw && (0, Nw.jsx)(Dw.d, {
+           }), lm && (0, Mm.jsx)(km.c, {
```

#### 269. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2900` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2900) · [Before (L2900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2900)

```diff
-               Hw.c.setClientEscMenuOptions({
+               hm.d.setClientEscMenuOptions({
```

#### 270. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2905` → after: `L2905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2905) · [Before (L2905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2905)

```diff
-           }), (0, Nw.jsx)(Dw.d, {
+           }), (0, Mm.jsx)(km.c, {
```

#### 271. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2909` → after: `L2909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2909) · [Before (L2909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2909)

```diff
-               Hw.c.setClientEscMenuOptions({
+               hm.d.setClientEscMenuOptions({
```

#### 272. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2913` → after: `L2913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2913) · [Before (L2913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2913)

```diff
-           }), (0, Nw.jsx)(Dw.d, {
+           }), (0, Mm.jsx)(km.c, {
```

#### 273. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2917` → after: `L2917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2917) · [Before (L2917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2917)

```diff
-               Hw.c.setClientEscMenuOptions({
+               hm.d.setClientEscMenuOptions({
```

#### 274. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2922` → after: `L2922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2922) · [Before (L2922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2922)

```diff
-           }), (0, Nw.jsx)(Dw.d, {
+           }), (0, Mm.jsx)(km.c, {
```

#### 275. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2926` → after: `L2926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2926) · [Before (L2926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2926)

```diff
-               Hw.c.setClientEscMenuOptions({
+               hm.d.setClientEscMenuOptions({
```

#### 276. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2937` → after: `L2937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2937) · [Before (L2937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2937)

```diff
-           }), ow.f.map((dw => (0, Nw.jsx)(bs, {
+           }), Am.g.map((Hm => (0, Mm.jsx)(Fd, {
```

#### 277. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2939` → after: `L2939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2939) · [Before (L2939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2939)

```diff
-             defaultOpen: ow.h.has(dw.id),
+             defaultOpen: Am.i.has(Hm.id),
```

#### 278. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2946` → after: `L2946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2946) · [Before (L2946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2946)

```diff
-           }, dw.name.translationKey))), (0, Nw.jsx)(Cw.P, {
+           }, Hm.name.translationKey))), (0, Mm.jsx)(Fm.N, {
```

#### 279. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2949` → after: `L2949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2949) · [Before (L2949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2949)

```diff
-               (0, ow.H)(), Mw()
+               (0, Am.K)(), Im()
```

#### 280. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2997` → after: `L2997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L2997) · [Before (L2997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L2997)

```diff
-       } = (0, sw.I)(), mw = (0, Mw.e)(dw), [Dw, Yw] = (0, Kw.useState)(!1), [nw, Vw] = (0, Kw.useState)("controls:clickToEnterNewBinding"), [Iw, Pw] = (0, Kw.useState)(null), [yw, Ew] = (0, Kw.useState)(null), fw = (0, Kw.useRef)(null);
+       } = (0, dm.I)(), am = (0, Im.d)(Hm), [km, Rm] = (0, xm.useState)(!1), [Nm, sm] = (0, xm.useState)("controls:clickToEnterNewBinding"), [pm, Km] = (0, xm.useState)(null), [Qm, qm] = (0, xm.useState)(null), cm = (0, xm.useRef)(null);
```

#### 281. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3001` → after: `L3001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3001) · [Before (L3001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3001)

```diff
-       const Jw = ow.v[dw].filter((ww => vw.k[ww]));
+       const Xm = Am.A[Hm].filter((mm => Dm.e[mm]));
```

#### 282. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3006` → after: `L3006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3006) · [Before (L3006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3006)

```diff
-           return null !== (dw = null === (xw = ow.f.find((dw => dw.id === ww))) || void 0 === xw ? void 0 : xw.actions) && void 0 !== dw ? dw : []
+           return null !== (Hm = null === (Um = Am.g.find((Hm => Hm.id === mm))) || void 0 === Um ? void 0 : Um.actions) && void 0 !== Hm ? Hm : []
```

#### 283. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3010-L3011` → after: `L3010-L3011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3010-L3011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3010-L3011) · [Before (L3010-L3011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3010-L3011)

```diff
-         const ww = ow.v[sw];
-         for (const dw of ww) Jw.includes(dw) && Tw.push(bw(ow.x[sw].translationKey, ow.x[sw].params))
+         const mm = Am.A[dm];
+         for (const Hm of mm) Xm.includes(Hm) && jm.push(bm(Am.E[dm].translationKey, Am.E[dm].params))
```

#### 284. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3018` → after: `L3018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3018) · [Before (L3018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3018)

```diff
-       return (0, Nw.jsxs)(Sw.e, {
+       return (0, Mm.jsxs)(Lm.d, {
```

#### 285. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3028` → after: `L3028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3028) · [Before (L3028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3028)

```diff
-             children: [bw(ow.x[dw].translationKey, ow.x[dw].params), Hw && mw && (0, Nw.jsx)(tw.d, {
+             children: [bm(Am.E[Hm].translationKey, Am.E[Hm].params), hm && am && (0, Mm.jsx)(lm.b, {
```

#### 286. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3039` → after: `L3039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3039) · [Before (L3039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3039)

```diff
-                   children: (0, ow.l)(ww)
+                   children: (0, Am.m)(mm)
```

#### 287. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3044` → after: `L3044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3044) · [Before (L3044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3044)

```diff
-                     const sw = (0, ow.B)(dw, ww);
+                     const dm = (0, Am.F)(Hm, mm);
```

#### 288. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3066` → after: `L3066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3066) · [Before (L3066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3066)

```diff
-                   children: Iw ? (0, ow.l)(Iw) : (0, Nw.jsx)("div", {
+                   children: pm ? (0, Am.m)(pm) : (0, Mm.jsx)("div", {
```

#### 289. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3078` → after: `L3078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3078) · [Before (L3078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3078)

```diff
-                     vw.e.includes(dw) ? (Ew(null), Pw(dw)) : (Ew("controls:keyIsReserved"), Pw(null)), ww.preventDefault(), ww.stopPropagation()
+                     Dm.c.includes(Hm) ? (qm(null), Km(Hm)) : (qm("controls:keyIsReserved"), Km(null)), mm.preventDefault(), mm.stopPropagation()
```

#### 290. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3082` → after: `L3082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3082) · [Before (L3082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3082)

```diff
-                     document.activeElement && document.activeElement.id === aw() ? vw.e.includes(dw) ? (Ew(null), Pw(dw)) : (Ew("controls:keyIsReserved"), Pw(null)) : Vw("controls:enterNewBinding"), ww.stopPropagation()
+                     document.activeElement && document.activeElement.id === nm() ? Dm.c.includes(Hm) ? (qm(null), Km(Hm)) : (qm("controls:keyIsReserved"), Km(null)) : sm("controls:enterNewBinding"), mm.stopPropagation()
```

#### 291. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3088` → after: `L3088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3088) · [Before (L3088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3088)

```diff
-               }), (0, Nw.jsx)(Cw.f, {
+               }), (0, Mm.jsx)(Fm.d, {
```

#### 292. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3118` → after: `L3118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3118) · [Before (L3118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3118)

```diff
-   13689: (ww, dw, xw) => {
+   13813: (mm, Hm, Um) => {
```

#### 293. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3122-L3124` → after: `L3122-L3124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3122-L3124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3122-L3124) · [Before (L3122-L3124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3122-L3124)

```diff
-     var sw = xw(66),
-       Kw = xw(1943),
-       ow = xw(1446);
+     var dm = Um(50),
+       xm = Um(1844),
+       Am = Um(1361);
```

#### 294. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3139` → after: `L3139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3139) · [Before (L3139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3139)

```diff
-         children: [(0, ow.jsx)(Kw.b, {
+         children: [(0, Am.jsx)(xm.d, {
```

#### 295. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3158` → after: `L3158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3158) · [Before (L3158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3158)

```diff
-   13695: (ww, dw, xw) => {
+   13816: (mm, Hm, Um) => {
```

#### 296. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3160` → after: `L3160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3160) · [Before (L3160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3160)

```diff
-       e: () => vw
+       b: () => Dm
```

#### 297. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3162` → after: `L3162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3162) · [Before (L3162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3162)

```diff
-     var sw = xw(1412),
+     var dm = Um(1319),
```

#### 298. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3164` → after: `L3164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3164) · [Before (L3164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3164)

```diff
-       ow = xw(1446);
+       Am = Um(1361);
```

#### 299. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3221` → after: `L3221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3221) · [Before (L3221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3221)

```diff
-   11044: (ww, dw, xw) => {
+   11135: (mm, Hm, Um) => {
```

#### 300. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3224-L3226` → after: `L3225-L3226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3225-L3226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3225-L3226) · [Before (L3224-L3226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3224-L3226)

```diff
-       g: () => yw,
-       j: () => nw,
-       n: () => Pw
+       f: () => Nm,
+       i: () => Km
```

#### 301. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3228-L3233` → after: `L3228-L3233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3228-L3233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3228-L3233) · [Before (L3228-L3233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3228-L3233)

```diff
-     var sw = xw(66),
-       Kw = xw(11049),
-       ow = xw(7419),
-       vw = xw(1912),
-       Ow = xw(5756),
-       Ww = xw(1412),
+     var dm = Um(50),
+       xm = Um(11142),
+       Am = Um(7428),
+       Dm = Um(1822),
+       Bm = Um(5755),
+       Pm = Um(1319),
```

#### 302. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3236-L3241` → after: `L3236-L3241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3236-L3241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3236-L3241) · [Before (L3236-L3241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3236-L3241)

```diff
-       Hw = xw(2303),
-       bw = xw(1897),
-       mw = xw(2579),
-       Dw = xw(11041),
-       Yw = xw(11070),
-       tw = xw(1446);
+       hm = Um(2179),
+       bm = Um(1814),
+       am = Um(2438),
+       km = Um(11131),
+       Rm = Um(11155),
+       lm = Um(1361);
```

#### 303. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3267` → after: `L3267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3267) · [Before (L3267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3267)

```diff
-             children: (0, tw.jsx)(ow.e, {
+             children: (0, lm.jsx)(Am.b, {
```

#### 304. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3277` → after: `L3277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3277) · [Before (L3277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3277)

```diff
-               children: (0, tw.jsx)(vw.e, {
+               children: (0, lm.jsx)(Dm.c, {
```

#### 305. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3321` → after: `L3321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3321) · [Before (L3321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3321)

```diff
-         aw = Uw && nw && (!Vw || pw) ? nw : Iw,
+         nm = Zm && Nm && (!sm || tm) ? Nm : pm,
```

#### 306. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3324` → after: `L3324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3324) · [Before (L3324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3324)

```diff
-           children: [`${dw}: ${bw?bw(Ew):Ew}`, Cw && (0, tw.jsx)(vw.e, {
+           children: [`${Hm}: ${bm?bm(qm):qm}`, Fm && (0, lm.jsx)(Dm.c, {
```

#### 307. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3368` → after: `L3368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3368) · [Before (L3368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3368)

```diff
-       return (null !== (dw = String(ww).split(".")[1]) && void 0 !== dw ? dw : "").length
+       return (null !== (Hm = String(mm).split(".")[1]) && void 0 !== Hm ? Hm : "").length
```

#### 308. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3394` → after: `L3394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3394) · [Before (L3394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3394)

```diff
-         const sw = null !== (ww = null === (dw = Ew.current) || void 0 === dw ? void 0 : dw.querySelector(".rangeslider")) && void 0 !== ww ? ww : null;
+         const dm = null !== (mm = null === (Hm = qm.current) || void 0 === Hm ? void 0 : Hm.querySelector(".rangeslider")) && void 0 !== mm ? mm : null;
```

#### 309. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3444` → after: `L3444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3444) · [Before (L3444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3444)

```diff
-       return (0, Dw.e)(fw, {
+       return (0, km.f)(cm, {
```

#### 310. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3447` → after: `L3447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3447) · [Before (L3447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3447)

```diff
-           const sw = null !== Pw && void 0 !== Pw ? Pw : Math.max(vw, Math.round((ow - xw) / 20 / vw) * vw),
+           const dm = null !== Km && void 0 !== Km ? Km : Math.max(Dm, Math.round((Am - Um) / 20 / Dm) * Dm),
```

#### 311. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3453` → after: `L3453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3453) · [Before (L3453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3453)

```diff
-           const sw = pw(xw + (Sw ? 1 - ww : ww) * (ow - xw));
+           const dm = tm(Um + (Lm ? 1 - mm : mm) * (Am - Um));
```

#### 312. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3464-L3465` → after: `L3464-L3465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3464-L3465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3464-L3465) · [Before (L3464-L3465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3464-L3465)

```diff
-         ...Yw.c,
-         children: (0, tw.jsx)(Kw.e, {
+         ...Rm.e,
+         children: (0, lm.jsx)(xm.b, {
```

#### 313. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3502` → after: `L3502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3502) · [Before (L3502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3502)

```diff
-         padStartsOn: "inGame" !== Cw.c.get("gameState") || (0, Hw.q)() ? "confirm" : "cancel"
+         padStartsOn: "inGame" !== Fm.d.get("gameState") || (0, hm.o)() ? "confirm" : "cancel"
```

#### 314. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3520` → after: `L3520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3520) · [Before (L3520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3520)

```diff
-           children: [dw, ow && (0, tw.jsx)(vw.e, {
+           children: [Hm, Am && (0, lm.jsx)(Dm.c, {
```

#### 315. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3524` → after: `L3524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3524) · [Before (L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3524)

```diff
-         }), (0, tw.jsx)(Ow.b, {
+         }), (0, lm.jsx)(Bm.e, {
```

#### 316. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3536` → after: `L3536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3536) · [Before (L3536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3536)

```diff
-   13431: (ww, dw, xw) => {
+   13539: (mm, Hm, Um) => {
```

#### 317. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3538-L3539` → after: `L3538-L3539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3538-L3539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3538-L3539) · [Before (L3538-L3539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3538-L3539)

```diff
-       b: () => Mw,
-       e: () => tw,
+       c: () => Im,
+       g: () => lm,
```

#### 318. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3542` → after: `L3542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3542) · [Before (L3542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3542)

```diff
-       n: () => Vw,
+       m: () => sm,
```

#### 319. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3545-L3546` → after: `L3545-L3546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3545-L3546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3545-L3546) · [Before (L3545-L3546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3545-L3546)

```diff
-     var sw = xw(2428),
-       Kw = xw(7539);
+     var dm = Um(2297),
+       xm = Um(7555);
```

#### 320. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3560` → after: `L3560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3560) · [Before (L3560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3560)

```diff
-       Cw = ww => !(!(0, Kw.d)(ww) || ww.isContentEditable || ww.hasAttribute("data-pad-no-osk")) && (ww instanceof HTMLTextAreaElement || ww instanceof HTMLInputElement && Sw.includes(ww.type)),
+       Fm = mm => !(!(0, xm.f)(mm) || mm.isContentEditable || mm.hasAttribute("data-pad-no-osk")) && (mm instanceof HTMLTextAreaElement || mm instanceof HTMLInputElement && Lm.includes(mm.type)),
```

#### 321. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3569-L3570` → after: `L3569-L3570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3569-L3570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3569-L3570) · [Before (L3569-L3570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3569-L3570)

```diff
-           start: null !== (dw = ww.selectionStart) && void 0 !== dw ? dw : sw.length,
-           end: null !== (xw = ww.selectionEnd) && void 0 !== xw ? xw : sw.length
+           start: null !== (Hm = mm.selectionStart) && void 0 !== Hm ? Hm : dm.length,
+           end: null !== (Um = mm.selectionEnd) && void 0 !== Um ? Um : dm.length
```

#### 322. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3576` → after: `L3576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3576) · [Before (L3576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3576)

```diff
-         Object.getOwnPropertyDescriptor(Kw, "value").set.call(ww, dw.value), Hw(ww) && ww.setSelectionRange(dw.start, dw.end), (0, sw.e)(ww, new InputEvent("input", {
+         Object.getOwnPropertyDescriptor(xm, "value").set.call(mm, Hm.value), hm(mm) && mm.setSelectionRange(Hm.start, Hm.end), (0, dm.h)(mm, new InputEvent("input", {
```

#### 323. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3582` → after: `L3582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3582) · [Before (L3582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3582)

```diff
-     const Yw = (ww, dw) => !!document.execCommand(ww, !1, dw) || (Dw || (Dw = !0, console.warn(`execCommand("${ww}") failed; the on-screen keyboard is setting the value directly`)), !1),
+     const Rm = (mm, Hm) => !!document.execCommand(mm, !1, Hm) || (km || (km = !0, console.warn(`execCommand("${mm}") failed; the on-screen keyboard is setting the value directly`)), !1),
```

#### 324. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3618` → after: `L3618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3618) · [Before (L3618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3618)

```diff
-   13647: (ww, dw, xw) => {
+   13760: (mm, Hm, Um) => {
```

#### 325. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3621` → after: `L3621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3621) · [Before (L3621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3621)

```diff
-       f: () => ow,
+       h: () => Am,
```

#### 326. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3623` → after: `L3623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3623) · [Before (L3623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3623)

```diff
-       n: () => Kw,
+       l: () => xm,
```

#### 327. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3626` → after: `L3626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3626) · [Before (L3626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3626)

```diff
-     var sw = xw(2858);
+     var dm = Um(2734);
```

#### 328. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3628` → after: `L3628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3628) · [Before (L3628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3628)

```diff
-       ow = ww => sw.p.includes(ww),
+       Am = mm => dm.y.includes(mm),
```

#### 329. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3633-L3634` → after: `L3633-L3634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3633-L3634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3633-L3634) · [Before (L3633-L3634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3633-L3634)

```diff
-           Sw = null !== dw && ww.includes(dw) ? dw : null;
-         return null !== Sw && !ow(Sw) && xw(Sw) ? Sw : null !== (sw = null !== (Kw = null !== (vw = null !== (Ow = Ww.find(xw)) && void 0 !== Ow ? Ow : Ww[0]) && void 0 !== vw ? vw : Sw) && void 0 !== Kw ? Kw : ww[0]) && void 0 !== sw ? sw : null
+           Lm = null !== Hm && mm.includes(Hm) ? Hm : null;
+         return null !== Lm && !Am(Lm) && Um(Lm) ? Lm : null !== (dm = null !== (xm = null !== (Dm = null !== (Bm = Pm.find(Um)) && void 0 !== Bm ? Bm : Pm[0]) && void 0 !== Dm ? Dm : Lm) && void 0 !== xm ? xm : mm[0]) && void 0 !== dm ? dm : null
```

#### 330. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3638` → after: `L3638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3638) · [Before (L3638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3638)

```diff
-   13666: (ww, dw, xw) => {
+   13778: (mm, Hm, Um) => {
```

#### 331. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3640-L3641` → after: `L3640-L3641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3640-L3641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3640-L3641) · [Before (L3640-L3641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3640-L3641)

```diff
-       c: () => Sw,
-       d: () => Cw
+       e: () => Lm,
+       i: () => Fm
```

#### 332. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3643-L3648` → after: `L3643-L3648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3643-L3648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3643-L3648) · [Before (L3643-L3648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3643-L3648)

```diff
-     var sw = xw(66),
-       Kw = xw(2038),
-       ow = xw(2823),
-       vw = xw(1985),
-       Ow = xw(2013),
-       Ww = xw(1446);
+     var dm = Um(50),
+       xm = Um(1934),
+       Am = Um(2699),
+       Dm = Um(1882),
+       Bm = Um(1913),
+       Pm = Um(1361);
```

#### 333. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3650` → after: `L3650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3650) · [Before (L3650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3650)

```diff
-         const ww = (0, vw.x)();
+         const mm = (0, Dm.r)();
```

#### 334. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3652` → after: `L3652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3652) · [Before (L3652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3652)

```diff
-             (0, vw.o)()
+             (0, Dm.h)()
```

#### 335. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3663` → after: `L3663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3663) · [Before (L3663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3663)

```diff
-         const dw = (0, vw.x)(),
+         const Hm = (0, Dm.r)(),
```

#### 336. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3665` → after: `L3665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3665) · [Before (L3665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3665)

```diff
-         return (0, Kw.h)(ow.b, xw), null !== (ww = null === dw || void 0 === dw ? void 0 : dw.hasActivePad()) && void 0 !== ww && ww
+         return (0, xm.e)(Am.b, Um), null !== (mm = null === Hm || void 0 === Hm ? void 0 : Hm.hasActivePad()) && void 0 !== mm && mm
```

#### 337. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3668` → after: `L3668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3668) · [Before (L3668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3668)

```diff
-   13417: (ww, dw, xw) => {
+   13526: (mm, Hm, Um) => {
```

#### 338. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3670-L3673` → after: `L3670-L3673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3670-L3673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3670-L3673) · [Before (L3670-L3673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3670-L3673)

```diff
-       D: () => Cw,
-       G: () => pw,
-       I: () => yw,
-       L: () => Ew,
+       A: () => cm,
+       E: () => Fm,
+       H: () => tm,
+       J: () => Qm,
```

#### 339. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3675-L3678` → after: `L3675-L3678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3675-L3678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3675-L3678) · [Before (L3675-L3678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3675-L3678)

```diff
-       Q: () => Sw,
-       R: () => Hw,
-       d: () => nw,
-       f: () => Jw,
+       P: () => Im,
+       T: () => Lm,
+       V: () => hm,
+       e: () => Nm,
```

#### 340. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3680-L3685` → after: `L3680-L3685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3680-L3685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3680-L3685) · [Before (L3680-L3685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3680-L3685)

```diff
-       j: () => Nw,
-       m: () => Yw,
-       q: () => tw,
-       t: () => mw,
-       v: () => Dw,
-       z: () => fw
+       l: () => Km,
+       p: () => Mm,
+       s: () => Rm,
+       u: () => lm,
+       w: () => am,
+       y: () => km
```

#### 341. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3688-L3692` → after: `L3688-L3692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3688-L3692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3688-L3692) · [Before (L3688-L3692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3688-L3692)

```diff
-       Kw = xw(2428),
-       ow = xw(13425),
-       vw = xw(13431),
-       Ow = xw(3358),
-       Ww = xw(2447);
+       xm = Um(2297),
+       Am = Um(13534),
+       Dm = Um(13539),
+       Bm = Um(3326),
+       Pm = Um(2308);
```

#### 342. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3717` → after: `L3717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3717) · [Before (L3717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3717)

```diff
-         (0, Kw.e)(ww, dw)
+         (0, xm.h)(mm, Hm)
```

#### 343. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3774` → after: `L3774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3774) · [Before (L3774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3774)

```diff
-         sw.m.Mb(ow.g, ww)
+         dm.l.Oh(Am.e, mm)
```

#### 344. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3779` → after: `L3779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3779) · [Before (L3779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3779)

```diff
-           xw = null !== dw && void 0 !== dw ? dw : ww;
+           Um = null !== Hm && void 0 !== Hm ? Hm : mm;
```

#### 345. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3791` → after: `L3791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3791) · [Before (L3791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3791)

```diff
-         const xw = null !== (dw = ww.closest(Vw)) && void 0 !== dw ? dw : ww.querySelector(Vw);
+         const Um = null !== (Hm = mm.closest(sm)) && void 0 !== Hm ? Hm : mm.querySelector(sm);
```

#### 346. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3804` → after: `L3804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3804) · [Before (L3804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3804)

```diff
-         return null !== (dw = [...ww.querySelectorAll("[data-pad-back]")].find(Ow.l)) && void 0 !== dw ? dw : null
+         return null !== (Hm = [...mm.querySelectorAll("[data-pad-back]")].find(Bm.t)) && void 0 !== Hm ? Hm : null
```

#### 347. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3812` → after: `L3812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3812) · [Before (L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3812)

```diff
-         return null !== (dw = null !== (xw = null !== (sw = ww.getAttribute("data-pad-key")) && void 0 !== sw ? sw : ww.getAttribute("href")) && void 0 !== xw ? xw : null === (Kw = ww.querySelector("a[href]")) || void 0 === Kw ? void 0 : Kw.getAttribute("href")) && void 0 !== dw  … [truncated]
+         return null !== (Hm = null !== (Um = null !== (dm = mm.getAttribute("data-pad-key")) && void 0 !== dm ? dm : mm.getAttribute("href")) && void 0 !== Um ? Um : null === (xm = mm.querySelector("a[href]")) || void 0 === xm ? void 0 : xm.getAttribute("href")) && void 0 !== Hm  … [truncated]
```

#### 348. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3815` → after: `L3815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3815) · [Before (L3815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3815)

```diff
-   11041: (ww, dw, xw) => {
+   11131: (mm, Hm, Um) => {
```

#### 349. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3818) · [Before (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3818)

```diff
-       e: () => vw
+       f: () => Dm
```

#### 350. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3820` → after: `L3820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3820) · [Before (L3820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3820)

```diff
-     var sw = xw(66);
+     var dm = Um(50);
```

#### 351. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3825` → after: `L3825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3825) · [Before (L3825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3825)

```diff
-         return xw && null !== (dw = Kw.get(xw)) && void 0 !== dw ? dw : null
+         return Um && null !== (Hm = xm.get(Um)) && void 0 !== Hm ? Hm : null
```

#### 352. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3846` → after: `L3846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3846) · [Before (L3846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3846)

```diff
-   13607: (ww, dw, xw) => {
+   13717: (mm, Hm, Um) => {
```

#### 353. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3848-L3849` → after: `L3848-L3849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3848-L3849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3848-L3849) · [Before (L3848-L3849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3848-L3849)

```diff
-       b: () => ow,
-       e: () => Kw
+       e: () => Am,
+       f: () => xm
```

#### 354. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3861` → after: `L3861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3861) · [Before (L3861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3861)

```diff
-   13681: (ww, dw, xw) => {
+   13795: (mm, Hm, Um) => {
```

#### 355. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3863-L3864` → after: `L3863-L3864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3863-L3864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3863-L3864) · [Before (L3863-L3864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3863-L3864)

```diff
-       c: () => Kw,
-       e: () => vw,
+       b: () => xm,
+       d: () => Dm,
```

#### 356. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L3877` → after: `L3877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/212.js#L3877) · [Before (L3877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/212.js#L3877)

```diff
-       ww !== ow && (ow = ww, sw.m.Mb(Kw, ww))
+       mm !== Am && (Am = mm, dm.l.Oh(xm, mm))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/213.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/213.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723)

#### 1. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L4)

```diff
-   42591: (ww, dw, xw) => {
+   42849: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L6)

```diff
-       d: () => tw,
+       b: () => lm,
```

#### 3. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L8)

```diff
-       f: () => Yw
+       h: () => Rm
```

#### 4. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L10)

```diff
-     var sw = xw(1412),
+     var dm = Um(1319),
```

#### 5. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L12-L18` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L12-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L12-L18) · [Before (L12-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L12-L18)

```diff
-       ow = xw(5183),
-       vw = xw(42611),
-       Ow = xw(42630),
-       Ww = xw(1567),
-       Sw = xw(42597),
-       Cw = xw(42626),
-       Hw = xw(1446);
+       Am = Um(5127),
+       Dm = Um(42873),
+       Bm = Um(42894),
+       Pm = Um(1471),
+       Lm = Um(42858),
+       Fm = Um(42888),
+       hm = Um(1361);
```

#### 6. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L28) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L28)

```diff
-       } = (0, Ww.I)(), Ow = (0, ow.k)(dw), bw = vw.h.getDefinition(dw);
+       } = (0, Pm.I)(), Bm = (0, Am.m)(Hm), bm = Dm.i.getDefinition(Hm);
```

#### 7. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L30)

```diff
-       const mw = null === xw ? bw.title : `${bw.title}\n${sw("achievements:unlockedOn",{date:(0,Cw.c)(Kw.code,xw)})}`;
+       const am = null === Um ? bm.title : `${bm.title}\n${dm("achievements:unlockedOn",{date:(0,Fm.d)(xm.code,Um)})}`;
```

#### 8. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L34)

```diff
-         children: (0, Hw.jsx)(Sw.c, {
+         children: (0, hm.jsx)(Lm.d, {
```

#### 9. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L50)

```diff
-       } = (0, Ww.I)(), ow = null === xw.achKey ? null : vw.h.getDefinition(xw.achKey);
+       } = (0, Pm.I)(), Am = null === Um.achKey ? null : Dm.i.getDefinition(Um.achKey);
```

#### 10. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L65) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L65)

```diff
-         "aria-label": null !== (dw = null === ow || void 0 === ow ? void 0 : ow.title) && void 0 !== dw ? dw : Kw("achievements:secretTitle"),
+         "aria-label": null !== (Hm = null === Am || void 0 === Am ? void 0 : Am.title) && void 0 !== Hm ? Hm : xm("achievements:secretTitle"),
```

#### 11. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L75) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L75)

```diff
-       return (0, Hw.jsx)(Sw.c, {
+       return (0, hm.jsx)(Lm.d, {
```

#### 12. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L84)

```diff
-       return vw.h.getKnownKeys(ww)
+       return Dm.i.getKnownKeys(mm)
```

#### 13. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L100) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L100)

```diff
-           length: sw ? Ow.e : Ww.length
+           length: dm ? Bm.f : Pm.length
```

#### 14. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L103) · [Before (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L103)

```diff
-             Ow = null === sw ? null : vw.h.getDefinition(sw),
+             Bm = null === dm ? null : Dm.i.getDefinition(dm),
```

#### 15. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L126) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L126)

```diff
-           }, null !== sw && void 0 !== sw ? sw : `empty${dw}`)
+           }, null !== dm && void 0 !== dm ? dm : `empty${Hm}`)
```

#### 16. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L131) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L131)

```diff
-   45029: (ww, dw, xw) => {
+   45312: (mm, Hm, Um) => {
```

#### 17. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L136-L148` → after: `L136-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L136-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L136-L148) · [Before (L136-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L136-L148)

```diff
-     xw(42584);
-     var sw = xw(66),
-       Kw = xw(42175),
-       ow = xw(1567),
-       vw = xw(45031),
-       Ow = xw(45040),
-       Ww = xw(45049),
-       Sw = xw(1897),
-       Cw = xw(44957),
-       Hw = xw(45061),
-       bw = xw(1685),
-       mw = xw(42638),
-       Dw = xw(1446);
+     Um(42846);
+     var dm = Um(50),
+       xm = Um(42411),
+       Am = Um(1471),
+       Dm = Um(45319),
+       Bm = Um(45321),
+       Pm = Um(45330),
+       Lm = Um(1814),
+       Fm = Um(45229),
+       hm = Um(45349),
+       bm = Um(1585),
+       am = Um(42899),
+       km = Um(1361);
```

#### 18. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L177)

```diff
-       } = (0, ow.I)(), Sw = (0, Cw.c)(), mw = "loaded" === xw.status ? xw.response : null, Yw = (0, Ww.l)(mw, sw), {
+       } = (0, Am.I)(), Lm = (0, Fm.e)(), am = "loaded" === Um.status ? Um.response : null, Rm = (0, Pm.g)(am, dm), {
```

#### 19. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L187) · [Before (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L187)

```diff
-         children: [(0, Dw.jsx)(bw.d, {
+         children: [(0, km.jsx)(bm.b, {
```

#### 20. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L193) · [Before (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L193)

```diff
-           children: (0, Dw.jsx)(vw.e, {
+           children: (0, km.jsx)(Dm.c, {
```

#### 21. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L209-L215` → after: `L209-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L209-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L209-L215) · [Before (L209-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L209-L215)

```diff
-     var Mw = xw(44979),
-       nw = xw(42591),
-       Vw = xw(42626),
-       Iw = xw(45059),
-       Nw = xw(42644),
-       Pw = xw(2053),
-       yw = xw(45069);
+     var Im = Um(45258),
+       Nm = Um(42849),
+       sm = Um(42888),
+       pm = Um(45345),
+       Mm = Um(42906),
+       Km = Um(1946),
+       Qm = Um(45356);
```

#### 22. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L225` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L225) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L225)

```diff
-       } = (0, ow.I)(), vw = Kw.code, Ow = (0, yw.g)(dw.keys.join()), Ww = dw.keys.length, Sw = Ww > 0, Cw = (0, Vw.M)(sw, vw, dw.xp);
+       } = (0, Am.I)(), Dm = xm.code, Bm = (0, Qm.h)(Hm.keys.join()), Pm = Hm.keys.length, Lm = Pm > 0, Fm = (0, sm.Q)(dm, Dm, Hm.xp);
```

#### 23. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L233) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L233)

```diff
-           game: (0, Vw.z)(sw, dw.inGameScope)
+           game: (0, sm.A)(dm, Hm.inGameScope)
```

#### 24. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L238) · [Before (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L238)

```diff
-         children: [Ww > 0 && (0, Dw.jsx)(Pw.m, {
+         children: [Pm > 0 && (0, km.jsx)(Km.h, {
```

#### 25. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L281) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L281)

```diff
-         onClaim: Ow.e,
+         onClaim: Bm.c,
```

#### 26. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L293) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L293)

```diff
-           }(dw, xw ? Ww.e : null, ww)
+           }(Hm, Um ? Pm.d : null, mm)
```

#### 27. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L308-L309` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L308-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L308-L309) · [Before (L308-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L308-L309)

```diff
-       } = (0, ow.I)(), Ww = (0, Iw.b)(), Sw = "loaded" === xw.status ? xw.response.achView : void 0;
-       if (null === Sw || Sw && !(0, Nw.s)(Sw, sw)) return null;
+       } = (0, Am.I)(), Pm = (0, pm.d)(), Lm = "loaded" === Um.status ? Um.response.achView : void 0;
+       if (null === Lm || Lm && !(0, Mm.q)(Lm, dm)) return null;
```

#### 28. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L321) · [Before (L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L321)

```diff
-         }), Sw && ((null !== (dw = Sw.achXp) && void 0 !== dw ? dw : 0) > 0 || (0, Nw.q)(Sw) ? (0, Dw.jsx)(pw, {
+         }), Lm && ((null !== (Hm = Lm.achXp) && void 0 !== Hm ? Hm : 0) > 0 || (0, Mm.n)(Lm) ? (0, km.jsx)(tm, {
```

#### 29. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L346` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L346) · [Before (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L346)

```diff
-       } = (0, ow.I)(), [mw, Yw] = (0, sw.useState)(!1), tw = (0, nw.f)(xw.achShowcase), Iw = (0, Nw.m)(xw), Pw = (0, Nw.i)(Iw.length), yw = (0, Nw.c)(xw);
+       } = (0, Am.I)(), [am, Rm] = (0, dm.useState)(!1), lm = (0, Nm.h)(Um.achShowcase), pm = (0, Mm.j)(Um), Km = (0, Mm.i)(pm.length), Qm = (0, Mm.c)(Um);
```

#### 30. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L349-L350` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L349-L350) · [Before (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L349-L350)

```diff
-         children: [Kw.c && (0, Dw.jsx)(vw.e, {
-           level: (0, Kw.j)(null !== (dw = xw.achXp) && void 0 !== dw ? dw : 0),
+         children: [xm.e && (0, km.jsx)(Dm.c, {
+           level: (0, xm.o)(null !== (Hm = Um.achXp) && void 0 !== Hm ? Hm : 0),
```

#### 31. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L357` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L357) · [Before (L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L357)

```diff
-           children: [(0, Dw.jsx)(nw.d, {
+           children: [(0, km.jsx)(Nm.b, {
```

#### 32. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L367) · [Before (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L367)

```diff
-           children: (mw ? Iw : Iw.slice(0, Pw)).map((ww => (0, Dw.jsxs)("div", {
+           children: (am ? pm : pm.slice(0, Km)).map((mm => (0, km.jsxs)("div", {
```

#### 33. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L371-L372` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L371-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L371-L372) · [Before (L371-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L371-L372)

```diff
-               children: (0, Vw.z)(Hw, ww.achScope)
-             }), (0, Dw.jsx)(Mw.e, {
+               children: (0, sm.A)(hm, mm.achScope)
+             }), (0, km.jsx)(Im.d, {
```

#### 34. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L400` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L400) · [Before (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L400)

```diff
-             }, null !== (xw = ww.achKey) && void 0 !== xw ? xw : `secret${dw}`)
+             }, null !== (Um = mm.achKey) && void 0 !== Um ? Um : `secret${Hm}`)
```

#### 35. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L413) · [Before (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L413)

```diff
-   42644: (ww, dw, xw) => {
+   42906: (mm, Hm, Um) => {
```

#### 36. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L418-L420` → after: `L418-L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L418-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L418-L420) · [Before (L418-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L418-L420)

```diff
-       m: () => Sw,
-       q: () => vw,
-       s: () => Ow
+       j: () => Lm,
+       n: () => Dm,
+       q: () => Bm
```

#### 37. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L422-L424` → after: `L422-L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L422-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L422-L424) · [Before (L422-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L422-L424)

```diff
-     var sw = xw(42611),
-       Kw = xw(5185),
-       ow = xw(5183);
+     var dm = Um(42873),
+       xm = Um(5132),
+       Am = Um(5127);
```

#### 38. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L432` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L432) · [Before (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L432)

```diff
-       return dw || (null !== (xw = ww.achXp) && void 0 !== xw ? xw : 0) > 0 || vw(ww)
+       return Hm || (null !== (Um = mm.achXp) && void 0 !== Um ? Um : 0) > 0 || Dm(mm)
```

#### 39. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L436) · [Before (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L436)

```diff
-       let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sw.h;
+       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dm.i;
```

#### 40. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L442) · [Before (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L442)

```diff
-         ww && xw.givesClaimAt(sw, dw) && (xw.isClaimableIn(sw, []) ? (vw.push(sw), Ww += (0, Kw.pb)(ww)) : Ow.push((0, ow.k)(sw).scope))
+         mm && Um.givesClaimAt(dm, Hm) && (Um.isClaimableIn(dm, []) ? (Dm.push(dm), Pm += (0, xm.Z)(mm)) : Bm.push((0, Am.m)(dm).scope))
```

#### 41. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L455` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L455) · [Before (L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L455)

```diff
-       return ww.achSets.filter((ww => ww.achScope !== Kw.vb && ww.achUnlocked > 0)).sort(((ww, dw) => dw.achUnlocked - ww.achUnlocked || dw.achUnlocked / dw.achTotal - ww.achUnlocked / ww.achTotal))
+       return mm.achSets.filter((mm => mm.achScope !== xm.cb && mm.achUnlocked > 0)).sort(((mm, Hm) => Hm.achUnlocked - mm.achUnlocked || Hm.achUnlocked / Hm.achTotal - mm.achUnlocked / mm.achTotal))
```

#### 42. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L460) · [Before (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L460)

```diff
-       return ww > Cw + 1 ? Cw : ww
+       return mm > Fm + 1 ? Fm : mm
```

#### 43. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L467) · [Before (L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L467)

```diff
-   39674: (ww, dw, xw) => {
+   39830: (mm, Hm, Um) => {
```

#### 44. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L469) · [Before (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L469)

```diff
-       d: () => Mw
+       c: () => Im
```

#### 45. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L471` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L471) · [Before (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L471)

```diff
-     var sw = xw(1412),
+     var dm = Um(1319),
```

#### 46. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L473-L484` → after: `L473-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L473-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L473-L484) · [Before (L473-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L473-L484)

```diff
-       ow = xw(66),
-       vw = xw(77),
-       Ow = xw(39680),
-       Ww = xw(39662),
-       Sw = xw(11070),
-       Cw = xw(5981),
-       Hw = xw(5756),
-       bw = xw(1470),
-       mw = xw(39689),
-       Dw = xw(1189),
-       Yw = xw(5990),
-       tw = xw(1446);
+       Am = Um(50),
+       Dm = Um(65),
+       Bm = Um(39833),
+       Pm = Um(39822),
+       Lm = Um(11155),
+       Fm = Um(5958),
+       hm = Um(5755),
+       bm = Um(1373),
+       am = Um(39837),
+       km = Um(1140),
+       Rm = Um(5969),
+       lm = Um(1361);
```

#### 47. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L498` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L498) · [Before (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L498)

```diff
-         yw = null !== Vw && void 0 !== Vw ? Vw : Pw,
+         Qm = null !== sm && void 0 !== sm ? sm : Km,
```

#### 48. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L503-L504` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L503-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L503-L504) · [Before (L503-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L503-L504)

```diff
-         } = (0, ow.useContext)(Ww.k);
-       (0, Sw.f)(fw, Iw && null !== Ew, (ww => {
+         } = (0, Am.useContext)(Pm.f);
+       (0, Lm.h)(cm, pm && null !== qm, (mm => {
```

#### 49. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L509) · [Before (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L509)

```diff
-       const pw = (0, Dw.j)(bw.l),
+       const tm = (0, km.l)(bm.t),
```

#### 50. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L512` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L512) · [Before (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L512)

```diff
-       if ((0, mw.c)(yw, {
+       if ((0, am.b)(Qm, {
```

#### 51. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L517) · [Before (L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L517)

```diff
-           ww && dw && (0, Yw.e)(ww, dw, "x")
+           mm && Hm && (0, Rm.d)(mm, Hm, "x")
```

#### 52. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L542` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L542) · [Before (L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L542)

```diff
-         children: [Tw && (0, tw.jsx)(Cw.c, {
+         children: [jm && (0, lm.jsx)(Fm.d, {
```

#### 53. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L550` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L550) · [Before (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L550)

```diff
-         }), !Tw && (0, tw.jsx)(Hw.b, {
+         }), !jm && (0, lm.jsx)(hm.e, {
```

#### 54. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L561) · [Before (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L561)

```diff
-   39689: (ww, dw, xw) => {
+   39837: (mm, Hm, Um) => {
```

#### 55. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L563) · [Before (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L563)

```diff
-       c: () => Kw
+       b: () => xm
```

#### 56. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L565) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L565)

```diff
-     var sw = xw(66);
+     var dm = Um(50);
```

#### 57. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L589` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L589) · [Before (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L589)

```diff
-   39662: (ww, dw, xw) => {
+   39822: (mm, Hm, Um) => {
```

#### 58. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L592-L594` → after: `L593-L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L593-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L593-L594) · [Before (L592-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L592-L594)

```diff
-       h: () => Ow,
-       k: () => ow,
-       l: () => Ww
+       f: () => Am,
+       j: () => Pm
```

#### 59. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L596-L597` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L596-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L596-L597) · [Before (L596-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L596-L597)

```diff
-     var sw = xw(66),
-       Kw = xw(77);
+     var dm = Um(50),
+       xm = Um(65);
```

#### 60. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L627` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L627) · [Before (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L627)

```diff
-   39680: (ww, dw, xw) => {
+   39833: (mm, Hm, Um) => {
```

#### 61. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L631-L632` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L631-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L631-L632) · [Before (L631-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L631-L632)

```diff
-     var sw = xw(1943),
-       Kw = xw(1446);
+     var dm = Um(1844),
+       xm = Um(1361);
```

#### 62. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L638` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L638) · [Before (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L638)

```diff
-       return "string" === typeof dw ? (0, Kw.jsx)(sw.b, {
+       return "string" === typeof Hm ? (0, xm.jsx)(dm.d, {
```

#### 63. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L643) · [Before (L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L643)

```diff
-   11070: (ww, dw, xw) => {
+   11155: (mm, Hm, Um) => {
```

#### 64. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L645-L646` → after: `L645-L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L645-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L645-L646) · [Before (L645-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L645-L646)

```diff
-       c: () => ow,
-       f: () => Hw
+       e: () => Am,
+       h: () => hm
```

#### 65. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L648) · [Before (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L648)

```diff
-     var sw = xw(66);
+     var dm = Um(50);
```

#### 66. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L657` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L657) · [Before (L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L657)

```diff
-       Cw = `input, textarea, select, [contenteditable], [${Kw}]`;
+       Fm = `input, textarea, select, [contenteditable], [${xm}]`;
```

#### 67. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L704` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L704) · [Before (L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L704)

```diff
-   13685: (ww, dw, xw) => {
+   13804: (mm, Hm, Um) => {
```

#### 68. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L707) · [Before (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L707)

```diff
-       h: () => Ww
+       g: () => Pm
```

#### 69. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L710-L711` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L710-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L710-L711) · [Before (L710-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L710-L711)

```diff
-       Kw = xw(1847),
-       ow = xw(106);
+       xm = Um(1762),
+       Am = Um(92);
```

#### 70. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L771` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L771) · [Before (L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L771)

```diff
-           Kw = null !== dw && void 0 !== dw ? dw : sw.pattern;
+           xm = null !== Hm && void 0 !== Hm ? Hm : dm.pattern;
```

#### 71. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L774) · [Before (L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L774)

```diff
-         ow - this.lastAnyAt < 40 && sw.priority < this.playingPriority || ow - (null !== (xw = this.lastAt.get(ww)) && void 0 !== xw ? xw : -1 / 0) < sw.minGapMs || ow < this.playingUntil && sw.priority < this.playingPriority || (this.lastAt.set(ww, ow), this.lastAnyAt = ow, this … [truncated]
+         Am - this.lastAnyAt < 40 && dm.priority < this.playingPriority || Am - (null !== (Um = this.lastAt.get(mm)) && void 0 !== Um ? Um : -1 / 0) < dm.minGapMs || Am < this.playingUntil && dm.priority < this.playingPriority || (this.lastAt.set(mm, Am), this.lastAnyAt = Am, this … [truncated]
```

#### 72. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L781) · [Before (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L781)

```diff
-       enabled: () => Ow() && sw.c.get("isTouchScreen") && sw.c.get("clientEscMenuOptions").vibration && !(0, Kw.f)()
+       enabled: () => Bm() && dm.d.get("isTouchScreen") && dm.d.get("clientEscMenuOptions").vibration && !(0, xm.d)()
```

#### 73. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L784` → after: `L784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L784) · [Before (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L784)

```diff
-   40047: (ww, dw, xw) => {
+   40201: (mm, Hm, Um) => {
```

#### 74. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L786` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/213.js#L786) · [Before (L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/213.js#L786)

```diff
-       c: () => sw
+       b: () => dm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/214.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/214.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352)

#### 1. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/214.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/214.js#L4)

```diff
-   11073: (ww, dw, xw) => {
+   11163: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/214.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/214.js#L8)

```diff
-     var sw = xw(4242);
+     var dm = Um(4221);
```

#### 3. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/214.js#L11) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/214.js#L11)

```diff
-       return sw.e.toBuffer(ww)
+       return dm.h.toBuffer(mm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/215.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/215.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17)

#### 1. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L4)

```diff
-   11084: (ww, dw, xw) => {
+   11186: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L10-L13` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L10-L13) · [Before (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L10-L13)

```diff
-     var sw = xw(456),
-       Kw = xw(810),
-       ow = xw(1481),
-       vw = xw(1500),
+     var dm = Um(454),
+       xm = Um(782),
+       Am = Um(1385),
+       Dm = Um(1401),
```

#### 3. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L15-L20` → after: `L15-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L15-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L15-L20) · [Before (L15-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L15-L20)

```diff
-       Ww = xw(1584),
-       Sw = xw(30),
-       Cw = xw(476),
-       Hw = xw(2710),
-       bw = xw(1897),
-       mw = xw(1587);
+       Pm = Um(1478),
+       Lm = Um(25),
+       Fm = Um(469),
+       hm = Um(2575),
+       bm = Um(1814),
+       am = Um(1486);
```

#### 4. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L29)

```diff
-         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L48-L49` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L48-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L48-L49) · [Before (L48-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L48-L49)

```diff
-         const ww = mw.c.discordClientID;
-         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ww}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
+         const mm = am.b.discordClientID;
+         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${mm}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L69)

```diff
-         return this.popupWindowPromise = ww, Sw.e.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
+         return this.popupWindowPromise = mm, Lm.d.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
```

#### 7. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L72) · [Before (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L72)

```diff
-           this.popupWindowPromise === ww && this.failPopup(dw instanceof Error ? dw : new Error(String(dw)))
+           this.popupWindowPromise === mm && this.failPopup(Hm instanceof Error ? Hm : new Error(String(Hm)))
```

#### 8. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L94) · [Before (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L94)

```diff
-         } = await Ow()((async () => await (0, ow.postJsonWithMetricsCookiesAndJsonResponse)(`${Ww.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
+         } = await Bm()((async () => await (0, Am.postJsonWithMetricsCookiesAndJsonResponse)(`${Pm.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
```

#### 9. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L96) · [Before (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L96)

```diff
-           bloxdClientEnvironment: mw.c.clientEnvironment,
+           bloxdClientEnvironment: am.b.clientEnvironment,
```

#### 10. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L100) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L100)

```diff
-         }, dw.getMetricsCookies()).catch(Hw.h)), {
+         }, Hm.getMetricsCookies()).catch(hm.f)), {
```

#### 11. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L103) · [Before (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L103)

```diff
-         return Sw.e.setItem(this.bloxdDiscordRefreshTokenKey, sw), xw
+         return Lm.d.setItem(this.bloxdDiscordRefreshTokenKey, dm), Um
```

#### 12. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L106-L107` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L106-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L106-L107) · [Before (L106-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L106-L107)

```diff
-         const ww = Sw.e.getItem(this.bloxdDiscordRefreshTokenKey);
-         return !(0, Cw.J)(ww)
+         const mm = Lm.d.getItem(this.bloxdDiscordRefreshTokenKey);
+         return !(0, Fm.L)(mm)
```

#### 13. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L110)

```diff
-         const dw = Sw.e.getItem(this.bloxdDiscordRefreshTokenKey);
+         const Hm = Lm.d.getItem(this.bloxdDiscordRefreshTokenKey);
```

#### 14. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L116) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L116)

```diff
-               return await (0, ow.postJsonWithMetricsCookiesAndJsonResponse)(`${Ww.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
+               return await (0, Am.postJsonWithMetricsCookiesAndJsonResponse)(`${Pm.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
```

#### 15. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L123) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L123)

```diff
-               (0, Hw.h)(xw)
+               (0, hm.f)(Um)
```

#### 16. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L128) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L128)

```diff
-           xw = sw.accessToken, Sw.e.setItem(this.bloxdDiscordRefreshTokenKey, sw.refreshToken)
+           Um = dm.accessToken, Lm.d.setItem(this.bloxdDiscordRefreshTokenKey, dm.refreshToken)
```

#### 17. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L130-L131` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L130-L131) · [Before (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L130-L131)

```diff
-           if (Mw(sw)) return Sw.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
-           if ((0, Hw.e)(sw)) throw sw;
+           if (Im(dm)) return Lm.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
+           if ((0, hm.d)(dm)) throw dm;
```

#### 18. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L139) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L139)

```diff
-         this.failPopup(new Yw("Signed out of Discord during login")), Sw.e.removeItem(this.bloxdDiscordRefreshTokenKey)
+         this.failPopup(new Rm("Signed out of Discord during login")), Lm.d.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 19. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L144` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/215.js#L144) · [Before (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/215.js#L144)

```diff
-       return ww instanceof sw.d && 435 === ww.httpCode && !(0, Hw.e)(ww)
+       return mm instanceof dm.b && 435 === mm.httpCode && !(0, hm.d)(mm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/216.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/216.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc)

#### 1. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L4)

```diff
-   11098: (ww, dw, xw) => {
+   11200: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L6-L7)

```diff
-       c: () => Ow,
-       d: () => Ww
+       b: () => Bm,
+       c: () => Pm
```

#### 3. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L9-L10) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L9-L10)

```diff
-     var sw = xw(1865),
-       Kw = xw(106);
+     var dm = Um(1777),
+       xm = Um(92);
```

#### 4. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L12)

```diff
-       vw = !(0, Kw.isMobileApp)() && !sw.e;
+       Dm = !(0, xm.isMobileApp)() && !dm.c;
```

#### 5. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L20)

```diff
-         send_to: `${ow}/ipUBCJKWoJUZEJvcqa09`
+         send_to: `${Am}/ipUBCJKWoJUZEJvcqa09`
```

#### 6. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L24)

```diff
-   11092: (ww, dw, xw) => {
+   11192: (mm, Hm, Um) => {
```

#### 7. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L28) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L28)

```diff
-     var sw = xw(1232),
+     var dm = Um(1176),
```

#### 8. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L30-L31` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L30) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L30-L31)

```diff
-       ow = xw(11098),
-       vw = xw(113),
+       Am = Um(11200),
```

#### 9. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L33-L34` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L32-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L32-L34) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L33-L34)

```diff
-       Ww = xw(2488),
-       Sw = xw(3049);
+       Bm = Um(92),
+       Pm = Um(2347),
+       Lm = Um(2964);
```

#### 10. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L43-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L43-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L43-L44) · [Before (L43-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L43-L44)

```diff
-     var Hw = xw(2606),
-       bw = xw(2529);
+     var hm = Um(2483),
+       bm = Um(2388);
```

#### 11. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L55-L57` → after: `L55-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L55-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L55-L57) · [Before (L55-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L55-L57)

```diff
-         const ww = await Promise.all([xw.e(343), xw.e(342)]).then((() => xw(44383))),
-           dw = await Promise.all([xw.e(343), xw.e(344)]).then((() => xw(44408))),
-           Dw = await Promise.all([xw.e(343), xw.e(345)]).then((() => xw(44413))),
+         const mm = await Promise.all([Um.e(343), Um.e(342)]).then((() => Um(44678))),
+           Hm = await Promise.all([Um.e(343), Um.e(344)]).then((() => Um(44710))),
+           km = await Promise.all([Um.e(343), Um.e(345)]).then((() => Um(44715))),
```

#### 12. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L62)

```diff
-         (0, Kw.setUpGtag)(), window.gtag("config", Kw.bloxdGa4MeasurementId), (0, Kw.markBloxdGa4Configured)(), (0, ow.c)();
+         (0, xm.setUpGtag)(), window.gtag("config", xm.bloxdGa4MeasurementId), (0, xm.markBloxdGa4Configured)(), (0, Am.b)();
```

#### 13. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L78-L79` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L78-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L78-L79) · [Before (L78-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L78-L79)

```diff
-         const Iw = new Dw.OAuthProvider(sw.l[sw.d.APPLE]),
-           Nw = new Dw.OAuthProvider(sw.l[sw.d.MICROSOFT]);
+         const pm = new km.OAuthProvider(dm.i[dm.b.APPLE]),
+           Mm = new km.OAuthProvider(dm.i[dm.b.MICROSOFT]);
```

#### 14. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L85-L87` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L85-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L85-L87) · [Before (L85-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L85-L87)

```diff
-           [sw.d.GOOGLE]: Vw,
-           [sw.d.APPLE]: Iw,
-           [sw.d.MICROSOFT]: Nw
+           [dm.b.GOOGLE]: sm,
+           [dm.b.APPLE]: pm,
+           [dm.b.MICROSOFT]: Mm
```

#### 15. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L98) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L98)

```diff
-           return null !== dw && (await dw.getIdTokenResult(!1)).signInProvider === sw.l[ww] ? dw : null
+           return null !== Hm && (await Hm.getIdTokenResult(!1)).signInProvider === dm.i[mm] ? Hm : null
```

#### 16. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L103-L104` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L103-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L103-L104) · [Before (L103-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L103-L104)

```diff
-           const Kw = xw.providerData.find((dw => dw.providerId === sw.l[ww]));
-           return null !== (dw = null === Kw || void 0 === Kw ? void 0 : Kw.email) && void 0 !== dw ? dw : xw.email
+           const xm = Um.providerData.find((Hm => Hm.providerId === dm.i[mm]));
+           return null !== (Hm = null === xm || void 0 === xm ? void 0 : xm.email) && void 0 !== Hm ? Hm : Um.email
```

#### 17. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L125) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L125)

```diff
-             return null !== (dw = null === xw || void 0 === xw ? void 0 : xw.user) && void 0 !== dw ? dw : null
+             return null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.user) && void 0 !== Hm ? Hm : null
```

#### 18. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L141) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L141)

```diff
-           const xw = await Ww.appBridge.request(`${ww}.${dw}`, {});
+           const Um = await Pm.appBridge.request(`${mm}.${Hm}`, {});
```

#### 19. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L156) · [Before (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L156)

```diff
-             return null !== (0, Sw.c)(ww)
+             return null !== (0, Lm.b)(mm)
```

#### 20. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L159-L160` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L159-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L159-L160) · [Before (L159-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L159-L160)

```diff
-             const dw = (0, Sw.c)(ww);
-             if (null === dw) return console.warn(`The app can't sign in with ${ww}; check canSignIn first`), null;
+             const Hm = (0, Lm.b)(mm);
+             if (null === Hm) return console.warn(`The app can't sign in with ${mm}; check canSignIn first`), null;
```

#### 21. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L164-L165` → after: `L164-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L164-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L164-L165) · [Before (L164-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L164-L165)

```diff
-               if (xw instanceof bw.e && "timeout" === xw.code) return null;
-               throw (0, Hw.reportClientError)("login_failed", xw, `app_${dw}`), xw
+               if (Um instanceof bm.c && "timeout" === Um.code) return null;
+               throw (0, hm.reportClientError)("login_failed", Um, `app_${Hm}`), Um
```

#### 22. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L171) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L171)

```diff
-             const xw = (0, Sw.c)(ww);
+             const Um = (0, Lm.b)(mm);
```

#### 23. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L176) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L176)

```diff
-               return console.error(`Failed to get the current ${ww} user from the app:`, sw), null
+               return console.error(`Failed to get the current ${mm} user from the app:`, dm), null
```

#### 24. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L186-L188` → after: `L186-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L186-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/216.js#L186-L188) · [Before (L186-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/216.js#L186-L188)

```diff
-             const dw = (0, Sw.c)(ww);
-             null !== dw && Ww.appBridge.request(`${dw}.signOut`, {}).catch((dw => {
-               console.error(`Failed to sign out of ${ww} in the app:`, dw)
+             const Hm = (0, Lm.b)(mm);
+             null !== Hm && Pm.appBridge.request(`${Hm}.signOut`, {}).catch((Hm => {
+               console.error(`Failed to sign out of ${mm} in the app:`, Hm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/217.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/217.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0)

#### 1. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L4)

```diff
-   11107: (ww, dw, xw) => {
+   11209: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L8-L12` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L8-L12) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L8-L12)

```diff
-     var sw = xw(11109),
-       Kw = xw(810),
-       ow = xw(476),
-       vw = xw(2579),
-       Ow = xw(1847),
+     var dm = Um(11215),
+       xm = Um(782),
+       Am = Um(469),
+       Dm = Um(2438),
+       Bm = Um(1762),
```

#### 3. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L14-L18` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L14-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L14-L18) · [Before (L14-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L14-L18)

```diff
-       Sw = xw(1587),
-       Cw = xw(125),
-       Hw = xw(1567),
-       bw = xw(1619),
-       mw = xw(3303);
+       Lm = Um(1486),
+       Fm = Um(121),
+       hm = Um(1471),
+       bm = Um(1511),
+       am = Um(3255);
```

#### 4. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L58) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L58)

```diff
-       const ww = (0, Ow.e)(),
+       const mm = (0, Bm.b)(),
```

#### 5. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L65) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L65)

```diff
-           if ((0, ow.J)(ww)) return {
+           if ((0, Am.L)(mm)) return {
```

#### 6. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L69)

```diff
-           const sw = (0, Cw.k)(ww);
+           const dm = (0, Fm.j)(mm);
```

#### 7. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L72-L73` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L72-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L72-L73) · [Before (L72-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L72-L73)

```diff
-             verb: null !== (Kw = Yw[ww]) && void 0 !== Kw ? Kw : Dw[sw.type],
-             title: await (0, Hw.H)(bw.e.ENGLISH, sw.title)
+             verb: null !== (xm = Rm[mm]) && void 0 !== xm ? xm : km[dm.type],
+             title: await (0, hm.H)(bm.d.ENGLISH, dm.title)
```

#### 8. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L75) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L75)

```diff
-           const vw = await (0, mw.g)(ww);
+           const Dm = await (0, am.d)(mm);
```

#### 9. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L77) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L77)

```diff
-             verb: null !== (dw = vw && Dw[vw.gameCategory]) && void 0 !== dw ? dw : xw,
+             verb: null !== (Hm = Dm && km[Dm.gameCategory]) && void 0 !== Hm ? Hm : Um,
```

#### 10. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L81-L82) · [Before (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L81-L82)

```diff
-       if ((0, Ow.j)(ww)) return {
-         primary: `${dw} in a Discord World`
+       if ((0, Bm.f)(mm)) return {
+         primary: `${Hm} in a Discord World`
```

#### 11. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L84-L85` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L84-L85) · [Before (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L84-L85)

```diff
-       const sw = `${dw} in ${xw}`;
-       return (0, ow.J)(ww.lobbyName) ? {
+       const dm = `${Hm} in ${Um}`;
+       return (0, Am.L)(mm.lobbyName) ? {
```

#### 12. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L89) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L89)

```diff
-         secondary: `Lobby ${ww.lobbyName}`
+         secondary: `Lobby ${mm.lobbyName}`
```

#### 13. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L92) · [Before (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L92)

```diff
-     var Mw = xw(625);
+     var Im = Um(617);
```

#### 14. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L117) · [Before (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L117)

```diff
-     var Vw = xw(2719);
+     var sm = Um(2584);
```

#### 15. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L125) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L125)

```diff
-         } = await (0, Vw.c)("getSkus", this.discordSdk.commands.getSkus()), dw = bw.f.get().getCurrentLanguageCode();
+         } = await (0, sm.d)("getSkus", this.discordSdk.commands.getSkus()), Hm = bm.f.get().getCurrentLanguageCode();
```

#### 16. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L133) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L133)

```diff
-             displayPrice: sw.g.formatPrice(Kw, dw)
+             displayPrice: dm.f.formatPrice(xm, Hm)
```

#### 17. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L138) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L138)

```diff
-         return (await (0, Vw.c)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
+         return (await (0, sm.d)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
```

#### 18. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L141) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L141)

```diff
-         return (0, Vw.c)("startPurchase", this.discordSdk.commands.startPurchase({
+         return (0, sm.d)("startPurchase", this.discordSdk.commands.startPurchase({
```

#### 19. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L152-L153` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L152-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L152-L153) · [Before (L152-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L152-L153)

```diff
-         return await (0, Vw.c)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", dw)), () => {
-           (0, Vw.c)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", dw)).catch((ww => {
+         return await (0, sm.d)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", Hm)), () => {
+           (0, sm.d)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", Hm)).catch((mm => {
```

#### 20. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L170) · [Before (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L170)

```diff
-           } = await (0, Vw.c)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
+           } = await (0, sm.d)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
```

#### 21. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L172) · [Before (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L172)

```diff
-         }), (ww => (0, Vw.c)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (dw => {
+         }), (mm => (0, sm.d)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (Hm => {
```

#### 22. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L182-L183` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L182-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L182-L183) · [Before (L182-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L182-L183)

```diff
-         console.log("Setting up Discord SDK with client id", Sw.c.discordClientID);
-         const ww = new sw.e(Sw.c.discordClientID, {
+         console.log("Setting up Discord SDK with client id", Lm.b.discordClientID);
+         const mm = new dm.c(Lm.b.discordClientID, {
```

#### 23. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L199) · [Before (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L199)

```diff
-           } = await (0, Vw.c)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
+           } = await (0, sm.d)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
```

#### 24. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L218) · [Before (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L218)

```diff
-           partyCap: (Kw = "homePage" === ww, ow = (0, Ow.j)((0, Ow.e)()), Kw || ow ? Mw.c : null)
+           partyCap: (xm = "homePage" === mm, Am = (0, Bm.f)((0, Bm.b)()), xm || Am ? Im.e : null)
```

#### 25. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L229) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L229)

```diff
-         await (0, Vw.c)("setActivity", this.discordSdk.commands.setActivity({
+         await (0, sm.d)("setActivity", this.discordSdk.commands.setActivity({
```

#### 26. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L246) · [Before (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L246)

```diff
-           console.error(`Failed to update Discord activity rich presence with description="${ww}":`, dw)
+           console.error(`Failed to update Discord activity rich presence with description="${mm}":`, Hm)
```

#### 27. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L251` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L251) · [Before (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L251)

```diff
-           return await (0, Vw.c)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
+           return await (0, sm.d)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
```

#### 28. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L257) · [Before (L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L257)

```diff
-         } = await (0, Vw.c)("shareLink", this.discordSdk.commands.shareLink({
+         } = await (0, sm.d)("shareLink", this.discordSdk.commands.shareLink({
```

#### 29. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L259) · [Before (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L259)

```diff
-           custom_id: null !== ww && void 0 !== ww ? ww : void 0
+           custom_id: null !== mm && void 0 !== mm ? mm : void 0
```

#### 30. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L271) · [Before (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L271)

```diff
-         return null !== dw ? Kw.c.GUILD : null !== ww ? Kw.c.DM : null
+         return null !== Hm ? xm.b.GUILD : null !== mm ? xm.b.DM : null
```

#### 31. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L277-L278` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L277-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L277-L278) · [Before (L277-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L277-L278)

```diff
-           case Kw.c.DM:
-           case Kw.c.GUILD:
+           case xm.b.DM:
+           case xm.b.GUILD:
```

#### 32. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L281) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L281)

```diff
-             throw new Error(`Unknown Discord channel type: ${ww}`)
+             throw new Error(`Unknown Discord channel type: ${mm}`)
```

#### 33. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L290-L291` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L290-L291) · [Before (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L290-L291)

```diff
-           channelId: null !== ww && void 0 !== ww ? ww : null,
-           guildId: null !== dw && void 0 !== dw ? dw : null
+           channelId: null !== mm && void 0 !== mm ? mm : null,
+           guildId: null !== Hm && void 0 !== Hm ? Hm : null
```

#### 34. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L298-L299` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L298-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L298-L299) · [Before (L298-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L298-L299)

```diff
-           } = await (0, Vw.c)("authorize", this.discordSdk.commands.authorize({
-             client_id: Sw.c.discordClientID,
+           } = await (0, sm.d)("authorize", this.discordSdk.commands.authorize({
+             client_id: Lm.b.discordClientID,
```

#### 35. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L326) · [Before (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L326)

```diff
-         await (0, Vw.c)("authenticate", this.discordSdk.commands.authenticate({
+         await (0, sm.d)("authenticate", this.discordSdk.commands.authenticate({
```

#### 36. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L336` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L336) · [Before (L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L336)

```diff
-           } = await (0, Vw.c)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
+           } = await (0, sm.d)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
```

#### 37. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L343) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L343)

```diff
-         return (0, Vw.c)("getChannel", this.discordSdk.commands.getChannel({
+         return (0, sm.d)("getChannel", this.discordSdk.commands.getChannel({
```

#### 38. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L349-L350` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L349-L350) · [Before (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L349-L350)

```diff
-         return Kw.j.from({
-           type: Kw.c.DM,
+         return xm.i.from({
+           type: xm.b.DM,
```

#### 39. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L357-L358` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L357-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L357-L358) · [Before (L357-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L357-L358)

```diff
-         return (0, ow.J)(dw) ? null : Kw.g.from({
-           type: Kw.c.GUILD,
+         return (0, Am.L)(Hm) ? null : xm.f.from({
+           type: xm.b.GUILD,
```

#### 40. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L371) · [Before (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L371)

```diff
-         await (0, Vw.c)("openExternalLink", this.discordSdk.commands.openExternalLink({
+         await (0, sm.d)("openExternalLink", this.discordSdk.commands.openExternalLink({
```

#### 41. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L376` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L376) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L376)

```diff
-         console.log("Exiting Discord Activity:", ww), this.discordSdk.close(sw.i.CLOSE_NORMAL, ww)
+         console.log("Exiting Discord Activity:", mm), this.discordSdk.close(dm.j.CLOSE_NORMAL, mm)
```

#### 42. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L379) · [Before (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L379)

```diff
-         return this.discordSdk.platform === sw.f.MOBILE
+         return this.discordSdk.platform === dm.d.MOBILE
```

#### 43. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L384) · [Before (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L384)

```diff
-             const sw = parseFloat(ww.getPropertyValue(`--discord-safe-area-inset-${dw}`));
+             const dm = parseFloat(mm.getPropertyValue(`--discord-safe-area-inset-${Hm}`));
```

#### 44. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/217.js#L387) · [Before (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/217.js#L387)

```diff
-         Ww.c.set({
+         Pm.d.set({
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/218.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/218.js` (173 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b)

#### 1. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L4)

```diff
-   11109: (ww, dw, xw) => {
+   11215: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L6)

```diff
-       e: () => Qo,
+       c: () => uA,
+       d: () => iU,
```

#### 3. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L8-L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L8-L9)

```diff
-       g: () => Pv,
-       i: () => Lx
+       j: () => GU
```

#### 4. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L14-L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L15) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L14-L15)

```diff
-       h: () => Gs,
-       f: () => es,
+       d: () => rd,
```

#### 5. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L17-L27` → after: `L17-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L17-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L17-L28) · [Before (L17-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L17-L27)

```diff
-       k: () => Ts,
-       n: () => YK,
-       t: () => qs,
-       q: () => us,
-       w: () => MK,
-       y: () => SK,
-       A: () => cK,
-       D: () => as,
-       H: () => As,
-       L: () => HK,
-       M: () => DK,
+       j: () => Xd,
+       m: () => bx,
+       s: () => nd,
+       p: () => od,
+       u: () => Rx,
+       x: () => Dx,
+       z: () => kx,
+       C: () => jd,
+       D: () => Zd,
+       E: () => Px,
+       G: () => hx,
+       K: () => ax,
```

#### 6. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L29-L32` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L30-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L30-L32) · [Before (L29-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L29-L32)

```diff
-       X: () => hs,
-       T: () => ks,
-       Y: () => mK,
-       ab: () => bK
+       N: () => ud,
+       S: () => Fx,
+       V: () => Lx
```

#### 7. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L55) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L55)

```diff
-             Ww = xw ? xw + dw : dw;
+             Pm = Um ? Um + Hm : Hm;
```

#### 8. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L60) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L60)

```diff
-           0 === --ww._eventsCount ? ww._events = new sw : delete ww._events[dw]
+           0 === --mm._eventsCount ? mm._events = new dm : delete mm._events[Hm]
```

#### 9. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L72) · [Before (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L72)

```diff
-           var dw = xw ? xw + ww : ww,
+           var Hm = Um ? Um + mm : mm,
```

#### 10. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L79) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L79)

```diff
-           var dw = xw ? xw + ww : ww,
+           var Hm = Um ? Um + mm : mm,
```

#### 11. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L83) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L83)

```diff
-           var Ow = xw ? xw + ww : ww;
+           var Bm = Um ? Um + mm : mm;
```

#### 12. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L131) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L131)

```diff
-           var ow = xw ? xw + ww : ww;
+           var Am = Um ? Um + mm : mm;
```

#### 13. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L138) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L138)

```diff
-             Sw.length ? this._events[ow] = 1 === Sw.length ? Sw[0] : Sw : vw(this, ow)
+             Lm.length ? this._events[Am] = 1 === Lm.length ? Lm[0] : Lm : Dm(this, Am)
```

#### 14. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L141) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L141)

```diff
-         }, Ow.prototype.Zb = function(ww) {
+         }, Bm.prototype.Tb = function(mm) {
```

#### 15. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L143) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L143)

```diff
-           return ww ? (dw = xw ? xw + ww : ww, this._events[dw] && vw(this, dw)) : (this._events = new sw, this._eventsCount = 0), this
+           return mm ? (Hm = Um ? Um + mm : mm, this._events[Hm] && Dm(this, Hm)) : (this._events = new dm, this._eventsCount = 0), this
```

#### 16. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L170) · [Before (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L170)

```diff
-         return ww.map((ww => "string" === typeof ww ? `'${ww}'` : ww)).join(dw)
+         return mm.map((mm => "string" === typeof mm ? `'${mm}'` : mm)).join(Hm)
```

#### 17. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L247) · [Before (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L247)

```diff
-         if (!(ww instanceof Yw)) throw new Error(`Not a ZodError: ${ww}`)
+         if (!(mm instanceof Rm)) throw new Error(`Not a ZodError: ${mm}`)
```

#### 18. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L277) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L277)

```diff
-           xw = ww.received === bw.undefined ? "Required" : `Expected ${ww.expected}, received ${ww.received}`;
+           Um = mm.received === bm.undefined ? "Required" : `Expected ${mm.expected}, received ${mm.received}`;
```

#### 19. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L280` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L280) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L280)

```diff
-           xw = `Invalid literal value, expected ${JSON.stringify(ww.expected,Ww.jsonStringifyReplacer)}`;
+           Um = `Invalid literal value, expected ${JSON.stringify(mm.expected,Pm.jsonStringifyReplacer)}`;
```

#### 20. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L283) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L283)

```diff
-           xw = `Unrecognized key(s) in object: ${Ww.joinValues(ww.keys,", ")}`;
+           Um = `Unrecognized key(s) in object: ${Pm.joinValues(mm.keys,", ")}`;
```

#### 21. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L289) · [Before (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L289)

```diff
-           xw = `Invalid discriminator value. Expected ${Ww.joinValues(ww.options)}`;
+           Um = `Invalid discriminator value. Expected ${Pm.joinValues(mm.options)}`;
```

#### 22. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L292) · [Before (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L292)

```diff
-           xw = `Invalid enum value. Expected ${Ww.joinValues(ww.options)}, received '${ww.received}'`;
+           Um = `Invalid enum value. Expected ${Pm.joinValues(mm.options)}, received '${mm.received}'`;
```

#### 23. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L304) · [Before (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L304)

```diff
-           "object" === typeof ww.validation ? "includes" in ww.validation ? (xw = `Invalid input: must include "${ww.validation.includes}"`, "number" === typeof ww.validation.position && (xw = `${xw} at one or more positions greater than or equal to ${ww.validation.position}`)) : … [truncated]
+           "object" === typeof mm.validation ? "includes" in mm.validation ? (Um = `Invalid input: must include "${mm.validation.includes}"`, "number" === typeof mm.validation.position && (Um = `${Um} at one or more positions greater than or equal to ${mm.validation.position}`)) : … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L307) · [Before (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L307)

```diff
-           xw = "array" === ww.type ? `Array must contain ${ww.exact?"exactly":ww.inclusive?"at least":"more than"} ${ww.minimum} element(s)` : "string" === ww.type ? `String must contain ${ww.exact?"exactly":ww.inclusive?"at least":"over"} ${ww.minimum} character(s)` : "number" = … [truncated]
+           Um = "array" === mm.type ? `Array must contain ${mm.exact?"exactly":mm.inclusive?"at least":"more than"} ${mm.minimum} element(s)` : "string" === mm.type ? `String must contain ${mm.exact?"exactly":mm.inclusive?"at least":"over"} ${mm.minimum} character(s)` : "number" = … [truncated]
```

#### 25. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L310) · [Before (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L310)

```diff
-           xw = "array" === ww.type ? `Array must contain ${ww.exact?"exactly":ww.inclusive?"at most":"less than"} ${ww.maximum} element(s)` : "string" === ww.type ? `String must contain ${ww.exact?"exactly":ww.inclusive?"at most":"under"} ${ww.maximum} character(s)` : "number" == … [truncated]
+           Um = "array" === mm.type ? `Array must contain ${mm.exact?"exactly":mm.inclusive?"at most":"less than"} ${mm.maximum} element(s)` : "string" === mm.type ? `String must contain ${mm.exact?"exactly":mm.inclusive?"at most":"under"} ${mm.maximum} character(s)` : "number" == … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L319) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L319)

```diff
-           xw = `Number must be a multiple of ${ww.multipleOf}`;
+           Um = `Number must be a multiple of ${mm.multipleOf}`;
```

#### 27. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L379) · [Before (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L379)

```diff
-         "valid" === this.value && (this.value = "Qp")
+         "valid" === this.value && (this.value = "rC")
```

#### 28. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L388) · [Before (L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L388)

```diff
-           "Qp" === sw.status && ww.Qp(), xw.push(sw.value)
+           "rC" === dm.status && mm.rC(), Um.push(dm.value)
```

#### 29. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L416) · [Before (L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L416)

```diff
-           "Qp" === dw.status && ww.Qp(), "Qp" === Kw.status && ww.Qp(), "__proto__" === dw.value || "undefined" === typeof Kw.value && !sw.alwaysSet || (xw[dw.value] = Kw.value)
+           "rC" === Hm.status && mm.rC(), "rC" === xm.status && mm.rC(), "__proto__" === Hm.value || "undefined" === typeof xm.value && !dm.alwaysSet || (Um[Hm.value] = xm.value)
```

#### 30. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L428` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L428) · [Before (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L428)

```diff
-         status: "Qp",
+         status: "rC",
```

#### 31. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L436) · [Before (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L436)

```diff
-       Jw = ww => "Qp" === ww.status,
+       Xm = mm => "rC" === mm.status,
```

#### 32. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L441) · [Before (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L441)

```diff
-       if ("function" === typeof dw ? ww !== dw || !sw : !dw.has(ww)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       if ("function" === typeof Hm ? mm !== Hm || !dm : !Hm.has(mm)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
```

#### 33. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L446) · [Before (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L446)

```diff
-       if ("function" === typeof dw ? ww !== dw || !Kw : !dw.has(ww)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       if ("function" === typeof Hm ? mm !== Hm || !xm : !Hm.has(mm)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
```

#### 34. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L454` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L454) · [Before (L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L454)

```diff
-         } : ww || {}, ww.toString = ww => "string" === typeof ww ? ww : null === ww || void 0 === ww ? void 0 : ww.message
+         } : mm || {}, mm.toString = mm => "string" === typeof mm ? mm : null === mm || void 0 === mm ? void 0 : mm.message
```

#### 35. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L500` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L500) · [Before (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L500)

```diff
-             message: null !== Ow && void 0 !== Ow ? Ow : Kw.defaultError
+             message: null !== Bm && void 0 !== Bm ? Bm : xm.defaultError
```

#### 36. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L502) · [Before (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L502)

```diff
-             message: null !== (ow = null !== Ow && void 0 !== Ow ? Ow : sw) && void 0 !== ow ? ow : Kw.defaultError
+             message: null !== (Am = null !== Bm && void 0 !== Bm ? Bm : dm) && void 0 !== Am ? Am : xm.defaultError
```

#### 37. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L506` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L506) · [Before (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L506)

```diff
-             message: null !== (vw = null !== Ow && void 0 !== Ow ? Ow : xw) && void 0 !== vw ? vw : Kw.defaultError
+             message: null !== (Dm = null !== Bm && void 0 !== Bm ? Bm : Um) && void 0 !== Dm ? Dm : xm.defaultError
```

#### 38. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L603) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L603)

```diff
-           Kw = await (Tw(sw) ? sw : Promise.resolve(sw));
+           xm = await (jm(dm) ? dm : Promise.resolve(dm));
```

#### 39. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L668) · [Before (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L668)

```diff
-         const dw = "function" === typeof ww ? ww : () => ww;
+         const Hm = "function" === typeof mm ? mm : () => mm;
```

#### 40. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L683` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L683) · [Before (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L683)

```diff
-         const dw = "function" === typeof ww ? ww : () => ww;
+         const Hm = "function" === typeof mm ? mm : () => mm;
```

#### 41. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L722` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L722) · [Before (L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L722)

```diff
-       gw = new RegExp(`^${Lw}$`);
+       im = new RegExp(`^${Ym}$`);
```

#### 42. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L726) · [Before (L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L726)

```diff
-       return ww.precision ? dw = `${dw}\\.\\d{${ww.precision}}` : null == ww.precision && (dw = `${dw}(\\.\\d+)?`), dw
+       return mm.precision ? Hm = `${Hm}\\.\\d{${mm.precision}}` : null == mm.precision && (Hm = `${Hm}(\\.\\d+)?`), Hm
```

#### 43. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L730` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L730) · [Before (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L730)

```diff
-       let dw = `${Lw}T${wd(ww)}`;
+       let Hm = `${Ym}T${mH(mm)}`;
```

#### 44. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L732` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L732) · [Before (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L732)

```diff
-       return xw.push(ww.local ? "Z?" : "Z"), ww.offset && xw.push("([+-]\\d{2}:?\\d{2})"), dw = `${dw}(${xw.join("|")})`, new RegExp(`^${dw}$`)
+       return Um.push(mm.local ? "Z?" : "Z"), mm.offset && Um.push("([+-]\\d{2}:?\\d{2})"), Hm = `${Hm}(${Um.join("|")})`, new RegExp(`^${Hm}$`)
```

#### 45. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L759) · [Before (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L759)

```diff
-           }), dw.Qp());
+           }), Hm.rC());
```

#### 46. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L767` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L767) · [Before (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L767)

```diff
-         }), dw.Qp());
+         }), Hm.rC());
```

#### 47. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L785) · [Before (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L785)

```diff
-           }), dw.Qp())
+           }), Hm.rC())
```

#### 48. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L790` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L790) · [Before (L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L790)

```diff
-         }), dw.Qp());
+         }), Hm.rC());
```

#### 49. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L795) · [Before (L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L795)

```diff
-         }), dw.Qp());
+         }), Hm.rC());
```

#### 50. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L800) · [Before (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L800)

```diff
-         }), dw.Qp());
+         }), Hm.rC());
```

#### 51. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L805) · [Before (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L805)

```diff
-         }), dw.Qp());
+         }), Hm.rC());
```

#### 52. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L810` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L810) · [Before (L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L810)

```diff
-         }), dw.Qp());
+         }), Hm.rC());
```

#### 53. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L815) · [Before (L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L815)

```diff
-         }), dw.Qp());
+         }), Hm.rC());
```

#### 54. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L820` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L820) · [Before (L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L820)

```diff
-         }), dw.Qp());
+         }), Hm.rC());
```

#### 55. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L828` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L828) · [Before (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L828)

```diff
-           }), dw.Qp()
+           }), Hm.rC()
```

#### 56. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L835` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L835) · [Before (L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L835)

```diff
-           }), dw.Qp())
+           }), Hm.rC())
```

#### 57. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L844` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L844) · [Before (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L844)

```diff
-         }), dw.Qp());
+         }), Hm.rC());
```

#### 58. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L853` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L853) · [Before (L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L853)

```diff
-         }), dw.Qp());
+         }), Hm.rC());
```

#### 59. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L860) · [Before (L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L860)

```diff
-         }), dw.Qp());
+         }), Hm.rC());
```

#### 60. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L866` → after: `L866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L866) · [Before (L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L866)

```diff
-           }), dw.Qp())
+           }), Hm.rC())
```

#### 61. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L872` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L872) · [Before (L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L872)

```diff
-           }), dw.Qp())
+           }), Hm.rC())
```

#### 62. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L874` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L874) · [Before (L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L874)

```diff
-           new RegExp(`^${wd(Kw)}$`).test(ww.data) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
+           new RegExp(`^${mH(xm)}$`).test(mm.data) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
```

#### 63. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L878) · [Before (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L878)

```diff
-           }), dw.Qp())
+           }), Hm.rC())
```

#### 64. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L883` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L883) · [Before (L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L883)

```diff
-         }), dw.Qp()) : "ip" === Kw.kind ? xd(ww.data, Kw.version) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
+         }), Hm.rC()) : "ip" === xm.kind ? UH(mm.data, xm.version) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
```

#### 65. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L887` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L887) · [Before (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L887)

```diff
-         }), dw.Qp()) : "base64" === Kw.kind ? Bw.test(ww.data) || (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
+         }), Hm.rC()) : "base64" === xm.kind ? wm.test(mm.data) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
```

#### 66. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L891) · [Before (L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L891)

```diff
-         }), dw.Qp()) : Ww.assertNever(Kw);
+         }), Hm.rC()) : Pm.assertNever(xm);
```

#### 67. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1143` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1143) · [Before (L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1143)

```diff
-         Kw = xw > sw ? xw : sw;
+         xm = Um > dm ? Um : dm;
```

#### 68. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1177` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1177) · [Before (L1177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1177)

```diff
-           }), xw.Qp());
+           }), Um.rC());
```

#### 69. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1186` → after: `L1186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1186) · [Before (L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1186)

```diff
-           }), xw.Qp())
+           }), Um.rC())
```

#### 70. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1195` → after: `L1195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1195) · [Before (L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1195)

```diff
-           }), xw.Qp())
+           }), Um.rC())
```

#### 71. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1200` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1200) · [Before (L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1200)

```diff
-         }), xw.Qp()) : "finite" === sw.kind ? Number.isFinite(ww.data) || (dw = this._getOrReturnCtx(ww, dw), Iw(dw, {
+         }), Um.rC()) : "finite" === dm.kind ? Number.isFinite(mm.data) || (Hm = this._getOrReturnCtx(mm, Hm), pm(Hm, {
```

#### 72. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1203` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1203) · [Before (L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1203)

```diff
-         }), xw.Qp()) : Ww.assertNever(sw);
+         }), Um.rC()) : Pm.assertNever(dm);
```

#### 73. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1355` → after: `L1355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1355) · [Before (L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1355)

```diff
-             }), xw.Qp())
+             }), Um.rC())
```

#### 74. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1363` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1363) · [Before (L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1363)

```diff
-           }), xw.Qp())
+           }), Um.rC())
```

#### 75. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1368` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1368) · [Before (L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1368)

```diff
-         }), xw.Qp()) : Ww.assertNever(sw);
+         }), Um.rC()) : Pm.assertNever(dm);
```

#### 76. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1506` → after: `L1506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1506) · [Before (L1506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1506)

```diff
-         }), dw.Qp()) : "max" === sw.kind ? ww.data.getTime() > sw.value && (xw = this._getOrReturnCtx(ww, xw), Iw(xw, {
+         }), Hm.rC()) : "max" === dm.kind ? mm.data.getTime() > dm.value && (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
```

#### 77. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1513` → after: `L1513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1513) · [Before (L1513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1513)

```diff
-         }), dw.Qp()) : Ww.assertNever(sw);
+         }), Hm.rC()) : Pm.assertNever(dm);
```

#### 78. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1684` → after: `L1684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1684) · [Before (L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1684)

```diff
-           }), xw.Qp())
+           }), Um.rC())
```

#### 79. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1693` → after: `L1693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1693) · [Before (L1693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1693)

```diff
-           }), xw.Qp()), null !== sw.maxLength && dw.data.length > sw.maxLength.value && (Iw(dw, {
+           }), Um.rC()), null !== dm.maxLength && Hm.data.length > dm.maxLength.value && (pm(Hm, {
```

#### 80. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1700` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1700) · [Before (L1700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1700)

```diff
-           }), xw.Qp()), dw.common.async) return Promise.all([...dw.data].map(((ww, xw) => sw.type._parseAsync(new hw(dw, ww, dw.path, xw))))).then((ww => Nw.mergeArray(xw, ww)));
+           }), Um.rC()), Hm.common.async) return Promise.all([...Hm.data].map(((mm, Um) => dm.type._parseAsync(new Jm(Hm, mm, Hm.path, Um))))).then((mm => Mm.mergeArray(Um, mm)));
```

#### 81. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1824) · [Before (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1824)

```diff
-           }), dw.Qp());
+           }), Hm.rC());
```

#### 82. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1864) · [Before (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1864)

```diff
-               const Ow = null !== (ow = null === (Kw = (sw = this._def).errorMap) || void 0 === Kw ? void 0 : Kw.call(sw, dw, xw).message) && void 0 !== ow ? ow : xw.defaultError;
+               const Bm = null !== (Am = null === (xm = (dm = this._def).errorMap) || void 0 === xm ? void 0 : xm.call(dm, Hm, Um).message) && void 0 !== Am ? Am : Um.defaultError;
```

#### 83. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1866` → after: `L1866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1866) · [Before (L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1866)

```diff
-                 message: null !== (vw = aw.errToObj(ww).message) && void 0 !== vw ? vw : Ow
+                 message: null !== (Dm = nm.errToObj(mm).message) && void 0 !== Dm ? Dm : Bm
```

#### 84. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1942` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR1942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L1942) · [Before (L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L1942)

```diff
-           ww && !ww[xw] ? dw[xw] = sw : dw[xw] = sw.optional()
+           mm && !mm[Um] ? Hm[Um] = dm : Hm[Um] = dm.optional()
```

#### 85. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2011` → after: `L2011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L2011) · [Before (L2011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L2011)

```diff
-             if ("Qp" === sw.result.status) return dw.common.issues.push(...sw.ctx.common.issues), sw.result;
+             if ("rC" === dm.result.status) return Hm.common.issues.push(...dm.ctx.common.issues), dm.result;
```

#### 86. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2036` → after: `L2036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L2036) · [Before (L2036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L2036)

```diff
-             "Qp" !== Kw.status || ww || (ww = {
+             "rC" !== xm.status || mm || (mm = {
```

#### 87. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2099` → after: `L2099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L2099) · [Before (L2099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L2099)

```diff
-           if (!dw.length) throw new Error(`A discriminator value for key \`${ww}\` could not be extracted from all schema options`);
+           if (!Hm.length) throw new Error(`A discriminator value for key \`${mm}\` could not be extracted from all schema options`);
```

#### 88. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2101` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L2101) · [Before (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L2101)

```diff
-             if (sw.has(xw)) throw new Error(`Discriminator property ${String(ww)} has duplicate value ${String(xw)}`);
+             if (dm.has(Um)) throw new Error(`Discriminator property ${String(mm)} has duplicate value ${String(Um)}`);
```

#### 89. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2173` → after: `L2173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L2173) · [Before (L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L2173)

```diff
-           return Kw.valid ? ((Jw(ww) || Jw(sw)) && dw.Qp(), {
+           return xm.valid ? ((Xm(mm) || Xm(dm)) && Hm.rC(), {
```

#### 90. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2232` → after: `L2232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L2232) · [Before (L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L2232)

```diff
-         }), dw.Qp());
+         }), Hm.rC());
```

#### 91. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2335` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L2335) · [Before (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L2335)

```diff
-               "Qp" !== sw.status && "Qp" !== Kw.status || dw.Qp(), ww.set(sw.value, Kw.value)
+               "rC" !== dm.status && "rC" !== xm.status || Hm.rC(), mm.set(dm.value, xm.value)
```

#### 92. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2348` → after: `L2348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L2348) · [Before (L2348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L2348)

```diff
-             "Qp" !== sw.status && "Qp" !== Kw.status || dw.Qp(), ww.set(sw.value, Kw.value)
+             "rC" !== dm.status && "rC" !== xm.status || Hm.rC(), mm.set(dm.value, xm.value)
```

#### 93. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2382` → after: `L2382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L2382) · [Before (L2382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L2382)

```diff
-         }), dw.Qp()), null !== sw.maxSize && xw.data.size > sw.maxSize.value && (Iw(xw, {
+         }), Hm.rC()), null !== dm.maxSize && Um.data.size > dm.maxSize.value && (pm(Um, {
```

#### 94. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2389` → after: `L2389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L2389) · [Before (L2389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L2389)

```diff
-         }), dw.Qp());
+         }), Hm.rC());
```

#### 95. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2396` → after: `L2396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L2396) · [Before (L2396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L2396)

```diff
-             "Qp" === sw.status && dw.Qp(), xw.add(sw.value)
+             "rC" === dm.status && Hm.rC(), Um.add(dm.value)
```

#### 96. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2722` → after: `L2722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L2722) · [Before (L2722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L2722)

```diff
-             Iw(xw, ww), ww.fatal ? dw.abort() : dw.Qp()
+             pm(Um, mm), mm.fatal ? Hm.abort() : Hm.rC()
```

#### 97. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2737` → after: `L2737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L2737) · [Before (L2737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L2737)

```diff
-             return "aborted" === sw.status ? Pw : "Qp" === sw.status || "Qp" === dw.value ? yw(sw.value) : sw
+             return "aborted" === dm.status ? Km : "rC" === dm.status || "rC" === Hm.value ? Qm(dm.value) : dm
```

#### 98. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2746` → after: `L2746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L2746) · [Before (L2746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L2746)

```diff
-             return "aborted" === sw.status ? Pw : "Qp" === sw.status || "Qp" === dw.value ? yw(sw.value) : sw
+             return "aborted" === dm.status ? Km : "rC" === dm.status || "rC" === Hm.value ? Qm(dm.value) : dm
```

#### 99. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2762` → after: `L2762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L2762) · [Before (L2762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L2762)

```diff
-             return "aborted" === sw.status ? Pw : ("Qp" === sw.status && dw.Qp(), ww(sw.value), {
+             return "aborted" === dm.status ? Km : ("rC" === dm.status && Hm.rC(), mm(dm.value), {
```

#### 100. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L2771` → after: `L2771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/218.js#L2771) · [Before (L2771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/218.js#L2771)

```diff
-           }).then((xw => "aborted" === xw.status ? Pw : ("Qp" === xw.status && dw.Qp(), ww(xw.value).then((() => ({
+           }).then((Um => "aborted" === Um.status ? Km : ("rC" === Um.status && Hm.rC(), mm(Um.value).then((() => ({
```
