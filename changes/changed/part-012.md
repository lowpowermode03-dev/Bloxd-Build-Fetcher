# Changed — Bundle Modifications Report (Part 012 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `12 / 97` (**341** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 42. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1004-L1015` → after: `L567-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L567-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L567-L571) · [Before (L1004-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L1004-L1015)

```diff
-         children: [(0, CZ.jsx)("td", {
-           children: (0, CZ.jsxs)("span", {
-             className: "MatchBoardName",
-             children: [yZ, (0, CZ.jsx)(IZ.c, {
-               playerId: fZ
-             }), (0, CZ.jsx)("span", {
-               className: "MatchBoardNameText",
-               children: QZ
-             }), rZ && (0, CZ.jsx)("small", {
-               className: "MatchBoardNote",
-               children: rZ
-             })]
+         children: [(0, Oh.jsx)("thead", {
+           children: (0, Oh.jsx)("tr", {
+             children: bh.map((hh => (0, Oh.jsx)("th", {
+               children: hh.header
+             }, hh.key)))
```

#### 43. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1017-L1063` → after: `L573-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L573-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L573-L576) · [Before (L1017-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L1017-L1063)

```diff
-         }), pZ.map(((ZZ, fZ) => (0, CZ.jsx)("td", {
-           children: ZZ
-         }, fZ)))]
-       })
-     }
-   },
-   66165: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => NZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1829),
-       pZ = QZ(1395);
-     const yZ = 19,
-       rZ = 2 * Math.PI * yZ;
- ... (31 more removed lines; see GitHub link above)
+         }), (0, Oh.jsx)("tbody", {
+           children: Bh.map(((hh, bh) => (0, Oh.jsx)(xh.Fragment, {
+             children: vh(hh, bh)
+           }, Vh(hh))))
```

#### 44. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1068-L1077` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L581) · [Before (L1068-L1077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L1068-L1077)

```diff
-   66156: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => rZ
-     });
-     var aZ = QZ(1829),
-       sZ = QZ(1581),
-       GZ = QZ(66165),
-       pZ = QZ(66072),
-       yZ = QZ(1395);
- 
+   10209: (hh, bh, Bh) => {
```

#### 45. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1079-L1117` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L583) · [Before (L1079-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L1079-L1117)

```diff
-       let {
-         killerId: fZ,
-         eyebrow: QZ,
-         title: rZ,
-         detail: NZ,
-         state: gZ
-       } = ZZ;
-       return (0, yZ.jsxs)(sZ.d, {
-         level: 3,
-         surface: "panel",
-         className: "MatchDeathKiller",
-         children: [null !== fZ && (0, yZ.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, yZ.jsx)(pZ.c, {
-             playerId: fZ
-           })
- ... (23 more removed lines; see GitHub link above)
+       return Math.round(10 * hh) >= 1e3 ? 0 : Math.round(100 * hh) < 100 ? 2 : 1
```

#### 46. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1128-L1134` → after: `L587-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L587-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L587-L596) · [Before (L1128-L1134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L1128-L1134)

```diff
-       (0, aZ.useEffect)((() => {
-         if (!ZZ) return;
-         const fZ = (0, sZ.A)(sZ.v);
-         return () => {
-           fZ(), (0, sZ.i)()
-         }
-       }), [ZZ])
+       const {
+         earningsPerPlayer_total: bh,
+         earningsPerPlayer_superGems: Bh,
+         earningsPerPlayer_memberCores: xh
+       } = hh;
+       return void 0 === bh || void 0 === Bh || void 0 === xh ? null : {
+         total: bh,
+         superGems: Bh,
+         memberCores: xh
+       }
```

#### 47. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1139` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L599) · [Before (L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L1139)

```diff
-       c: () => GZ,
+       b: () => xh,
```

#### 48. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1141-L1159` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L601) · [Before (L1141-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L1141-L1159)

```diff
-     });
-     var aZ = QZ(74);
-     const sZ = 3e3;
- 
-     function GZ(ZZ, fZ) {
-       return ZZ >= fZ - sZ
-     }
- 
-     function pZ(ZZ, fZ) {
-       var QZ;
-       const sZ = (0, aZ.useRef)(performance.now()),
-         pZ = (0, aZ.useRef)(fZ);
-       !fZ && pZ.current && (sZ.current = performance.now()), pZ.current = fZ;
-       const yZ = (0, aZ.useRef)(null);
-       return ZZ && GZ(ZZ.at, sZ.current) && (yZ.current = {
-         diedAt: sZ.current,
- ... (3 more removed lines; see GitHub link above)
+     })
```

#### 49. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1161-L1174` → after: `L603-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L603-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L603-L605) · [Before (L1161-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L1161-L1174)

```diff
-   66124: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => GZ
-     });
-     var aZ = QZ(66107);
-     const sZ = {
-       offsetVar: "--clientGameKillfeedOffset",
-       gapRem: .3,
-       find: () => document.querySelector(".InGameUi .Killfeed")
-     };
- 
-     function GZ(ZZ, fZ) {
-       (0, aZ.c)(null === fZ ? null : ZZ, fZ, sZ)
-     }
+   8482: () => {},
+   10038: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
```

#### 50. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1176-L1192` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L607-L608) · [Before (L1176-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L1176-L1192)

```diff
-   66141: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => sZ
-     });
-     var aZ = QZ(74);
- 
-     function sZ(ZZ) {
-       const [fZ, QZ] = (0, aZ.useReducer)((ZZ => ZZ + 1), 0);
-       (0, aZ.useEffect)((() => {
-         const fZ = ZZ - performance.now();
-         if (0 === ZZ || fZ <= 0) return;
-         const aZ = window.setTimeout(QZ, Math.ceil(fZ));
-         return () => {
-           window.clearTimeout(aZ)
-         }
-       }), [ZZ, fZ])
- ... (1 more removed lines; see GitHub link above)
+   10042: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1194-L1210` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L610-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L610-L611) · [Before (L1194-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L1194-L1210)

```diff
-   66061: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => yZ,
-       g: () => GZ,
-       h: () => pZ,
-       k: () => aZ,
-       m: () => sZ
-     });
-     const aZ = "lobbyMapVote";
- 
-     function sZ(ZZ, fZ) {
-       const QZ = ZZ.reduce(((ZZ, fZ) => ZZ + fZ[5]), 0);
-       return 0 === QZ ? 0 === ZZ.length ? 0 : Math.round(100 / ZZ.length) : Math.round(ZZ[fZ][5] / QZ * 100)
-     }
-     const GZ = "lobbyMapAdd",
-       pZ = "lobbyMapAddShown",
- ... (1 more removed lines; see GitHub link above)
+   10045: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 1. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L2)

```diff
- export const ids = [144, 149];
+ export const ids = [144];
```

#### 2. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L4-L6)

```diff
-   39447: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       CreateCustomLobby: () => dZ
+   8484: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Wh
```

#### 3. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L8-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L8) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L8-L12)

```diff
-     var aZ = QZ(1581),
-       sZ = (QZ(39451), QZ(8518)),
-       GZ = QZ(74),
-       pZ = QZ(2253),
-       yZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 4. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L14-L35` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L10-L16) · [Before (L14-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L14-L35)

```diff
-       NZ = QZ(5697),
-       gZ = QZ(1428),
-       IZ = QZ(1514),
-       CZ = QZ(3127),
-       KZ = QZ(1909),
-       vZ = QZ(39455),
-       uZ = QZ(1509),
-       qZ = QZ(137),
-       zZ = QZ(1970),
-       hZ = QZ(20),
-       oZ = QZ(1918),
-       nZ = QZ(472),
-       JZ = QZ(8509),
-       cZ = QZ(143),
-       bZ = QZ(764),
-       AZ = QZ(746),
- ... (6 more removed lines; see GitHub link above)
+       kh = Bh(1835),
+       Oh = Bh(1937),
+       vh = Bh(5793),
+       Zh = Bh(810),
+       Rh = Bh(5768),
+       nh = Bh(7014),
+       oh = Bh(1364);
```

#### 5. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L40-L42` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L20-L21) · [Before (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L40-L42)

```diff
-         gameNameWithVariation: EZ,
-         close: tZ,
-         initialDefaultGamemode: iZ
+         game: bh,
+         defer: Bh = !1
```

#### 6. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L44-L61` → after: `L23-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L23-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L23-L92) · [Before (L44-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L44-L61)

```diff
-       const {
-         t: HZ
-       } = (0, uZ.J)(), PZ = (0, zZ.useNavigatePreserveSearch)(), [UZ, kZ] = (0, GZ.useState)("Enter"), [VZ, DZ] = (0, GZ.useState)(""), YZ = GZ.useRef(null), OZ = null === (fZ = cZ.e[EZ]) || void 0 === fZ ? void 0 : fZ.showWorldsInsteadOfCustomLobbies, FZ = OZ ? 1 : null === (QZ  … [truncated]
-       iZ || (iZ = "classic_creative" === EZ || "classic_creativeFlat" === EZ ? "creative" : "classic" === EZ ? "peaceful" : "survival");
-       const mZ = {
-         baseOptions: {
-           gameNameWithVariation: OZ ? "classic" : EZ,
-           name: "",
-           visibility: "unlisted"
-         },
-         listedOptions: {
-           description: "",
-           color: "",
-           emojis: ""
-         },
-         mapOptions: {
- ... (2 more removed lines; see GitHub link above)
+       const xh = (0, Zh.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Wh = (0, Rh.e)(bh, xh),
+         Th = (0, vh.f)(Wh, {
+           defer: Bh
+         }),
+         Hh = void 0 !== Th.blurhash;
+       return (0, oh.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
+           loaderType: "Secondary"
+         }), !Th.failed && (null !== Th.src || Hh) && (0, oh.jsx)("div", {
+           className: Vh()("SchematicImage", nh.e, {
+             SchematicImageFadeIn: Th.fadeIn && !Hh
+           }),
+           style: (0, nh.d)(Th),
+           children: (0, oh.jsx)(nh.b, {
+ ... (54 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L63-L83` → after: `L94-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L94-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L94-L117) · [Before (L63-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L63-L83)

```diff
-         worldOptions: null
-       };
-       OZ && (mZ.worldOptions = {
-         defaultGamemode: iZ,
-         disableProtectors: !1,
-         spawnProtection: !0,
-         disableTpRequests: !1,
-         disableTribeCreation: !1,
-         disableLobbySpawn: !1,
-         voidDeathHeight: -1e4,
-         worldBorder: null,
-         disableFallDamage: !0,
-         disableMobs: !1,
-         disableReplays: !1,
-         worldGenSeed: "",
-         enableSmpMarketplace: !1,
- ... (5 more removed lines; see GitHub link above)
+         children: [(0, nh.jsx)(Zh.e, {
+           className: "ShopHyperOfferLogo"
+         }), (0, nh.jsx)("div", {
+           className: "ShopHyperOfferTitle",
+           children: (0, nh.jsx)(Rh.c, {
+             text: null !== (bh = oh(Vh)) && void 0 !== bh ? bh : ""
+           })
+         }), !fh && void 0 !== Wh && (0, nh.jsx)("div", {
+           className: "ShopHyperOfferButton",
+           children: (0, nh.jsx)(Rh.c, {
+             text: null !== (Bh = oh(Wh)) && void 0 !== Bh ? Bh : ""
+           })
+         })]
+       })
+     }
+   },
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L85-L92` → after: `L119-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L119-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L119-L173) · [Before (L85-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L85-L92)

```diff
-       function BZ(ZZ, fZ) {
-         xZ({
-           ...lZ,
-           baseOptions: {
-             ...lZ.baseOptions,
-             [ZZ]: fZ
-           }
-         })
+     function vh(hh) {
+       let {
+         columns: bh,
+         rows: Bh,
+         getRowKey: Vh,
+         renderRow: vh,
+         className: Zh,
+         style: Rh
+       } = hh;
+       return (0, Oh.jsxs)("table", {
+         className: kh()("Table", Zh),
+         style: Rh,
+         children: [(0, Oh.jsx)("thead", {
+           children: (0, Oh.jsx)("tr", {
+             children: bh.map((hh => (0, Oh.jsx)("th", {
+               children: hh.header
+ ... (39 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L95-L102` → after: `L179-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L179-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L179-L185) · [Before (L95-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L95-L102)

```diff
-       function Zf(ZZ, fZ) {
-         xZ({
-           ...lZ,
-           listedOptions: {
-             ...lZ.listedOptions,
-             [ZZ]: fZ
-           }
-         })
+     function Wh() {
+       return !(0, Vh.e)() && oh
+     }
+ 
+     function Th() {
+       return oh = !0, xh.i.OW(nh), () => {
+         oh = !1, xh.i.OW(nh)
```

#### 10. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L105-L112` → after: `L191-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L191-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L191-L210) · [Before (L105-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L105-L112)

```diff
-       function ff(ZZ, fZ) {
-         xZ({
-           ...lZ,
-           worldOptions: {
-             ...lZ.worldOptions,
-             [ZZ]: fZ
-           }
-         })
+     function fh() {
+       return (0, Vh.e)() ? null : th
+     }
+ 
+     function Xh(hh) {
+       return th = hh, xh.i.OW(Hh), () => {
+         th === hh && (th = null, xh.i.OW(Hh))
+       }
+     }
+   },
+   66085: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => kh,
+       e: () => Oh
+     });
+     var xh = Bh(23),
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L115-L488` → after: `L227-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L227-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L227-L228) · [Before (L115-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L115-L488)

```diff
-       function Qf(ZZ) {
-         xZ({
-           ...lZ,
-           mapOptions: {
-             ...lZ.mapOptions,
-             ...ZZ
-           }
-         })
-       }(0, GZ.useEffect)((() => {
-         CZ.c.getNewStarterName().then((ZZ => {
-           xZ((fZ => "" !== fZ.baseOptions.name ? fZ : {
-             ...fZ,
-             baseOptions: {
-               ...fZ.baseOptions,
-               name: ZZ
-             }
- ... (358 more removed lines; see GitHub link above)
+     function Oh(hh, bh) {
+       return (0, Vh.c)(hh.sliceEvent(bh), (() => hh.get(bh)))
```

#### 12. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L491` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L231) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L491)

```diff
-   39468: (ZZ, fZ, QZ) => {
+   66132: (hh, bh, Bh) => {
```

#### 13. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L493` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L233) · [Before (L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L493)

```diff
-       c: () => rZ
+       d: () => vh
```

#### 14. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L495` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L235) · [Before (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L495)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 15. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L497-L499` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L237-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L237-L238) · [Before (L497-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L497-L499)

```diff
-       GZ = QZ(74),
-       pZ = QZ(2269),
-       yZ = QZ(1395);
+       kh = Bh(42840),
+       Oh = Bh(1364);
```

#### 16. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L503` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L242-L243) · [Before (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L503)

```diff
-         locked: fZ,
+         place: bh,
+         hidden: Bh = !1,
```

#### 17. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L506-L512` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L246-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L246-L248) · [Before (L506-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L506-L512)

```diff
-       const aZ = (0, GZ.useRef)(null),
-         rZ = (0, pZ.k)(aZ, "y");
-       return (0, yZ.jsx)("div", {
-         ref: aZ,
-         className: sZ()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: rZ.before,
-           CreateCustomLobbyBodyMoreBelow: rZ.after
+       return "OverHotbar" !== bh ? (0, Oh.jsx)("div", {
+         className: Vh()("ClientGameCentreSlot", bh, {
+           Hidden: Bh
```

#### 18. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L519` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L262) · [Before (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L519)

```diff
-   39455: (ZZ, fZ, QZ) => {
+   66072: (hh, bh, Bh) => {
```

#### 19. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L522` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L265) · [Before (L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L522)

```diff
-       h: () => vZ
+       f: () => Zh
```

#### 20. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L524-L532` → after: `L267-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L267-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L267-L477) · [Before (L524-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L524-L532)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1782),
-       GZ = QZ(1509),
-       pZ = QZ(1923),
-       yZ = QZ(6908),
-       rZ = QZ(8501),
-       NZ = QZ(1581),
-       gZ = QZ(1599),
-       IZ = QZ(1395);
+     var xh = Bh(66076),
+       Vh = Bh(45790),
+       kh = Bh(23);
+     const Oh = "clientGame:mapVote";
+     class vh {
+       constructor(hh, bh) {
+         this.OW = hh, this.api = bh, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = hh => {
+           this.unsent = !0, this.set({
+             hidden: !0,
+             pending: hh
+           }), this.flush()
+         }, this.addMap = (hh, bh) => {
+           this.api.sendMessageToServer(xh.c, {
+ ... (195 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L536-L540` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L481-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L481-L482) · [Before (L536-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L536-L540)

```diff
-         loading: fZ,
-         schematics: QZ,
-         onSchematicPicked: aZ,
-         selectedSchematicIdList: sZ = [],
-         disableAutoExport: rZ
+         name: bh,
+         src: Bh
```

#### 22. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L544` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L486) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L544)

```diff
-       } = (0, GZ.J)();
+       } = (0, Yh.D)();
```

#### 23. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L546-L567` → after: `L488-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L488-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L488-L530) · [Before (L546-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L546-L567)

```diff
-         className: "SchematicList",
-         children: [fZ && (0, IZ.jsx)(pZ.d, {}), !fZ && 0 === QZ.length && (0, IZ.jsx)("div", {
-           className: "NoSchematicsText",
-           children: NZ("worldBuilder:noSavedSchematic")
-         }), !fZ && QZ.map((ZZ => (0, IZ.jsx)(yZ.f, {
-           source: {
-             type: "schematic",
-             schematic: ZZ
-           },
-           gameWidth: "25%",
-           useLongRatio: !0,
-           onClick: () => {
-             aZ(ZZ)
-           },
-           isSelected: sZ.includes(ZZ.schematicId),
-           hideCcu: !0,
- ... (6 more removed lines; see GitHub link above)
+         className: "MapAddConfirmCard",
+         children: [(0, ch.jsx)("img", {
+           alt: "",
+           src: Bh
+         }), (0, ch.jsx)("div", {
+           className: "MapAddConfirmName",
+           children: bh
+         }), (0, ch.jsx)("div", {
+           className: "MapAddConfirmText",
+           children: xh("mapPick:confirmText")
+         })]
+       })
+     }
+ 
+     function rh(hh) {
+       let {
+ ... (27 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L573-L575` → after: `L536-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L536-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L536-L539) · [Before (L573-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L573-L575)

```diff
-         ownedSchematics: fZ,
-         currentWorldSchematicId: QZ,
-         onClose: sZ
+         maps: bh,
+         imageDir: Bh,
+         onPick: xh,
+         onBack: Vh
```

#### 25. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L579` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L543) · [Before (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L579)

```diff
-       } = (0, GZ.J)(), [yZ, KZ] = (0, aZ.useState)(null);
+       } = (0, Yh.D)();
```

#### 26. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L581-L603` → after: `L545-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L545-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L545-L557) · [Before (L581-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L581-L603)

```diff
-         className: "SchematicListWindow",
-         children: [null === yZ && (0, IZ.jsxs)(IZ.Fragment, {
-           children: [(0, IZ.jsx)(gZ.d, {
-             role: "heading",
-             "aria-level": 1,
-             children: pZ("worldBuilder:schematicList")
-           }), (0, IZ.jsxs)("div", {
-             className: "SchematicPopupBody",
-             children: [(0, IZ.jsx)("h2", {
-               className: "SchematicPopupSubtitle",
-               children: pZ("worldBuilder:clickSchematicForOptions")
-             }), (0, IZ.jsx)(NZ.d, {
-               level: 2,
-               className: "SchematicPopupSchematicListContainer",
-               children: (0, IZ.jsx)(CZ, {
-                 loading: !1,
- ... (7 more removed lines; see GitHub link above)
+         className: "MapAddPicker",
+         children: [(0, ch.jsxs)("div", {
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, ch.jsx)("span", {
+             className: "MapVoteTitle",
+             children: kh("mapPick:pickTitle")
+           }), (0, ch.jsxs)("button", {
+             type: "button",
+             className: "MapVoteHide",
+             ...(0, Qh.f)(Vh, "pointerup"),
+             children: [(0, ch.jsx)(Zh.b, {
+               name: "arrow-left"
+             }), kh("mapPick:back")]
```

#### 27. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L605-L613` → after: `L559-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L559-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L559-L570) · [Before (L605-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L605-L613)

```diff
-         }), null !== yZ && (0, IZ.jsx)(rZ.e, {
-           schematic: yZ,
-           inSourceWorld: yZ.schematicId === QZ,
-           onSchematicUpdate: ZZ => {
-             KZ(ZZ)
-           },
-           onClose: () => {
-             KZ(null), sZ()
-           }
+         }), (0, ch.jsx)("div", {
+           className: "MapAddPickerMaps",
+           children: bh.map((hh => {
+             const [bh, Vh, kh] = hh;
+             return (0, ch.jsx)(Mh, {
+               name: Vh,
+               src: `/textures/games/${Bh}/${kh}`,
+               onPick: () => {
+                 xh(hh)
+               }
+             }, bh)
+           }))
```

#### 28. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L620-L622` → after: `L577-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L577-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L577-L579) · [Before (L620-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L620-L622)

```diff
-         ownedSchematics: fZ,
-         currentWorldSchematicId: QZ,
-         onClose: aZ
+         name: bh,
+         src: Bh,
+         onPick: Vh
```

#### 29. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L624-L632` → after: `L581-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L581-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L581-L601) · [Before (L624-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L624-L632)

```diff
-       sZ.NotificationProvider.showCustomPopup({
-         body: ZZ => (0, IZ.jsx)(KZ, {
-           ownedSchematics: fZ,
-           currentWorldSchematicId: QZ,
-           onClose: ZZ
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: aZ,
-         unlockPointerKey: "schematicListPopup"
+       const [kh, Oh] = (0, xh.useState)(!1);
+       return (0, ch.jsxs)(Th.c, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, Qh.f)(Vh, "pointerup"),
+         children: [(0, ch.jsx)("span", {
+           className: "MapAddPickerMapImage",
+           children: !kh && (0, ch.jsx)("img", {
+             alt: "",
+             src: Bh,
+             onError: () => {
+               Oh(!0)
+             }
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L652` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L608) · [Before (L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L652)

```diff
-         game: fZ
+         addedBy: Bh
```

#### 31. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L654-L674` → after: `L610-L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L610-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L610-L621) · [Before (L654-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L654-L674)

```diff
-       const QZ = (0, rZ.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         aZ = (0, NZ.d)(fZ, QZ),
-         CZ = (0, yZ.g)(aZ),
-         KZ = void 0 !== CZ.blurhash;
-       return (0, IZ.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
-           loaderType: "Secondary"
-         }), !CZ.failed && (null !== CZ.src || KZ) && (0, IZ.jsx)("div", {
-           className: sZ()("SchematicImage", gZ.i, {
-             SchematicImageFadeIn: CZ.fadeIn && !KZ
-           }),
-           style: (0, gZ.e)(CZ),
-           children: (0, IZ.jsx)(gZ.c, {
-             image: CZ
-           })
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: xh
+       } = (0, Yh.D)(), Vh = null === (bh = (0, ih.m)("players").byId[Bh]) || void 0 === bh ? void 0 : bh.name, kh = Vh ? xh("mapPick:addedBy", {
+         player: (0, qh.f)(Vh, Fh.gameBridge.latest("hiddenPlayerNames"))
+       }) : xh("mapPick:addedTag");
+       return (0, ch.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, ch.jsx)(Zh.b, {
+           name: "plus"
+         }), (0, ch.jsx)("span", {
+           className: "MapVoteCardAddedText",
+           children: kh
```

#### 32. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L678-L695` → after: `L625-L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L625-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L625-L802) · [Before (L678-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L678-L695)

```diff
-   },
-   8587: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => qZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(8552),
-       yZ = QZ(1923),
-       rZ = QZ(1509),
-       NZ = QZ(6565),
-       gZ = QZ(6719),
-       IZ = QZ(1829),
-       CZ = QZ(6574),
-       KZ = QZ(8596),
- ... (2 more removed lines; see GitHub link above)
+     var uh = Bh(66115);
+     const hb = "mapVoteStrip",
+       bb = 8;
+ 
+     function Bb() {
+       const hh = (0, mh.u)();
+       return 1 === hh.length && hh[0] === hb && ((0, mh.y)(hb), !0)
+     }
+ 
+     function xb(hh) {
+       var bh, Bh, Vh, Wh, Hh;
+       let {
+         maps: mh,
+         myVoteWeight: ih,
+         votes: dh,
+         imageDir: Ih,
+ ... (162 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L699-L703` → after: `L806-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L806-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L806-L813) · [Before (L699-L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L699-L703)

```diff
-         folderName: fZ,
-         onTexturePackUpdated: sZ,
-         disabled: qZ = !1,
-         maxFileSizeMb: zZ,
-         packOwner: hZ
+         map: bh,
+         chance: Bh,
+         mine: Vh,
+         onVote: Oh,
+         showHeads: vh,
+         imageDir: Rh,
+         mutationLabel: nh,
+         addShown: oh
```

#### 34. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L707-L771` → after: `L817-L829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L817-L829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L817-L829) · [Before (L707-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L707-L771)

```diff
-       } = (0, rZ.J)(), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)([]), SZ = (0, aZ.useRef)(null);
-       async function LZ(ZZ) {
-         JZ(!0), WZ([]), SZ.current = null;
-         try {
-           const {
-             texturePackJson: fZ,
-             warnings: aZ
-           } = await (0, NZ.n)(ZZ);
-           if ("customGame" === hZ && (0, gZ.g)(fZ)) return void bZ(oZ(gZ.b));
-           if (void 0 !== zZ) {
-             const ZZ = JSON.stringify(fZ).length / 1048576;
-             if (ZZ > zZ) return void bZ(oZ("customTexturePack:packTooBig", {
-               size: ZZ.toFixed(1),
-               max: zZ
-             }))
-           }
- ... (49 more removed lines; see GitHub link above)
+       } = (0, Yh.D)(), [th, fh, Xh, , Kh, , , mh, wh, lh] = bh, [Ch, ih] = (0, xh.useState)(!1);
+       return (0, ch.jsxs)(Th.c, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: kh()("MapVoteCard", {
+           Mine: Vh
+         }),
+         "aria-pressed": Vh,
+         ...(0, Qh.f)((() => {
+           Vh || Oh(th)
+         }), "pointerup"),
```

#### 35. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L773-L787` → after: `L831-L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L831-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L831-L848) · [Before (L773-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L773-L787)

```diff
-           className: "CustomTextureWarning",
-           children: [oZ("settingsMenu:customTextureWarning"), ".", (0, uZ.jsx)("br", {}), oZ("settingsMenu:viewDocumentation"), ":", " ", (0, uZ.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), cZ && (0, uZ.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [oZ("general:error"), ": ", cZ]
-         }), AZ.length > 0 && (0, uZ.jsxs)("div", {
-           className: "CustomTexturePackWarnings",
-           children: [(0, uZ.jsx)("div", {
-             children: oZ("customTexturePack:loadedWithSkips")
-           }), AZ.map((ZZ => (0, uZ.jsx)("div", {
+           className: "MapVoteCardImage",
+           children: [null !== wh && (0, ch.jsx)(Wh.c, {
+             game: {
+               schematicId: wh
+             }
+           }), null === wh && !Ch && (0, ch.jsx)("img", {
+             alt: "",
+             src: `/textures/games/${Rh}/${Xh}`,
+             onError: () => {
+               ih(!0)
+             }
+           }), Kh && (0, ch.jsx)("span", {
+             className: "MapVoteCardNew",
+             children: Hh("clientGameLobby:new")
+           }), lh && oh && (0, ch.jsx)(Eh, {
+             addedBy: lh
+ ... (2 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L789-L799` → after: `L850-L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L850-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L850-L856) · [Before (L789-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L789-L799)

```diff
-           }, ZZ)))]
-         }), (0, uZ.jsxs)("div", {
-           ...eZ({
-             className: GZ()("CustomTextureFolderUpload", {
-               ActiveDrag: XZ,
-               Disabled: qZ
-             })
-           }),
-           children: [(0, uZ.jsx)("input", {
-             ...MZ({
-               webkitdirectory: "true"
+           }), !Vh && (0, ch.jsx)("span", {
+             className: "MapVoteCardVoteLabel",
+             children: Hh("clientGameLobby:vote")
+           }), Vh && (0, ch.jsx)("span", {
+             className: "MapVoteCardCheck",
+             children: (0, ch.jsx)(Zh.b, {
+               name: "check"
```

#### 37. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L801-L822` → after: `L858-L867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L858-L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L858-L867) · [Before (L801-L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L801-L822)

```diff
-           }), nZ && (0, uZ.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, uZ.jsx)(yZ.d, {})
-           }), !nZ && !XZ && fZ && (0, uZ.jsxs)(uZ.Fragment, {
-             children: [(0, uZ.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon Active",
-               children: (0, uZ.jsx)(IZ.d, {
-                 name: "folder-image"
-               })
-             }), (0, uZ.jsx)("div", {
-               className: "CustomTextureFolderUploadInstructions Active",
-               children: fZ
-             })]
-           }), !nZ && (XZ || !fZ) && (0, uZ.jsxs)(uZ.Fragment, {
-             children: [(0, uZ.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon",
- ... (6 more removed lines; see GitHub link above)
+           })]
+         }), (0, ch.jsxs)("div", {
+           className: "MapVoteCardInfo",
+           children: [(0, ch.jsx)("span", {
+             className: "MapVoteCardName",
+             children: fh
+           }), (0, ch.jsxs)("span", {
+             className: "MapVoteCardVotes",
+             children: [mh.length, (0, ch.jsx)(Zh.b, {
+               name: "user"
```

#### 38. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L824-L828` → after: `L869-L874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L869-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L869-L874) · [Before (L824-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L824-L828)

```diff
-           }), !nZ && (0, uZ.jsx)(vZ.c, {
-             disabled: qZ,
-             openFolderPicker: dZ,
-             onFiles: ZZ => {
-               LZ(ZZ)
+           })]
+         }), (0, ch.jsx)("div", {
+           className: "MapVoteCardBar",
+           children: (0, ch.jsx)("i", {
+             style: {
+               width: `${Bh}%`
```

#### 39. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L853-L855` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L893) · [Before (L853-L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L853-L855)

```diff
-         disabled: fZ,
-         openFolderPicker: QZ,
-         onFiles: pZ
+         voters: bh
```

#### 40. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L857-L882` → after: `L895-L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L895-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L895-L904) · [Before (L857-L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L857-L882)

```diff
-       const {
-         t: gZ
-       } = (0, GZ.J)(), IZ = (0, aZ.useRef)(null);
-       return (0, rZ.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, rZ.jsx)("input", {
-           ref: IZ,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(ZZ) {
-             const fZ = Array.from(ZZ.target.files);
-             ZZ.target.value = "", pZ(fZ)
-           }
-         }), NZ() && (0, rZ.jsx)(sZ.d, {
- ... (10 more removed lines; see GitHub link above)
+       const Bh = (0, ih.m)("players");
+       return (0, ch.jsx)("span", {
+         className: "MapVoteCardHeads",
+         children: bh.slice(0, bb).map((hh => {
+           var bh;
+           const xh = null === (bh = Bh.byId[hh]) || void 0 === bh ? void 0 : bh.cosmetics;
+           return xh && (0, ch.jsx)(Hh.e, {
+             cosmetics: xh
+           }, hh)
+         }))
```

#### 41. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L886` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L908) · [Before (L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L886)

```diff
-   8585: (ZZ, fZ, QZ) => {
+   66078: (hh, bh, Bh) => {
```

#### 42. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L888-L889` → after: `L910-L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L910-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L910-L912) · [Before (L888-L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L888-L889)

```diff
-       b: () => uZ,
-       c: () => qZ
+       g: () => Th,
+       c: () => th,
+       d: () => Hh
```

#### 43. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L891-L894` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L914) · [Before (L891-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L891-L894)

```diff
-     var aZ = QZ(6565),
-       sZ = QZ(3085),
-       GZ = QZ(74),
-       pZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 44. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L896-L906` → after: `L916-L923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L916-L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L916-L923) · [Before (L896-L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L896-L906)

```diff
-       rZ = QZ(1581),
-       NZ = QZ(1923),
-       gZ = QZ(6557),
-       IZ = QZ(1782),
-       CZ = QZ(8587),
-       KZ = QZ(8618),
-       vZ = QZ(1395);
- 
-     function uZ() {
-       var ZZ;
-       const [, fZ] = (0, GZ.useReducer)((ZZ => ZZ + 1), 0);
+       kh = Bh(1835),
+       Oh = Bh(1546),
+       vh = Bh(1924),
+       Zh = Bh(7498),
+       Rh = Bh(8489),
+       nh = Bh(4905),
+       oh = Bh(66080),
+       Wh = Bh(1364);
```

#### 45. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L908-L940` → after: `L925-L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L925-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L925-L949) · [Before (L908-L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L908-L940)

```diff
-       function QZ(ZZ) {
-         gZ.e.setFromJson(ZZ, "player");
-         const QZ = gZ.e.saveTexturePack(),
-           aZ = gZ.e.toJson();
-         QZ.then((ZZ => {
-           ZZ && (0, KZ.d)(aZ)
-         })), fZ()
-       }
-       async function pZ(ZZ) {
-         if (gZ.e.getId() !== ZZ.metaData.id) {
-           if (gZ.e.getId() === sZ.r.CUSTOM && gZ.e.getFromFolderName()) {
-             const ZZ = IZ.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
-               subtitle: "settingsMenu:loseChangesSubtitle",
-               confirmText: "general:continue",
-               tone: "destructive",
- ... (17 more removed lines; see GitHub link above)
+     function Th(hh) {
+       let {
+         titleId: bh,
+         title: Bh,
+         meta: xh,
+         leading: Rh,
+         className: oh,
+         children: Th,
+         footer: Hh
+       } = hh;
+       return (0, Wh.jsx)(Zh.c, {
+         close: nh.p,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, Wh.jsxs)(Oh.c, {
+           as: "section",
+ ... (9 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L942-L950` → after: `L951-L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L951-L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L951-L967) · [Before (L942-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L942-L950)

```diff
-               isSelected: ZZ === gZ.e.getId(),
-               setSelected: pZ
-             }, ZZ)))
-           }), gZ.e.getId() === sZ.r.CUSTOM && (0, vZ.jsx)(CZ.b, {
-             folderName: null !== (ZZ = gZ.e.getFromFolderName()) && void 0 !== ZZ ? ZZ : null,
-             onTexturePackUpdated: function(ZZ) {
-               QZ(ZZ)
-             },
-             packOwner: "player"
+               className: "SmallTextBold",
+               children: [(0, Wh.jsx)(kh.b, {
+                 name: "list"
+               }), Bh]
+             }), (0, Wh.jsx)("div", {
+               className: "MatchBoardMeta SmallTextBold",
+               children: xh
+             }), (0, Wh.jsx)(vh.j, {
+               className: "MatchBoardClose",
+               onClick: nh.p
+             })]
+           }), (0, Wh.jsx)("div", {
+             className: "MatchBoardColumns",
+             children: Th
+           }), Hh && (0, Wh.jsx)("footer", {
+             className: "MatchBoardFooter SmallTextBold",
+ ... (1 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L958-L961` → after: `L975-L981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L975-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L975-L981) · [Before (L958-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L958-L961)

```diff
-         id: fZ,
-         isSelected: QZ,
-         setSelected: pZ,
-         disabled: gZ = !1
+         columns: bh,
+         teamStyle: Bh,
+         rows: xh,
+         getRowKey: kh,
+         renderRow: vh,
+         className: Zh,
+         card: nh = !1
```

#### 48. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L963-L978` → after: `L983-L985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L983-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L983-L985) · [Before (L963-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L963-L978)

```diff
-       const [IZ, CZ] = (0, GZ.useState)(!0), [KZ, uZ] = (0, GZ.useState)(""), [qZ, zZ] = (0, GZ.useState)(""), [hZ, oZ] = (0, GZ.useState)(""), nZ = (0, GZ.useRef)({});
-       return (0, GZ.useEffect)((() => {
-         (0, aZ.k)(fZ).then((ZZ => {
-           var fZ;
-           ZZ && (nZ.current = ZZ, CZ(!1), uZ(nZ.current.metaData.name), zZ(nZ.current.metaData.author), oZ(null !== (fZ = nZ.current.metaData.previewImage) && void 0 !== fZ ? fZ : ""))
-         })).catch((ZZ => {
-           console.warn(`Failed to fetch texture pack ${fZ}`, ZZ)
-         }))
-       }), [fZ]), (0, vZ.jsxs)(rZ.d, {
-         level: 3,
-         "data-pad-focusable": !0,
-         "aria-disabled": gZ || void 0,
-         className: yZ()("TexturePack", {
-           Selected: QZ,
-           Custom: fZ === sZ.r.CUSTOM,
-           Disabled: gZ
+       const oh = (0, Wh.jsx)(Rh.b, {
+         className: Vh()("MatchBoardTable", {
+           Team: void 0 !== Bh
```

#### 49. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L980-L997` → after: `L987-L1001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L987-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L987-L1001) · [Before (L980-L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L980-L997)

```diff
-         onClick: () => {
-           IZ || gZ || pZ(nZ.current)
-         },
-         children: [(0, vZ.jsx)("div", {
-           className: "TexturePackBg",
-           style: {
-             backgroundImage: hZ ? `url(${hZ})` : void 0
-           }
-         }), IZ && (0, vZ.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, vZ.jsx)(NZ.d, {})
-         }), !IZ && KZ && (0, vZ.jsx)("div", {
-           className: "TexturePackName",
-           children: KZ
-         }), !IZ && qZ && (0, vZ.jsx)("div", {
-           className: "TexturePackAuthor",
- ... (2 more removed lines; see GitHub link above)
+         columns: bh,
+         rows: xh,
+         getRowKey: kh,
+         renderRow: vh
+       });
+       return nh ? (0, Wh.jsx)(Oh.c, {
+         level: 2,
+         surface: "content",
+         className: Vh()("MatchBoardColumn", Zh),
+         style: Bh,
+         children: oh
+       }) : (0, Wh.jsx)("div", {
+         className: Vh()("MatchBoardColumn", Zh),
+         style: Bh,
+         children: oh
```

#### 50. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1029-L1054` → after: `L1006-L1038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1006-L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1006-L1038) · [Before (L1029-L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1029-L1054)

```diff
-       return sZ.map((fZ => fZ(ZZ)))
-     }
-     const NZ = sZ.map((ZZ => new Set(aZ.h.map(ZZ)).size));
- 
-     function gZ(ZZ) {
-       const fZ = sZ.map((fZ => new Set(ZZ.map(fZ)))),
-         QZ = fZ.reduce(((ZZ, fZ) => ZZ * fZ.size), 1),
-         aZ = fZ.every(((ZZ, fZ) => 1 === ZZ.size || ZZ.size === NZ[fZ]));
-       if (QZ === ZZ.length && aZ) return [sZ.filter(((ZZ, QZ) => 1 === fZ[QZ].size)).map((fZ => fZ(ZZ[0])))];
-       let GZ = null;
-       for (let pZ = 0; pZ < sZ.length; pZ++) {
-         if (1 === fZ[pZ].size) continue;
-         const QZ = IZ(ZZ, sZ[pZ]).flatMap(gZ);
-         (null === GZ || QZ.length < GZ.length) && (GZ = QZ)
-       }
-       return GZ
- ... (10 more removed lines; see GitHub link above)
+       let {
+         playerId: bh,
+         name: Bh,
+         mine: xh,
+         dead: kh,
+         values: Oh,
+         lead: vh,
+         note: Zh,
+         style: Rh
+       } = hh;
+       return (0, Wh.jsxs)("tr", {
+         className: Vh()({
+           Mine: xh,
+           Dead: kh
+         }),
+         style: Rh,
+ ... (17 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1057` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1041) · [Before (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1057)

```diff
-   39461: (ZZ, fZ, QZ) => {
+   66153: (hh, bh, Bh) => {
```

#### 52. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1059-L1060` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1043) · [Before (L1059-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1059-L1060)

```diff
-       d: () => gZ,
-       g: () => IZ
+       b: () => Rh
```

#### 53. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1062-L1063` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1045) · [Before (L1062-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1062-L1063)

```diff
-     var aZ = QZ(1581),
-       sZ = (QZ(74), QZ(1360)),
+     var xh = Bh(1326),
```

#### 54. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1065-L1068` → after: `L1047-L1050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1047-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1047-L1050) · [Before (L1065-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1065-L1068)

```diff
-       pZ = QZ(8518),
-       yZ = QZ(481),
-       rZ = QZ(1509),
-       NZ = QZ(1395);
+       kh = Bh(1835),
+       Oh = Bh(1364);
+     const vh = 19,
+       Zh = 2 * Math.PI * vh;
```

#### 55. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1072-L1075` → after: `L1054-L1057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1054-L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1054-L1057) · [Before (L1072-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1072-L1075)

```diff
-         value: fZ,
-         onChange: QZ,
-         showAll: sZ,
-         disabled: gZ = !1
+         secondsLeft: bh,
+         totalSeconds: Bh,
+         done: xh,
+         className: Rh
```

#### 56. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1077-L1079` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1059) · [Before (L1077-L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1077-L1079)

```diff
-       const {
-         t: IZ
-       } = (0, rZ.J)();
+       const nh = Bh > 0 ? Math.min(1, bh / Bh) : 0;
```

#### 57. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1081-L1103` → after: `L1061-L1081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1061-L1081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1061-L1081) · [Before (L1081-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1081-L1103)

```diff
-         className: GZ()("BloxdForm GamemodeForm", {
-           BasicOptions: !sZ
-         }),
-         children: [(0, NZ.jsx)("div", {
-           className: "SectionTitle",
-           children: IZ("classic:defaultGamemode")
-         }), (0, NZ.jsx)(aZ.d, {
-           level: 2,
-           className: "SectionBody",
-           children: pZ.x.map((ZZ => sZ || (0, pZ.q)(ZZ) ? (0, NZ.jsx)("button", {
-             type: "button",
-             className: GZ()("WorldGamemode", {
-               Selected: fZ === ZZ
-             }),
-             disabled: gZ,
-             onClick: () => {
- ... (7 more removed lines; see GitHub link above)
+         className: Vh()("MatchCountdownRing", Rh),
+         children: [(0, Oh.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, Oh.jsx)("circle", {
+             className: "MatchCountdownRingTrack",
+             cx: "22",
+             cy: "22",
+             r: vh
+           }), (0, Oh.jsx)("circle", {
+             className: "MatchCountdownRingFill",
+             cx: "22",
+             cy: "22",
+             r: vh,
+             strokeDasharray: Zh,
+             strokeDashoffset: Zh * (1 - (xh ? 0 : nh))
+           })]
+ ... (5 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1110-L1115` → after: `L1098-L1102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1098-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1098-L1102) · [Before (L1110-L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1110-L1115)

```diff
-         mapTypes: fZ,
-         value: QZ,
-         onChange: sZ,
-         showAll: gZ,
-         disabled: IZ = !1,
-         children: CZ
+         killerId: bh,
+         eyebrow: Bh,
+         title: Zh,
+         detail: Rh,
+         state: nh
```

#### 59. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1117-L1144` → after: `L1104-L1134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1104-L1134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1104-L1134) · [Before (L1117-L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1117-L1144)

```diff
-       const {
-         t: KZ
-       } = (0, rZ.J)();
-       return (0, NZ.jsxs)("div", {
-         className: GZ()("BloxdForm MapTypeForm", {
-           BasicOptions: !gZ
-         }),
-         children: [(0, NZ.jsx)("div", {
-           className: "SectionTitle",
-           children: KZ("customLobby:mapType")
-         }), (0, NZ.jsx)(aZ.d, {
-           level: 2,
-           className: "SectionBody",
-           children: fZ.map((ZZ => gZ || (0, pZ.s)(ZZ) ? (0, NZ.jsx)("button", {
-             type: "button",
-             className: GZ()("MapType", {
- ... (12 more removed lines; see GitHub link above)
+       return (0, vh.jsxs)(Vh.c, {
+         level: 3,
+         surface: "panel",
+         className: "MatchDeathKiller",
+         children: [null !== bh && (0, vh.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, vh.jsx)(Oh.e, {
+             playerId: bh
+           })
+         }), null === bh && (0, vh.jsx)("div", {
+           className: "MatchDeathHead MatchDeathSkull",
+           children: (0, vh.jsx)(xh.b, {
+             name: "skull"
+           })
+         }), (0, vh.jsxs)("div", {
+           className: "MatchDeathWho",
+ ... (15 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1148` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1138) · [Before (L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1148)

```diff
-   8598: (ZZ, fZ, QZ) => {
+   66147: (hh, bh, Bh) => {
```

#### 61. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1150-L1152` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1140) · [Before (L1150-L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1150-L1152)

```diff
-       e: () => aZ.h,
-       h: () => sZ,
-       k: () => aZ.q
+       b: () => kh
```

#### 62. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1154-L1167` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1142-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1142-L1143) · [Before (L1154-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1154-L1167)

```diff
-     var aZ = QZ(8604);
-     const sZ = [!1, !0].flatMap((ZZ => ["terrain", "liquid", "model", "sky"].map((fZ => ({
-       strict: ZZ,
-       program: fZ
-     })))))
-   },
-   8626: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       return pZ(ZZ, fZ)
-     }
- 
-     function sZ(ZZ, fZ) {
-       return pZ(GZ(ZZ), GZ(fZ))
-     }
+     var xh = Bh(52),
+       Vh = Bh(4905);
```

#### 63. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1170-L1189` → after: `L1146-L1152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1146-L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1146-L1152) · [Before (L1170-L1189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1170-L1189)

```diff
-       var fZ, QZ, aZ, sZ, GZ;
-       return {
-         textureOverrides: null !== (fZ = ZZ.textureOverrides) && void 0 !== fZ ? fZ : {},
-         modelOverrides: null !== (QZ = ZZ.modelOverrides) && void 0 !== QZ ? QZ : {},
-         skyBoxes: null !== (aZ = ZZ.skyBoxes) && void 0 !== aZ ? aZ : {},
-         customCss: null !== (sZ = ZZ.customCss) && void 0 !== sZ ? sZ : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (GZ = ZZ.animations) && void 0 !== GZ ? GZ : {}
-       }
-     }
- 
-     function pZ(ZZ, fZ) {
-       if (ZZ === fZ) return !0;
-       if ("object" !== typeof ZZ || "object" !== typeof fZ || null === ZZ || null === fZ || Array.isArray(ZZ) !== Array.isArray(fZ)) return !1;
- ... (4 more removed lines; see GitHub link above)
+       (0, xh.useEffect)((() => {
+         if (!hh) return;
+         const bh = (0, Vh.M)(Vh.H);
+         return () => {
+           bh(), (0, Vh.l)()
+         }
+       }), [hh])
```

#### 64. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1196` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1155) · [Before (L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1196)

```diff
-   8618: (ZZ, fZ, QZ) => {
+   66141: (hh, bh, Bh) => {
```

#### 65. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1198-L1199` → after: `L1157-L1158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1157-L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1157-L1158) · [Before (L1198-L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1198-L1199)

```diff
-       d: () => pZ,
-       f: () => yZ
+       b: () => kh,
+       e: () => Oh
```

#### 66. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1201-L1203` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1160-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1160-L1161) · [Before (L1201-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1201-L1203)

```diff
-     var aZ = QZ(3085),
-       sZ = QZ(8626);
-     let GZ = null;
+     var xh = Bh(52);
+     const Vh = 3e3;
```

#### 67. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1205-L1208` → after: `L1163-L1164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1163-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1163-L1164) · [Before (L1205-L1208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1205-L1208)

```diff
-     function pZ(ZZ) {
-       GZ = {
-         pack: ZZ.metaData.id === aZ.e ? null : ZZ
-       }
+     function kh(hh, bh) {
+       return hh >= bh - Vh
```

#### 68. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1211-L1212` → after: `L1167-L1176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1167-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1167-L1176) · [Before (L1211-L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1211-L1212)

```diff
-     function yZ(ZZ) {
-       return !(null === GZ || !(0, sZ.e)(GZ.pack, ZZ)) && (GZ = null, !0)
+     function Oh(hh, bh) {
+       var Bh;
+       const Vh = (0, xh.useRef)(performance.now()),
+         Oh = (0, xh.useRef)(bh);
+       !bh && Oh.current && (Vh.current = performance.now()), Oh.current = bh;
+       const vh = (0, xh.useRef)(null);
+       return hh && kh(hh.at, Vh.current) && (vh.current = {
+         diedAt: Vh.current,
+         wire: hh.wire
+       }), (null === (Bh = vh.current) || void 0 === Bh ? void 0 : Bh.diedAt) === Vh.current ? vh.current.wire : null
```

#### 69. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1215` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1179) · [Before (L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1215)

```diff
-   8518: (ZZ, fZ, QZ) => {
+   66128: (hh, bh, Bh) => {
```

#### 70. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1217-L1229` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1181) · [Before (L1217-L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1217-L1229)

```diff
-       B: () => NZ,
-       d: () => pZ,
-       e: () => sZ,
-       g: () => IZ,
-       i: () => CZ,
-       j: () => qZ,
-       m: () => rZ,
-       n: () => aZ,
-       p: () => KZ,
-       q: () => vZ,
-       s: () => uZ,
-       w: () => GZ,
-       x: () => yZ
+       e: () => kh
```

#### 71. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1231-L1262` → after: `L1183-L1188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1183-L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1183-L1188) · [Before (L1231-L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1231-L1262)

```diff
-     const aZ = ["public", "unlisted", "private"],
-       sZ = {
-         public: "Public",
-         unlisted: "Unlisted",
-         private: "Private"
-       },
-       GZ = 20,
-       pZ = {
-         adminLocked: "Lobby was locked by a Bloxd admin.",
-         banned: "Banned from lobby.",
-         private: "Lobby was locked by owner.",
-         notWhitelisted: "Only players on this world's whitelist can join."
-       },
-       yZ = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
-       rZ = ["default", "customSchematic"],
-       NZ = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
- ... (16 more removed lines; see GitHub link above)
+     var xh = Bh(66107);
+     const Vh = {
+       offsetVar: "--clientGameKillfeedOffset",
+       gapRem: .3,
+       find: () => document.querySelector(".InGameUi .Killfeed")
+     };
```

#### 72. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1264-L1265` → after: `L1190-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1190-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1190-L1191) · [Before (L1264-L1265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1264-L1265)

```diff
-     function uZ(ZZ) {
-       return IZ.includes(ZZ)
+     function kh(hh, bh) {
+       (0, xh.e)(null === bh ? null : hh, bh, Vh)
```

#### 73. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1269-L1272` → after: `L1194-L1198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1194-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1194-L1198) · [Before (L1269-L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1269-L1272)

```diff
-   8564: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8567);
- 
-     function sZ() {}
+   66137: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Vh
+     });
+     var xh = Bh(52);
```

#### 74. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1274-L1279` → after: `L1200-L1207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1200-L1207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1200-L1207) · [Before (L1274-L1279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1274-L1279)

```diff
-     function GZ() {}
-     GZ.resetWarningCache = sZ, ZZ.exports = function() {
-       function ZZ(ZZ, fZ, QZ, sZ, GZ, pZ) {
-         if (pZ !== aZ) {
-           var yZ = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw yZ.name = "Invariant Violation", yZ
+     function Vh(hh) {
+       const [bh, Bh] = (0, xh.useReducer)((hh => hh + 1), 0);
+       (0, xh.useEffect)((() => {
+         const bh = hh - performance.now();
+         if (0 === hh || bh <= 0) return;
+         const xh = window.setTimeout(Bh, Math.ceil(bh));
+         return () => {
+           window.clearTimeout(xh)
```

#### 75. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1281-L1310` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1209) · [Before (L1281-L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1281-L1310)

```diff
-       }
- 
-       function fZ() {
-         return ZZ
-       }
-       ZZ.isRequired = ZZ;
-       var QZ = {
-         array: ZZ,
-         bigint: ZZ,
-         bool: ZZ,
-         func: ZZ,
-         number: ZZ,
-         object: ZZ,
-         string: ZZ,
-         symbol: ZZ,
-         any: ZZ,
- ... (14 more removed lines; see GitHub link above)
+       }), [hh, bh])
```

#### 76. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1313-L1320` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1212) · [Before (L1313-L1320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1313-L1320)

```diff
-   8558: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ(8564)()
-   },
-   8567: ZZ => {
-     ZZ.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   39451: () => {},
-   8604: (ZZ, fZ, QZ) => {
+   66076: (hh, bh, Bh) => {
```

#### 77. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1323-L1331` → after: `L1216-L1218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1216-L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1216-L1218) · [Before (L1323-L1331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1323-L1331)

```diff
-       e: () => pZ,
-       h: () => aZ,
-       l: () => uZ,
-       m: () => IZ,
-       q: () => sZ,
-       s: () => GZ,
-       v: () => NZ,
-       y: () => gZ,
-       z: () => CZ
+       f: () => Oh,
+       i: () => xh,
+       k: () => Vh
```

#### 78. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1333-L1400` → after: `L1220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1220) · [Before (L1333-L1400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1333-L1400)

```diff
-     const aZ = 5;
- 
-     function sZ(ZZ) {
-       return ZZ === aZ
-     }
- 
-     function GZ(ZZ) {
-       return [...ZZ.features]
-     }
-     const pZ = 262144,
-       yZ = 256,
-       rZ = 256;
- 
-     function NZ(ZZ) {
-       if ("object" !== typeof ZZ || null === ZZ || Array.isArray(ZZ)) return "The pack has no files.";
-       const fZ = [];
- ... (52 more removed lines; see GitHub link above)
+     const xh = "lobbyMapVote";
```

#### 79. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1403-L1499` → after: `L1223-L1224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1223-L1224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/144.js#L1223-L1224) · [Before (L1403-L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/144.js#L1403-L1499)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const aZ = new Map;
-       fZ.forEach(((ZZ, fZ) => {
-         let {
-           numAnimStates: QZ,
-           animStartIdx: sZ
-         } = ZZ;
-         for (let GZ = 1; GZ < QZ; GZ++) aZ.set(sZ + GZ - 1, fZ)
-       }));
-       const sZ = Object.entries(ZZ),
-         GZ = new Map;
-       for (const [uZ, qZ] of sZ) {
-         const ZZ = vZ.exec(uZ);
-         "1" === ZZ?.[2] && GZ.set(ZZ[1], qZ + 1)
-       }
-       const pZ = ZZ => {
- ... (81 more removed lines; see GitHub link above)
+       const Bh = hh.reduce(((hh, bh) => hh + bh[5]), 0);
+       return 0 === Bh ? 0 === hh.length ? 0 : Math.round(100 / hh.length) : Math.round(hh[bh][5] / Bh * 100)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (94 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 1. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L2)

```diff
- export const ids = [145, 149];
+ export const ids = [145, 150];
```

#### 2. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4` → after: `L4-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L4-L519) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L4)

```diff
-   39455: (ZZ, fZ, QZ) => {
+   39392: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       CreateCustomLobby: () => Sh
+     });
+     var xh = Bh(1546),
+       Vh = (Bh(39396), Bh(8533)),
+       kh = Bh(52),
+       Oh = Bh(2240),
+       vh = Bh(1326),
+       Zh = Bh.n(vh),
+       Rh = Bh(5858),
+       nh = Bh(1391),
+       oh = Bh(1473),
+       Wh = Bh(3127),
+       Th = Bh(1924),
+       Hh = Bh(39404),
+ ... (500 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L9-L17` → after: `L524-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L524-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L524-L532) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L9-L17)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1782),
-       GZ = QZ(1509),
-       pZ = QZ(1923),
-       yZ = QZ(6908),
-       rZ = QZ(8501),
-       NZ = QZ(1581),
-       gZ = QZ(1599),
-       IZ = QZ(1395);
+     var xh = Bh(52),
+       Vh = Bh(1804),
+       kh = Bh(1467),
+       Oh = Bh(1937),
+       vh = Bh(6975),
+       Zh = Bh(8513),
+       Rh = Bh(1546),
+       nh = Bh(1569),
+       oh = Bh(1364);
```

#### 4. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L29` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L544) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L29)

```diff
-       } = (0, GZ.J)();
+       } = (0, kh.D)();
```

#### 5. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L32` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L547) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L32)

```diff
-         children: [fZ && (0, IZ.jsx)(pZ.d, {}), !fZ && 0 === QZ.length && (0, IZ.jsx)("div", {
+         children: [bh && (0, oh.jsx)(Oh.c, {}), !bh && 0 === Bh.length && (0, oh.jsx)("div", {
```

#### 6. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L35` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L550) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L35)

```diff
-         }), !fZ && QZ.map((ZZ => (0, IZ.jsx)(yZ.f, {
+         }), !bh && Bh.map((hh => (0, oh.jsx)(vh.g, {
```

#### 7. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L64` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L579) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L64)

```diff
-       } = (0, GZ.J)(), [yZ, KZ] = (0, aZ.useState)(null);
+       } = (0, kh.D)(), [vh, Th] = (0, xh.useState)(null);
```

#### 8. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L68` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L583) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L68)

```diff
-           children: [(0, IZ.jsx)(gZ.d, {
+           children: [(0, oh.jsx)(nh.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L77` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L592) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L77)

```diff
-             }), (0, IZ.jsx)(NZ.d, {
+             }), (0, oh.jsx)(Rh.c, {
```

#### 10. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L90` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L605) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L90)

```diff
-         }), null !== yZ && (0, IZ.jsx)(rZ.e, {
+         }), null !== vh && (0, oh.jsx)(Zh.g, {
```

#### 11. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L121` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L636) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L121)

```diff
-   8475: (ZZ, fZ, QZ) => {
+   8484: (hh, bh, Bh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L123` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L638) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L123)

```diff
-       e: () => CZ
+       c: () => Wh
```

#### 13. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L125` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L640) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L125)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 14. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L127-L133` → after: `L642-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L642-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L642-L648) · [Before (L127-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L127-L133)

```diff
-       GZ = QZ(1829),
-       pZ = QZ(1923),
-       yZ = QZ(5619),
-       rZ = QZ(826),
-       NZ = QZ(5596),
-       gZ = QZ(6945),
-       IZ = QZ(1395);
+       kh = Bh(1835),
+       Oh = Bh(1937),
+       vh = Bh(5793),
+       Zh = Bh(810),
+       Rh = Bh(5768),
+       nh = Bh(7014),
+       oh = Bh(1364);
```

#### 15. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L137` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L652-L653) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L137)

```diff
-         game: fZ
+         game: bh,
+         defer: Bh = !1
```

#### 16. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L140-L141` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L656-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L656-L659) · [Before (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L140-L141)

```diff
-         aZ = (0, NZ.d)(fZ, QZ),
-         CZ = (0, yZ.g)(aZ),
+         Wh = (0, Rh.e)(bh, xh),
+         Th = (0, vh.f)(Wh, {
+           defer: Bh
+         }),
```

#### 17. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L145` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L663) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L145)

```diff
-         children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
+         children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
```

#### 18. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L148` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L666) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L148)

```diff
-           className: sZ()("SchematicImage", gZ.i, {
+           className: Vh()("SchematicImage", nh.e, {
```

#### 19. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L151-L152` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L669-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L669-L670) · [Before (L151-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L151-L152)

```diff
-           style: (0, gZ.e)(CZ),
-           children: (0, IZ.jsx)(gZ.c, {
+           style: (0, nh.d)(Th),
+           children: (0, oh.jsx)(nh.b, {
```

#### 20. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L157` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L675) · [Before (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L157)

```diff
-           children: (0, IZ.jsx)(GZ.d, {
+           children: (0, oh.jsx)(kh.b, {
```

#### 21. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L164` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L682) · [Before (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L164)

```diff
-   8587: (ZZ, fZ, QZ) => {
+   8599: (hh, bh, Bh) => {
```

#### 22. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L166` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L684) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L166)

```diff
-       b: () => qZ
+       e: () => fh
```

#### 23. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L168-L169` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L686-L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L686-L687) · [Before (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L168-L169)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     var xh = Bh(52),
+       Vh = Bh(1326),
```

#### 24. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L171-L180` → after: `L689-L698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L689-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L689-L698) · [Before (L171-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L171-L180)

```diff
-       pZ = QZ(8552),
-       yZ = QZ(1923),
-       rZ = QZ(1509),
-       NZ = QZ(6565),
-       gZ = QZ(6719),
-       IZ = QZ(1829),
-       CZ = QZ(6574),
-       KZ = QZ(8596),
-       vZ = QZ(8610),
-       uZ = QZ(1395);
+       Oh = Bh(8563),
+       vh = Bh(1937),
+       Zh = Bh(1467),
+       Rh = Bh(6658),
+       nh = Bh(6811),
+       oh = Bh(1835),
+       Wh = Bh(6666),
+       Th = Bh(8606),
+       Hh = Bh(8624),
+       th = Bh(1364);
```

#### 25. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L192` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L710) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L192)

```diff
-       } = (0, rZ.J)(), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)([]), SZ = (0, aZ.useRef)(null);
+       } = (0, Zh.D)(), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(null), [Yh, Qh] = (0, xh.useState)([]), Lh = (0, xh.useRef)(null);
```

#### 26. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L199-L200` → after: `L717-L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L717-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L717-L718) · [Before (L199-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L199-L200)

```diff
-           } = await (0, NZ.n)(ZZ);
-           if ("customGame" === hZ && (0, gZ.g)(fZ)) return void bZ(oZ(gZ.b));
+           } = await (0, Rh.r)(hh);
+           if ("customGame" === Kh && (0, nh.i)(bh)) return void ih(mh(nh.c));
```

#### 27. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L214` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L732) · [Before (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L214)

```diff
-             return (0, KZ.h)(oZ, fZ, QZ)
+             return (0, Th.e)(mh, bh, Bh)
```

#### 28. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L219` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L737) · [Before (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L219)

```diff
-               aZ && QZ.e(299).then((() => QZ(40076))).then((QZ => {
+               xh && Bh.e(301).then((() => Bh(40019))).then((Bh => {
```

#### 29. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L236-L237` → after: `L754-L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L754-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L754-L755) · [Before (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L236-L237)

```diff
-             const ZZ = "customTexturePack:invalidPack" !== fZ.translationKey || (0, vZ.e)() ? fZ.translationKey : "customTexturePack:invalidPackZip";
-             bZ((0, KZ.h)(oZ, ZZ, fZ.params))
+             const hh = "customTexturePack:invalidPack" !== bh.translationKey || (0, Hh.f)() ? bh.translationKey : "customTexturePack:invalidPackZip";
+             ih((0, Th.e)(mh, hh, bh.params))
```

#### 30. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L248` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L766) · [Before (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L248)

```diff
-       } = (0, pZ.c)({
+       } = (0, Oh.b)({
```

#### 31. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L288` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L806) · [Before (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L288)

```diff
-             children: (0, uZ.jsx)(yZ.d, {})
+             children: (0, th.jsx)(vh.c, {})
```

#### 32. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L292` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L810) · [Before (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L292)

```diff
-               children: (0, uZ.jsx)(IZ.d, {
+               children: (0, th.jsx)(oh.b, {
```

#### 33. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L302` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L820) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L302)

```diff
-               children: (0, uZ.jsx)(IZ.d, {
+               children: (0, th.jsx)(oh.b, {
```

#### 34. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L307` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L825) · [Before (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L307)

```diff
-               children: oZ((0, vZ.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+               children: mh((0, Hh.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
```

#### 35. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L309` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L827) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L309)

```diff
-           }), !nZ && (0, uZ.jsx)(vZ.c, {
+           }), !wh && (0, th.jsx)(Hh.d, {
```

#### 36. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L320` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L838) · [Before (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L320)

```diff
-   8610: (ZZ, fZ, QZ) => {
+   8624: (hh, bh, Bh) => {
```

#### 37. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L322-L323` → after: `L840-L841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L840-L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L840-L841) · [Before (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L322-L323)

```diff
-       c: () => gZ,
-       e: () => NZ
+       d: () => nh,
+       f: () => Rh
```

#### 38. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L325-L330` → after: `L843-L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L843-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L843-L848) · [Before (L325-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L325-L330)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1909),
-       GZ = QZ(1509),
-       pZ = QZ(116),
-       yZ = QZ(6489),
-       rZ = QZ(1395);
+     var xh = Bh(52),
+       Vh = Bh(1924),
+       kh = Bh(1467),
+       Oh = Bh(87),
+       vh = Bh(6586),
+       Zh = Bh(1364);
```

#### 39. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L344` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L862) · [Before (L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L344)

```diff
-       } = (0, GZ.J)(), IZ = (0, aZ.useRef)(null);
+       } = (0, kh.D)(), oh = (0, xh.useRef)(null);
```

#### 40. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L357` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L875) · [Before (L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L357)

```diff
-         }), NZ() && (0, rZ.jsx)(sZ.d, {
+         }), Rh() && (0, Zh.jsx)(Vh.c, {
```

#### 41. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L361` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L879) · [Before (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L361)

```diff
-         }), (0, rZ.jsx)(sZ.d, {
+         }), (0, Zh.jsx)(Vh.c, {
```

#### 42. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L364` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L882) · [Before (L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L364)

```diff
-             (0, yZ.d)(IZ.current)
+             (0, vh.g)(oh.current)
```

#### 43. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L371` → after: `L889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L889) · [Before (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L371)

```diff
-   8585: (ZZ, fZ, QZ) => {
+   8594: (hh, bh, Bh) => {
```

#### 44. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L373-L374` → after: `L891-L892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L891-L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L891-L892) · [Before (L373-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L373-L374)

```diff
-       b: () => uZ,
-       c: () => qZ
+       c: () => th,
+       g: () => fh
```

#### 45. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L376-L379` → after: `L894-L897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L894-L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L894-L897) · [Before (L376-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L376-L379)

```diff
-     var aZ = QZ(6565),
-       sZ = QZ(3085),
-       GZ = QZ(74),
-       pZ = QZ(1360),
+     var xh = Bh(6658),
+       Vh = Bh(3065),
+       kh = Bh(52),
+       Oh = Bh(1326),
```

#### 46. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L381-L387` → after: `L899-L905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L899-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L899-L905) · [Before (L381-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L381-L387)

```diff
-       rZ = QZ(1581),
-       NZ = QZ(1923),
-       gZ = QZ(6557),
-       IZ = QZ(1782),
-       CZ = QZ(8587),
-       KZ = QZ(8618),
-       vZ = QZ(1395);
+       Zh = Bh(1546),
+       Rh = Bh(1937),
+       nh = Bh(6654),
+       oh = Bh(1804),
+       Wh = Bh(8599),
+       Th = Bh(8630),
+       Hh = Bh(1364);
```

#### 47. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L394-L396` → after: `L912-L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L912-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L912-L914) · [Before (L394-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L394-L396)

```diff
-         gZ.e.setFromJson(ZZ, "player");
-         const QZ = gZ.e.saveTexturePack(),
-           aZ = gZ.e.toJson();
+         nh.c.setFromJson(hh, "player");
+         const Bh = nh.c.saveTexturePack(),
+           xh = nh.c.toJson();
```

#### 48. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L402-L403` → after: `L920-L921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L920-L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L920-L921) · [Before (L402-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L402-L403)

```diff
-         if (gZ.e.getId() !== ZZ.metaData.id) {
-           if (gZ.e.getId() === sZ.r.CUSTOM && gZ.e.getFromFolderName()) {
+         if (nh.c.getId() !== hh.metaData.id) {
+           if (nh.c.getId() === Vh.n.CUSTOM && nh.c.getFromFolderName()) {
```

#### 49. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L419` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L937) · [Before (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L419)

```diff
-         rZ = [yZ, ...Object.values(sZ.r).filter((ZZ => ZZ !== yZ))];
+         Zh = [vh, ...Object.values(Vh.n).filter((hh => hh !== vh))];
```

#### 50. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L427` → after: `L945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L945) · [Before (L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L427)

```diff
-               isSelected: ZZ === gZ.e.getId(),
+               isSelected: hh === nh.c.getId(),
```

#### 51. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L430-L431` → after: `L948-L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L948-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L948-L949) · [Before (L430-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L430-L431)

```diff
-           }), gZ.e.getId() === sZ.r.CUSTOM && (0, vZ.jsx)(CZ.b, {
-             folderName: null !== (ZZ = gZ.e.getFromFolderName()) && void 0 !== ZZ ? ZZ : null,
+           }), nh.c.getId() === Vh.n.CUSTOM && (0, Hh.jsx)(Wh.e, {
+             folderName: null !== (hh = nh.c.getFromFolderName()) && void 0 !== hh ? hh : null,
```

#### 52. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L450` → after: `L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L968) · [Before (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L450)

```diff
-         (0, aZ.k)(fZ).then((ZZ => {
+         (0, xh.o)(bh).then((hh => {
```

#### 53. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L452` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L970) · [Before (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L452)

```diff
-           ZZ && (nZ.current = ZZ, CZ(!1), uZ(nZ.current.metaData.name), zZ(nZ.current.metaData.author), oZ(null !== (fZ = nZ.current.metaData.previewImage) && void 0 !== fZ ? fZ : ""))
+           hh && (wh.current = hh, Wh(!1), th(wh.current.metaData.name), Xh(wh.current.metaData.author), mh(null !== (bh = wh.current.metaData.previewImage) && void 0 !== bh ? bh : ""))
```

#### 54. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L454` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L972) · [Before (L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L454)

```diff
-           console.warn(`Failed to fetch texture pack ${fZ}`, ZZ)
+           console.warn(`Failed to fetch texture pack ${bh}`, hh)
```

#### 55. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L456` → after: `L974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L974) · [Before (L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L456)

```diff
-       }), [fZ]), (0, vZ.jsxs)(rZ.d, {
+       }), [bh]), (0, Hh.jsxs)(Zh.c, {
```

#### 56. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L462` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L980) · [Before (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L462)

```diff
-           Custom: fZ === sZ.r.CUSTOM,
+           Custom: bh === Vh.n.CUSTOM,
```

#### 57. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L471` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L989) · [Before (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L471)

```diff
-             backgroundImage: hZ ? `url(${hZ})` : void 0
+             backgroundImage: Kh ? `url(${Kh})` : void 0
```

#### 58. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L475` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L993) · [Before (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L475)

```diff
-           children: (0, vZ.jsx)(NZ.d, {})
+           children: (0, Hh.jsx)(Rh.c, {})
```

#### 59. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L486` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1004) · [Before (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L486)

```diff
-   8596: (ZZ, fZ, QZ) => {
+   8606: (hh, bh, Bh) => {
```

#### 60. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L489-L490` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1008) · [Before (L489-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L489-L490)

```diff
-       e: () => pZ,
-       h: () => GZ
+       e: () => kh
```

#### 61. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L492` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1010) · [Before (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L492)

```diff
-     var aZ = QZ(8598);
+     var xh = Bh(8612);
```

#### 62. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L498` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1016) · [Before (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L498)

```diff
-       for (const sZ in QZ) aZ[sZ] = `\0${sZ}\0`;
+       for (const Vh in Bh) xh[Vh] = `\0${Vh}\0`;
```

#### 63. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L503` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1021) · [Before (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L503)

```diff
-       return null === ZZ.file ? null : ZZ.line > 0 ? `${ZZ.file}:${ZZ.line}` : ZZ.file
+       return null === hh.file ? null : hh.line > 0 ? `${hh.file}:${hh.line}` : hh.file
```

#### 64. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L516` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1034) · [Before (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L516)

```diff
-     const NZ = sZ.map((ZZ => new Set(aZ.h.map(ZZ)).size));
+     const Rh = Vh.map((hh => new Set(xh.i.map(hh)).size));
```

#### 65. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L537` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1055) · [Before (L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L537)

```diff
-         QZ.set(ZZ, [...null !== (aZ = QZ.get(ZZ)) && void 0 !== aZ ? aZ : [], sZ])
+         Bh.set(hh, [...null !== (xh = Bh.get(hh)) && void 0 !== xh ? xh : [], Vh])
```

#### 66. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L542-L544` → after: `L1060-L1063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1060-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1060-L1063) · [Before (L542-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L542-L544)

```diff
-   55492: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       runClientGameMessage: () => kZ
+   39413: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => nh,
+       f: () => oh
```

#### 67. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L546-L552` → after: `L1065-L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1065-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1065-L1066) · [Before (L546-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L546-L552)

```diff
-     var aZ = QZ(3455),
-       sZ = QZ(164),
-       GZ = QZ(3493),
-       pZ = QZ(1756),
-       yZ = QZ(39455),
-       rZ = QZ(8552),
-       NZ = QZ(1360),
+     var xh = Bh(1546),
+       Vh = (Bh(52), Bh(1326)),
```

#### 68. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L554-L562` → after: `L1068-L1071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1068-L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1068-L1071) · [Before (L554-L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L554-L562)

```diff
-       IZ = QZ(74),
-       CZ = QZ(1782),
-       KZ = QZ(1909),
-       vZ = QZ(167),
-       uZ = QZ(1509),
-       qZ = QZ(1829),
-       zZ = QZ(1581),
-       hZ = QZ(1599),
-       oZ = QZ(1395);
+       Oh = Bh(8533),
+       vh = Bh(429),
+       Zh = Bh(1467),
+       Rh = Bh(1364);
```

#### 69. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L566` → after: `L1075-L1078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1075-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1075-L1078) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L566)

```diff
-         onFilePicked: fZ
+         value: bh,
+         onChange: Bh,
+         showAll: Vh,
+         disabled: nh = !1
```

#### 70. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L570-L579` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1082) · [Before (L570-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L570-L579)

```diff
-       } = (0, uZ.J)(), [aZ, sZ] = (0, IZ.useState)(null), {
-         getRootProps: GZ,
-         getInputProps: pZ,
-         isDragActive: yZ
-       } = (0, rZ.c)({
-         onDrop: ZZ => {
-           ZZ.length > 0 && sZ(ZZ[0])
-         },
-         useFsAccessApi: !1
-       }), NZ = aZ && aZ.size > 1024 * vZ.Lc;
+       } = (0, Zh.D)();
```

#### 71. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L581-L738` → after: `L1084-L1100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1084-L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1084-L1100) · [Before (L581-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L581-L738)

```diff
-         className: "SchematicUploadContainer",
-         children: [(0, oZ.jsxs)("div", {
-           ...GZ({
-             className: gZ()("SchematicUpload", {
-               ActiveDrag: yZ
-             })
-           }),
-           children: [(0, oZ.jsx)("input", {
-             ...pZ({
-               accept: ".bloxdschem"
-             })
-           }), !yZ && aZ ? (0, oZ.jsxs)(oZ.Fragment, {
-             children: [(0, oZ.jsx)("div", {
-               className: gZ()("SchematicUploadIcon", "Active", {
-                 TooBig: NZ
-               }),
- ... (142 more removed lines; see GitHub link above)
+         className: kh()("BloxdForm GamemodeForm", {
+           BasicOptions: !Vh
+         }),
+         children: [(0, Rh.jsx)("div", {
+           className: "SectionTitle",
+           children: oh("classic:defaultGamemode")
+         }), (0, Rh.jsx)(xh.c, {
+           level: 2,
+           className: "SectionBody",
+           children: Oh.E.map((hh => Vh || (0, Oh.B)(hh) ? (0, Rh.jsx)("button", {
+             type: "button",
+             className: kh()("WorldGamemode", {
+               Selected: bh === hh
+             }),
+             disabled: nh,
+             onClick: () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L740-L741` → after: `L1102-L1103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1102-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1102-L1103) · [Before (L740-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L740-L741)

```diff
-             onBack: () => {
-               gZ("choose")
+             style: {
+               "--background-image": `url(${vh.E[hh]})`
```

#### 73. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L743-L744` → after: `L1105-L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1105-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1105-L1106) · [Before (L743-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L743-L744)

```diff
-             prepopName: "existing" === qZ ? null === (fZ = QZ.find((ZZ => ZZ.schematicId === CZ))) || void 0 === fZ ? void 0 : fZ.name : null
-           })]
+             children: vh.A[hh]
+           }, hh) : null))
```

#### 74. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L751-L755` → after: `L1113-L1118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1113-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1113-L1118) · [Before (L751-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L751-L755)

```diff
-         type: fZ,
-         prepopName: QZ,
-         ownedSchematics: aZ,
-         onSubmit: sZ,
-         onBack: GZ
+         mapTypes: bh,
+         value: Bh,
+         onChange: Vh,
+         showAll: nh,
+         disabled: oh = !1,
+         children: Wh
```

#### 75. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L759-L764` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1122) · [Before (L759-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L759-L764)

```diff
-       } = (0, uZ.J)(), [yZ, rZ] = (0, IZ.useState)(""), [NZ, CZ] = (0, IZ.useState)(""), [vZ, qZ] = (0, IZ.useState)(null), [zZ, hZ] = (0, IZ.useState)(!0), nZ = ZZ => {
-         var sZ;
-         ZZ = null !== (sZ = ZZ) && void 0 !== sZ ? sZ : yZ;
-         const GZ = (0, WZ.nb)(ZZ, "new" === fZ || "existing" === fZ && ZZ !== QZ);
-         return GZ ? (qZ(pZ(GZ.translationKey, GZ.params)), !1) : "new" === fZ && aZ.find((fZ => fZ.name === ZZ)) ? (qZ(pZ("worldBuilder:schematicAlreadyExists")), !1) : (qZ(null), !0)
-       };
+       } = (0, Zh.D)();
```

#### 76. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L766-L819` → after: `L1124-L1138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1124-L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1124-L1138) · [Before (L766-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L766-L819)

```diff
-         className: "SaveSchematicWindow",
-         children: [(0, oZ.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: pZ("general:name")
-         }), (0, oZ.jsx)(bZ.e, {
-           className: gZ()("SaveSchematicName", {
-             Error: vZ
-           }),
-           forcedText: QZ,
-           onValueChange: ZZ => {
-             rZ(ZZ), nZ(ZZ)
-           },
-           placeholderText: pZ("worldBuilder:schematicNamePlaceholder"),
-           maxLength: WZ.fb
-         }), (0, oZ.jsx)("h2", {
-           className: gZ()("SaveSchematicError", {
- ... (38 more removed lines; see GitHub link above)
+         className: kh()("BloxdForm MapTypeForm", {
+           BasicOptions: !nh
+         }),
+         children: [(0, Rh.jsx)("div", {
+           className: "SectionTitle",
+           children: Th("customLobby:mapType")
+         }), (0, Rh.jsx)(xh.c, {
+           level: 2,
+           className: "SectionBody",
+           children: bh.map((hh => nh || (0, Oh.C)(hh) ? (0, Rh.jsx)("button", {
+             type: "button",
+             className: kh()("MapType", {
+               Selected: Bh === hh
+             }),
+             disabled: oh,
```

#### 77. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L821-L943` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1140) · [Before (L821-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L821-L943)

```diff
-               nZ() && sZ(zZ, yZ, NZ)
-             },
-             children: pZ("file" === fZ ? "general:download" : "general:save")
-           }), (0, oZ.jsx)(KZ.M, {
-             className: "SaveSchematicButton",
-             onClick: GZ,
-             children: pZ("general:cancel")
-           })]
-         })]
-       })
-     }
-     var eZ = QZ(1957),
-       MZ = QZ(1559),
-       XZ = QZ(1428);
-     async function dZ(ZZ) {
-       var fZ;
- ... (107 more removed lines; see GitHub link above)
+               Vh(hh)
```

#### 78. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L945-L947` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1142-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1142-L1143) · [Before (L945-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L945-L947)

```diff
-             onClose: () => {
-               if (ZZ) return;
-               NZ("cancel", {})
+             style: {
+               "--background-image": `url(${vh.m[hh]})`
```

#### 79. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L949-L1052` → after: `L1145-L1148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1145-L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1145-L1148) · [Before (L949-L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L949-L1052)

```diff
-             onChosenEdit: (fZ, QZ, aZ, sZ) => {
-               const GZ = {
-                 schematicId: fZ,
-                 name: QZ,
-                 description: aZ,
-                 includeLobbyCode: sZ
-               };
-               ZZ = !0, dZ(fZ).then((ZZ => {
-                 if (ZZ) NZ("save-to-profile", GZ);
-                 else {
-                   NZ("cancel", {})
-                 }
-               }))
-             },
-             onChosenNew: (ZZ, fZ, QZ) => {
-               NZ("save-to-profile", {
- ... (88 more removed lines; see GitHub link above)
+             children: vh.l[hh]
+           }, hh) : null))
+         }), Wh]
+       })
```

#### 80. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1055` → after: `L1151-L1163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1151-L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1151-L1163) · [Before (L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L1055)

```diff
-   8626: (ZZ, fZ, QZ) => {
+   8612: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => xh.g,
+       i: () => Vh,
+       k: () => xh.n
+     });
+     var xh = Bh(8616);
+     const Vh = [!1, !0].flatMap((hh => ["terrain", "liquid", "model", "sky"].map((bh => ({
+       strict: hh,
+       program: bh
+     })))))
+   },
+   8634: (hh, bh, Bh) => {
```

#### 81. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1067-L1070` → after: `L1175-L1178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1175-L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1175-L1178) · [Before (L1067-L1070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L1067-L1070)

```diff
-         textureOverrides: null !== (fZ = ZZ.textureOverrides) && void 0 !== fZ ? fZ : {},
-         modelOverrides: null !== (QZ = ZZ.modelOverrides) && void 0 !== QZ ? QZ : {},
-         skyBoxes: null !== (aZ = ZZ.skyBoxes) && void 0 !== aZ ? aZ : {},
-         customCss: null !== (sZ = ZZ.customCss) && void 0 !== sZ ? sZ : {
+         textureOverrides: null !== (bh = hh.textureOverrides) && void 0 !== bh ? bh : {},
+         modelOverrides: null !== (Bh = hh.modelOverrides) && void 0 !== Bh ? Bh : {},
+         skyBoxes: null !== (xh = hh.skyBoxes) && void 0 !== xh ? xh : {},
+         customCss: null !== (Vh = hh.customCss) && void 0 !== Vh ? Vh : {
```

#### 82. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1074` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1182) · [Before (L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L1074)

```diff
-         animations: null !== (GZ = ZZ.animations) && void 0 !== GZ ? GZ : {}
+         animations: null !== (kh = hh.animations) && void 0 !== kh ? kh : {}
```

#### 83. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1087-L1088` → after: `L1195-L1196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1195-L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1195-L1196) · [Before (L1087-L1088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L1087-L1088)

```diff
-       d: () => sZ,
-       e: () => aZ
+       c: () => Vh,
+       g: () => xh
```

#### 84. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1091` → after: `L1199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1199) · [Before (L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L1091)

```diff
-   8618: (ZZ, fZ, QZ) => {
+   8630: (hh, bh, Bh) => {
```

#### 85. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1094` → after: `L1202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1202) · [Before (L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L1094)

```diff
-       f: () => yZ
+       h: () => vh
```

#### 86. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1096-L1097` → after: `L1204-L1205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1204-L1205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1204-L1205) · [Before (L1096-L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L1096-L1097)

```diff
-     var aZ = QZ(3085),
-       sZ = QZ(8626);
+     var xh = Bh(3065),
+       Vh = Bh(8634);
```

#### 87. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1107` → after: `L1215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1215) · [Before (L1107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L1107)

```diff
-       return !(null === GZ || !(0, sZ.e)(GZ.pack, ZZ)) && (GZ = null, !0)
+       return !(null === kh || !(0, Vh.g)(kh.pack, hh)) && (kh = null, !0)
```

#### 88. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1110` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1218) · [Before (L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L1110)

```diff
-   8518: (ZZ, fZ, QZ) => {
+   8533: (hh, bh, Bh) => {
```

#### 89. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1113-L1116` → after: `L1221-L1226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1221-L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1221-L1226) · [Before (L1113-L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L1113-L1116)

```diff
-       d: () => pZ,
-       e: () => sZ,
-       g: () => IZ,
-       i: () => CZ,
+       C: () => th,
+       D: () => kh,
+       E: () => vh,
+       H: () => Rh,
+       b: () => Oh,
+       f: () => Vh,
```

#### 90. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1118-L1119` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1228) · [Before (L1118-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L1118-L1119)

```diff
-       m: () => rZ,
-       n: () => aZ,
+       l: () => Wh,
```

#### 91. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1122-L1124` → after: `L1231-L1232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1231-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1231-L1232) · [Before (L1122-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L1122-L1124)

```diff
-       s: () => uZ,
-       w: () => GZ,
-       x: () => yZ
+       u: () => xh,
+       y: () => Th
```

#### 92. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1164-L1165` → after: `L1272-L1273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1272-L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1272-L1273) · [Before (L1164-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L1164-L1165)

```diff
-   8564: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8567);
+   8573: (hh, bh, Bh) => {
+     var xh = Bh(8578);
```

#### 93. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1208-L1209` → after: `L1316-L1317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1316-L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1316-L1317) · [Before (L1208-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L1208-L1209)

```diff
-   8558: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ(8564)()
+   8568: (hh, bh, Bh) => {
+     hh.exports = Bh(8573)()
```

#### 94. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1211` → after: `L1319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/145.js#L1319) · [Before (L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/145.js#L1211)

```diff
-   8567: ZZ => {
+   8578: hh => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/146.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/146.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af)

#### 1. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L2)

```diff
- export const ids = [146];
+ export const ids = [146, 150];
```

#### 2. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L4-L7` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L4-L17) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L4-L7)

```diff
-   10530: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       return ZZ.active.reduce(((ZZ, fZ) => ZZ + fZ.cores), fZ)
-     }
+   39404: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Wh,
+       h: () => Hh
+     });
+     var xh = Bh(52),
+       Vh = Bh(1804),
+       kh = Bh(1467),
+       Oh = Bh(1937),
+       vh = Bh(6975),
+       Zh = Bh(8513),
+       Rh = Bh(1546),
+       nh = Bh(1569),
+       oh = Bh(1364);
```

#### 3. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L9-L52` → after: `L19-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L19-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L19-L53) · [Before (L9-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L9-L52)

```diff
-     function sZ(ZZ, fZ, QZ) {
-       const sZ = fZ - ZZ.freeCores;
-       if (sZ <= 0) return null;
-       const GZ = aZ(ZZ, fZ);
-       if (ZZ.ownedCores < fZ) return {
-         shortBy: sZ,
-         kind: "ownTooFew",
-         owned: ZZ.ownedCores,
-         delegated: GZ - fZ,
-         upgradeTo: GZ
-       };
-       const pZ = GZ - ZZ.ownedCores;
-       let yZ = 0;
-       const rZ = [],
-         NZ = [];
-       for (const aZ of ZZ.active) aZ.unlocked || aZ.lockedUntil <= QZ ? (yZ += aZ.cores, rZ.push(aZ)) : NZ.push(aZ);
- ... (28 more removed lines; see GitHub link above)
+     function Wh(hh) {
+       let {
+         loading: bh,
+         schematics: Bh,
+         onSchematicPicked: xh,
+         selectedSchematicIdList: Vh = [],
+         disableAutoExport: Zh
+       } = hh;
+       const {
+         t: Rh
+       } = (0, kh.D)();
+       return (0, oh.jsxs)("div", {
+         className: "SchematicList",
+         children: [bh && (0, oh.jsx)(Oh.c, {}), !bh && 0 === Bh.length && (0, oh.jsx)("div", {
+           className: "NoSchematicsText",
+           children: Rh("worldBuilder:noSavedSchematic")
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L55-L56` → after: `L56-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L56-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L56-L100) · [Before (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L55-L56)

```diff
-     function GZ(ZZ, fZ) {
-       return fZ && "ownTooFew" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) && 0 === ZZ.owned && 0 === ZZ.delegated
+     function Th(hh) {
+       let {
+         ownedSchematics: bh,
+         currentWorldSchematicId: Bh,
+         onClose: Vh
+       } = hh;
+       const {
+         t: Oh
+       } = (0, kh.D)(), [vh, Th] = (0, xh.useState)(null);
+       return (0, oh.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === vh && (0, oh.jsxs)(oh.Fragment, {
+           children: [(0, oh.jsx)(nh.e, {
+             role: "heading",
+             "aria-level": 1,
+             children: Oh("worldBuilder:schematicList")
+ ... (29 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L60` → after: `L104-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L104-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L104-L118) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L60)

```diff
-       return "ownTooFew" === ZZ.kind && 0 === ZZ.owned && ZZ.delegated > 0
+       let {
+         ownedSchematics: bh,
+         currentWorldSchematicId: Bh,
+         onClose: xh
+       } = hh;
+       Vh.NotificationProvider.showCustomPopup({
+         body: hh => (0, oh.jsx)(Th, {
+           ownedSchematics: bh,
+           currentWorldSchematicId: Bh,
+           onClose: hh
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: xh,
+         unlockPointerKey: "schematicListPopup"
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L63-L67` → after: `L123-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L123-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L123-L165) · [Before (L63-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L63-L67)

```diff
-       c: () => sZ,
-       d: () => pZ,
-       g: () => aZ,
-       i: () => GZ
-     })
+       c: () => Wh
+     });
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(1835),
+       Oh = Bh(1937),
+       vh = Bh(5793),
+       Zh = Bh(810),
+       Rh = Bh(5768),
+       nh = Bh(7014),
+       oh = Bh(1364);
+ 
+     function Wh(hh) {
+       let {
+         game: bh,
+         defer: Bh = !1
+ ... (27 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L69-L71` → after: `L167-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L167-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L167-L169) · [Before (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L69-L71)

```diff
-   10479: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => DZ
+   8599: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => fh
```

#### 8. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L73` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L171-L172) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L73)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(52),
+       Vh = Bh(1326),
```

#### 9. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L75-L97` → after: `L174-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L174-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L174-L183) · [Before (L75-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L75-L97)

```diff
-       GZ = QZ(7695),
-       pZ = QZ(74),
-       yZ = QZ(10487),
-       rZ = QZ(10492),
-       NZ = QZ(10503),
-       gZ = QZ(10508),
-       IZ = QZ(7703),
-       CZ = QZ(1509),
-       KZ = QZ(1829),
-       vZ = QZ(1923),
-       uZ = QZ(10517),
-       qZ = QZ(1909),
-       zZ = QZ(7772),
-       hZ = QZ(1422),
-       oZ = QZ(5231),
-       nZ = QZ(10523),
- ... (7 more removed lines; see GitHub link above)
+       Oh = Bh(8563),
+       vh = Bh(1937),
+       Zh = Bh(1467),
+       Rh = Bh(6658),
+       nh = Bh(6811),
+       oh = Bh(1835),
+       Wh = Bh(6666),
+       Th = Bh(8606),
+       Hh = Bh(8624),
+       th = Bh(1364);
```

#### 10. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L101-L103` → after: `L187-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L187-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L187-L191) · [Before (L101-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L101-L103)

```diff
-         noneSold: fZ,
-         startOnCores: QZ,
-         loadingLevels: aZ
+         folderName: bh,
+         onTexturePackUpdated: Vh,
+         disabled: fh = !1,
+         maxFileSizeMb: Xh,
+         packOwner: Kh
```

#### 11. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L107-L130` → after: `L195-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L195-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L195-L283) · [Before (L107-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L107-L130)

```diff
-       } = (0, CZ.J)(), {
-         plans: GZ,
-         loadFailed: pZ,
-         retry: yZ,
-         purchaseUnderWay: rZ,
-         subscribeHeld: gZ,
-         notice: IZ,
-         subscribePlan: KZ
-       } = (0, NZ.c)(WZ.e);
-       return pZ ? (0, LZ.jsx)(SZ.h, {
-         retry: yZ
-       }) : 0 === (null === GZ || void 0 === GZ ? void 0 : GZ.length) ? fZ : null === GZ && 0 === aZ.length ? null === fZ ? null : (0, LZ.jsx)("div", {
-         className: "MemberCoresPageMessage",
-         children: (0, LZ.jsx)(vZ.d, {})
-       }) : (0, LZ.jsxs)("section", {
-         className: "MemberCoresSection",
- ... (8 more removed lines; see GitHub link above)
+       } = (0, Zh.D)(), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(null), [Yh, Qh] = (0, xh.useState)([]), Lh = (0, xh.useRef)(null);
+       async function ph(hh) {
+         lh(!0), Qh([]), Lh.current = null;
+         try {
+           const {
+             texturePackJson: bh,
+             warnings: xh
+           } = await (0, Rh.r)(hh);
+           if ("customGame" === Kh && (0, nh.i)(bh)) return void ih(mh(nh.c));
+           if (void 0 !== Xh) {
+             const hh = JSON.stringify(bh).length / 1048576;
+             if (hh > Xh) return void ih(mh("customTexturePack:packTooBig", {
+               size: hh.toFixed(1),
+               max: Xh
+             }))
+           }
+ ... (73 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L132-L137` → after: `L285-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L285-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L285-L367) · [Before (L132-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L132-L137)

```diff
-           busy: rZ,
-           paymentPending: gZ,
-           notice: IZ,
-           analyticsClick: {
-             id: "store.buy",
-             value: "memberCores"
+           children: [(0, th.jsx)("input", {
+             ...Ih({
+               webkitdirectory: "true"
+             })
+           }), wh && (0, th.jsx)("div", {
+             className: "CustomTextureFolderUploadLoading",
+             children: (0, th.jsx)(vh.c, {})
+           }), !wh && !Jh && bh && (0, th.jsxs)(th.Fragment, {
+             children: [(0, th.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon Active",
+               children: (0, th.jsx)(oh.b, {
+                 name: "folder-image"
+               })
+             }), (0, th.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions Active",
+               children: bh
+ ... (67 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L139-L141` → after: `L369-L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L369-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L369-L474) · [Before (L139-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L139-L141)

```diff
-           startOnCores: QZ,
-           onChoose: ZZ => {
-             KZ(ZZ, "memberCores")
+           children: nh("general:chooseZip")
+         })]
+       })
+     }
+   },
+   8594: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => th,
+       g: () => fh
+     });
+     var xh = Bh(6658),
+       Vh = Bh(3065),
+       kh = Bh(52),
+       Oh = Bh(1326),
+       vh = Bh.n(Oh),
+       Zh = Bh(1546),
+ ... (90 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L146-L152` → after: `L488-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L488-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L488-L565) · [Before (L146-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L146-L152)

```diff
-     var MZ = QZ(2780),
-       XZ = QZ(10501),
-       dZ = QZ(5511),
-       EZ = QZ(1782),
-       tZ = QZ(3012),
-       iZ = QZ(10554),
-       HZ = QZ(10566);
+   },
+   8606: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => vh,
+       c: () => Oh,
+       e: () => kh
+     });
+     var xh = Bh(8612);
+     const Vh = [hh => hh.strict ? "strict" : "nonStrict", hh => hh.program];
+ 
+     function kh(hh, bh) {
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const xh = {};
+       for (const Vh in Bh) xh[Vh] = `\0${Vh}\0`;
+       return hh(bh, xh).replace(/\0(\w+)\0/g, ((hh, bh) => Bh[bh]))
+     }
+ ... (62 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L156-L159` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L569) · [Before (L156-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L156-L159)

```diff
-         management: fZ,
-         renewalMoves: QZ,
-         ownedCores: aZ,
-         delegations: sZ
+         onFilePicked: bh
```

#### 16. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L162-L196` → after: `L572-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L572-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L572-L601) · [Before (L162-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L162-L196)

```diff
-         t: GZ,
-         selectedLanguage: yZ
-       } = (0, CZ.J)(), [gZ, IZ] = (0, pZ.useState)(!1), {
-         plans: KZ,
-         loadFailed: vZ,
-         retry: uZ
-       } = (0, NZ.c)(WZ.e), {
-         subscription: qZ,
-         levels: zZ,
-         movingTo: hZ
-       } = QZ, {
-         busy: oZ,
-         change: nZ
-       } = fZ, JZ = ZZ => (0, iZ.b)(yZ.code, ZZ, qZ.info.currentPeriodEnd), cZ = null === KZ ? null : (0, rZ.f)(KZ, zZ), bZ = zZ.every((ZZ => ZZ < aZ)), AZ = qZ.actions.planChangedToday;
-       return (0, LZ.jsxs)("section", {
-         className: "MemberCoresSection",
- ... (19 more removed lines; see GitHub link above)
+         t: Bh
+       } = (0, th.D)(), [xh, Vh] = (0, oh.useState)(null), {
+         getRootProps: kh,
+         getInputProps: Oh,
+         isDragActive: vh
+       } = (0, Zh.b)({
+         onDrop: hh => {
+           hh.length > 0 && Vh(hh[0])
+         },
+         useFsAccessApi: !1
+       }), Rh = xh && xh.size > 1024 * Hh.sc;
+       return (0, mh.jsxs)("div", {
+         className: "SchematicUploadContainer",
+         children: [(0, mh.jsxs)("div", {
+           ...kh({
+             className: nh()("SchematicUpload", {
+ ... (14 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L200-L202` → after: `L618-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L618-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L618-L620) · [Before (L200-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L200-L202)

```diff
-         }), !gZ && zZ.length > 0 && 0 !== (null === cZ || void 0 === cZ ? void 0 : cZ.length) && (0, LZ.jsx)(tZ.b, {
-           className: "MemberCoresRenewalLink",
-           disabled: oZ || AZ,
+         }), (0, mh.jsx)(Th.l, {
+           disabled: Rh || !xh,
+           className: "SchematicUploadButton",
```

#### 18. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L204` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L622) · [Before (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L204)

```diff
-             IZ(!0)
+             !Rh && xh && bh(xh)
```

#### 19. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L206-L270` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L624-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L624-L626) · [Before (L206-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L206-L270)

```diff
-           children: bZ ? GZ("memberCores:moveDown") : GZ("memberCores:changeAtRenewal", {
-             date: JZ("memberCores:changeAtRenewal")
-           })
-         }), gZ && vZ && (0, LZ.jsx)(SZ.h, {
-           retry: uZ
-         }), gZ && !vZ && (0, LZ.jsx)(SZ.e, {
-           plans: cZ,
-           loadingLevels: zZ,
-           actionLabel: () => GZ("memberCores:moveOn", {
-             date: JZ("memberCores:moveOn")
-           }),
-           busy: oZ,
-           notice: null,
-           closed: AZ,
-           analyticsClick: {
-             id: "store.member_cores_renewal",
- ... (49 more removed lines; see GitHub link above)
+           children: Rh ? Bh("worldBuilder:fileTooBig", {
+             maxSizeKb: Hh.sc
+           }) : Bh("worldBuilder:upload")
```

#### 20. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L280` → after: `L633-L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L633-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L633-L636) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L280)

```diff
-         whereToLook: QZ
+         ownedSchematics: bh,
+         onClose: Bh,
+         onChosenPreset: xh,
+         onChosenFile: Vh
```

#### 21. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L284-L290` → after: `L640-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L640-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L640-L647) · [Before (L284-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L284-L290)

```diff
-       } = (0, CZ.J)(), sZ = null !== (fZ = (0, cZ.g)()) && void 0 !== fZ ? fZ : [];
-       return 0 !== sZ.length || QZ ? (0, LZ.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [0 === sZ.length && (0, LZ.jsx)("div", {
-           className: "MemberCoresNote",
-           children: aZ("memberCores:emptyNote")
-         }), sZ.length > 0 && (0, LZ.jsxs)(LZ.Fragment, {
+       } = (0, th.D)();
+       return (0, mh.jsxs)(mh.Fragment, {
+         children: [(0, mh.jsx)(Kh.e, {
+           role: "heading",
+           "aria-level": 1,
+           children: kh("worldBuilder:loadSchematic")
+         }), (0, mh.jsxs)("div", {
+           className: "SchematicPopupBody",
```

#### 22. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L292-L297` → after: `L649-L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L649-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L649-L674) · [Before (L292-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L292-L297)

```diff
-             className: "MemberCoresSectionTitle",
-             children: aZ("memberCores:storePitch")
-           }), (0, LZ.jsx)(nZ.d, {
-             games: sZ,
-             layout: "page",
-             analyticsValue: "page_game"
+             className: "SchematicPopupSubtitle",
+             children: kh("worldBuilder:chooseOneOfYourSchematics")
+           }), (0, mh.jsx)(Xh.c, {
+             level: 2,
+             className: "SchematicPopupSchematicListContainer",
+             children: (0, mh.jsx)(vh.e, {
+               schematics: bh,
+               onSchematicPicked: hh => {
+                 xh(hh.schematicId), Bh()
+               },
+               loading: !1,
+               disableAutoExport: !0
+             })
+           }), (0, mh.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: kh("worldBuilder:uploadNewSchematic")
+ ... (10 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L300` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L677) · [Before (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L300)

```diff
-       }) : null
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L303-L304` → after: `L684-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L684-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L684-L692) · [Before (L303-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L303-L304)

```diff
-     function DZ() {
-       var ZZ, fZ, QZ, aZ, nZ;
+     function Lh(hh) {
+       var bh;
+       let {
+         ownedSchematics: Bh,
+         onClose: xh,
+         onChosenEdit: Vh,
+         onChosenNew: kh,
+         onChosenDownload: Oh
+       } = hh;
```

#### 25. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L307-L334` → after: `L695-L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L695-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L695-L700) · [Before (L307-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L307-L334)

```diff
-       } = (0, CZ.J)(), {
-         isUserContextUpdating: SZ
-       } = (0, hZ.d)(), {
-         data: MZ,
-         failed: XZ
-       } = (0, yZ.e)(), dZ = (0, gZ.e)(rZ.m, !0), EZ = (0, NZ.g)(dZ), tZ = (0, NZ.f)(dZ), iZ = (0, kZ.g)(), HZ = (0, zZ.c)(null !== (ZZ = null === iZ || void 0 === iZ ? void 0 : iZ.gamePath) && void 0 !== ZZ ? ZZ : null), [DZ, YZ] = (0, pZ.useState)(!1), OZ = null !== (fZ = null = … [truncated]
-         className: "MemberCoresPageMessage",
-         children: (0, LZ.jsx)("div", {
-           className: "MemberCoresPageMessageText",
-           children: WZ("memberCores:noCores")
-         })
-       });
-       return (0, LZ.jsxs)("div", {
-         className: sZ()("MemberCoresPage", (0, GZ.n)()),
-         children: [(0, LZ.jsx)("div", {
-           className: "MemberCoresPageBackground",
- ... (12 more removed lines; see GitHub link above)
+       } = (0, th.D)(), [Rh, nh] = (0, oh.useState)("choose"), [Wh, Hh] = (0, oh.useState)(null), [fh, wh] = (0, oh.useState)(null);
+       return (0, mh.jsxs)(mh.Fragment, {
+         children: [(0, mh.jsx)(Kh.e, {
+           role: "heading",
+           "aria-level": 1,
+           children: Zh("worldBuilder:saveSchematic")
```

#### 26. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L336-L382` → after: `L702-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L702-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L702-L713) · [Before (L336-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L336-L382)

```diff
-           className: "MemberCoresPageBody",
-           children: [(0, LZ.jsx)("h1", {
-             className: "MemberCoresPageTitle FullyFancyText",
-             children: WZ("memberCores:title")
-           }), lZ && (0, LZ.jsx)("div", {
-             className: "MemberCoresPageMessage",
-             children: (0, LZ.jsx)(vZ.d, {})
-           }), null === MZ && !lZ && (0, LZ.jsxs)("div", {
-             className: "MemberCoresPageMessage",
-             children: [(0, LZ.jsx)(KZ.d, {
-               name: "face-dizzy"
-             }), (0, LZ.jsx)("div", {
-               className: "MemberCoresPageMessageText",
-               children: WZ("memberCores:loadFailed")
-             }), (0, LZ.jsx)(qZ.d, {
-               className: "MemberCoresButton",
- ... (31 more removed lines; see GitHub link above)
+           className: "SchematicPopupBody",
+           children: ["choose" === Rh && (0, mh.jsxs)(mh.Fragment, {
+             children: [(0, mh.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: Zh("worldBuilder:overwriteOneOfYourSchematics")
+             }), (0, mh.jsx)(Xh.c, {
+               level: 2,
+               className: "SchematicPopupSchematicListContainer",
+               children: (0, mh.jsx)(vh.e, {
+                 schematics: Bh,
+                 onSchematicPicked: hh => {
+                   Hh(hh.schematicId), wh("existing"), nh("save")
```

#### 27. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L384-L415` → after: `L715-L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L715-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L715-L734) · [Before (L384-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L384-L415)

```diff
-                 onClick: HZ,
-                 children: WZ("memberCores:backToGame", {
-                   game: iZ.gameName
-                 })
-               }), (0, LZ.jsx)("div", {
-                 className: "MemberCoresNote",
-                 children: WZ("memberCores:joinOnReturn", {
-                   membership: iZ.membership
-                 })
-               })]
-             }), null !== tZ && (0, LZ.jsx)(PZ, {
-               management: dZ,
-               renewalMoves: tZ,
-               ownedCores: MZ.ownedCores,
-               delegations: OZ
-             }), OZ.length > 0 && (0, LZ.jsxs)("section", {
- ... (16 more removed lines; see GitHub link above)
+                 loading: !1,
+                 disableAutoExport: !1
+               })
+             }), (0, mh.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: Zh("general:otherOptions")
+             }), (0, mh.jsxs)("div", {
+               className: "OtherOptions",
+               children: [(0, mh.jsx)(Th.l, {
+                 className: "ChooseUploadSchematicButton",
+                 onClick: () => {
+                   wh("new"), nh("save")
+                 },
+                 children: Zh("worldBuilder:saveAsNewSchematic")
+               }), (0, mh.jsx)(Th.c, {
+                 className: "ChooseUploadSchematicButton",
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L439-L441` → after: `L752-L850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L752-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L752-L850) · [Before (L439-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L439-L441)

```diff
-     function sZ(ZZ, fZ, QZ) {
-       const sZ = (0, aZ.r)(ZZ, fZ),
-         GZ = QZ.map((ZZ => {
+     function ph(hh) {
+       let {
+         type: bh,
+         prepopName: Bh,
+         ownedSchematics: xh,
+         onSubmit: Vh,
+         onBack: kh
+       } = hh;
+       const {
+         t: Oh
+       } = (0, th.D)(), [vh, Zh] = (0, oh.useState)(""), [Rh, Wh] = (0, oh.useState)(""), [Hh, fh] = (0, oh.useState)(null), [Xh, Kh] = (0, oh.useState)(!0), wh = hh => {
+         var Vh;
+         hh = null !== (Vh = hh) && void 0 !== Vh ? Vh : vh;
+         const kh = (0, Qh.db)(hh, "new" === bh || "existing" === bh && hh !== Bh);
+         return kh ? (fh(Oh(kh.translationKey, kh.params)), !1) : "new" === bh && xh.find((bh => bh.name === hh)) ? (fh(Oh("worldBuilder:schematicAlreadyExists")), !1) : (fh(null), !0)
+       };
+ ... (83 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L443-L444` → after: `L852-L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L852-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L852-L853) · [Before (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L443-L444)

```diff
-             membershipName: fZ,
-             game: QZ
+             lobbies: bh,
+             players: Bh
```

#### 30. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L446-L448` → after: `L855-L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L855-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L855-L1034) · [Before (L446-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L446-L448)

```diff
-           return null === QZ ? fZ : (0, aZ.C)(sZ, "memberCores:membershipInGame", {
-             membership: fZ,
-             game: QZ.name
+           return bh > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : Bh > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
+         }(Bh),
+         Vh = (0, th.p)(Ih.f.get().getCurrentLanguageCode(), xh);
+       return !0 === await Wh.NotificationProvider.showPromptPopup({
+         icon: "rocket-launch",
+         title: xh,
+         textOpts: {
+           title: {
+             lobbies: Bh.lobbies.toLocaleString(Vh),
+             players: Bh.players.toLocaleString(Vh)
+           }
+         },
+         confirmText: "general:save",
+         cancelText: "general:cancel",
+         tone: "destructive",
+         unlockPointerKey: "gameUpdatePrompt",
+ ... (164 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L450-L453` → after: `L1036-L1087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1036-L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L1036-L1087) · [Before (L450-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L450-L453)

```diff
-         }));
-       return new Intl.ListFormat(sZ, {
-         type: "conjunction"
-       }).format(GZ)
+         } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === hh) {
+           var oh;
+           if (!Array.isArray(bh) || "string" !== typeof bh[0] || "string" !== typeof bh[1]) return;
+           const [hh, Bh] = bh;
+           if ((null === (oh = sh) || void 0 === oh ? void 0 : oh.token) === Bh) return void(null !== sh.answer && qh(sh.answer));
+           const xh = {
+             token: Bh,
+             answer: null
+           };
+           sh = xh, Sh(hh).then((hh => {
+             xh.answer = `${hh?Vh.p:Vh.l}${Bh}`, qh(xh.answer)
+           }))
+         } else console.error(`Unknown plugin message type ${hh}`)
+       }(hh, bh);
+       else {
+         const hh = JSON.stringify(bh.data, null, 2);
+ ... (36 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L456` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L1094) · [Before (L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L456)

```diff
-   8475: (ZZ, fZ, QZ) => {
+   8630: (hh, bh, Bh) => {
```

#### 33. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L458` → after: `L1096-L1097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1096-L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L1096-L1097) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L458)

```diff
-       e: () => CZ
+       d: () => Oh,
+       h: () => vh
```

#### 34. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L460-L468` → after: `L1099-L1101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1099-L1101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L1099-L1101) · [Before (L460-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L460-L468)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1829),
-       pZ = QZ(1923),
-       yZ = QZ(5619),
-       rZ = QZ(826),
-       NZ = QZ(5596),
-       gZ = QZ(6945),
-       IZ = QZ(1395);
+     var xh = Bh(3065),
+       Vh = Bh(8634);
+     let kh = null;
```

#### 35. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L471-L496` → after: `L1104-L1110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1104-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/146.js#L1104-L1110) · [Before (L471-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/146.js#L471-L496)

```diff
-       let {
-         game: fZ
-       } = ZZ;
-       const QZ = (0, rZ.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         aZ = (0, NZ.d)(fZ, QZ),
-         CZ = (0, yZ.g)(aZ),
-         KZ = void 0 !== CZ.blurhash;
-       return (0, IZ.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
-           loaderType: "Secondary"
-         }), !CZ.failed && (null !== CZ.src || KZ) && (0, IZ.jsx)("div", {
-           className: sZ()("SchematicImage", gZ.i, {
-             SchematicImageFadeIn: CZ.fadeIn && !KZ
-           }),
-           style: (0, gZ.e)(CZ),
- ... (10 more removed lines; see GitHub link above)
+       kh = {
+         pack: hh.metaData.id === xh.e ? null : hh
+       }
+     }
+ 
+     function vh(hh) {
+       return !(null === kh || !(0, Vh.g)(kh.pack, hh)) && (kh = null, !0)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/147.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/147.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05)

#### 1. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L53` → after: `L4-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L4-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L4-L52) · [Before (L4-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L4-L53)

```diff
-   8509: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => CZ,
-       g: () => IZ,
-       h: () => KZ
-     });
-     var aZ = QZ(1581),
-       sZ = (QZ(8514), QZ(1509)),
-       GZ = QZ(1360),
-       pZ = QZ.n(GZ),
-       yZ = QZ(1794),
-       rZ = (QZ(74), QZ(7242)),
-       NZ = QZ(1829),
-       gZ = QZ(1395);
- 
-     function IZ(ZZ) {
- ... (34 more removed lines; see GitHub link above)
+   10573: (hh, bh, Bh) => {
+     function xh(hh, bh) {
+       return hh.active.reduce(((hh, bh) => hh + bh.cores), bh)
+     }
+ 
+     function Vh(hh, bh, Bh) {
+       const Vh = bh - hh.freeCores;
+       if (Vh <= 0) return null;
+       const kh = xh(hh, bh);
+       if (hh.ownedCores < bh) return {
+         shortBy: Vh,
+         kind: "ownTooFew",
+         owned: hh.ownedCores,
+         delegated: kh - bh,
+         upgradeTo: kh
+       };
+ ... (33 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L56-L80` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L55-L56) · [Before (L56-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L56-L80)

```diff
-     function CZ(ZZ) {
-       let {
-         checked: fZ,
-         setChecked: QZ,
-         disabled: sZ = !1,
-         ariaLabel: GZ
-       } = ZZ;
-       return (0, gZ.jsx)(aZ.d, {
-         level: 2,
-         surface: "panel",
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": sZ || void 0,
-         onClick: ZZ => {
-           sZ || QZ(!fZ)
-         },
- ... (9 more removed lines; see GitHub link above)
+     function kh(hh, bh) {
+       return bh && "ownTooFew" === (null === hh || void 0 === hh ? void 0 : hh.kind) && 0 === hh.owned && 0 === hh.delegated
```

#### 3. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L84-L103` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L60) · [Before (L84-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L84-L103)

```diff
-       let {
-         checked: fZ,
-         setChecked: QZ,
-         disabled: aZ
-       } = ZZ;
-       return (0, gZ.jsx)("div", {
-         className: pZ()("SwitchContainer", {
-           SwitchContainerDisabled: aZ
-         }),
-         onClick: () => {
-           aZ || QZ(!fZ)
-         },
-         children: (0, gZ.jsx)(rZ.c, {
-           checked: fZ,
-           onChange: ZZ => {
-             QZ(ZZ.target.checked)
- ... (4 more removed lines; see GitHub link above)
+       return "ownTooFew" === hh.kind && 0 === hh.owned && hh.delegated > 0
```

#### 4. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L108-L209` → after: `L63-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L63-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L63-L67) · [Before (L108-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L108-L209)

```diff
-       b: () => gZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(8518),
-       pZ = QZ(1509),
-       yZ = QZ(1581),
-       rZ = QZ(1395);
-     const NZ = [...GZ.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function gZ(ZZ) {
-       const {
-         disabled: fZ,
-         hideWrapper: QZ
-       } = ZZ, {
-         t: aZ
- ... (86 more removed lines; see GitHub link above)
+       d: () => Vh,
+       g: () => Oh,
+       k: () => xh,
+       o: () => kh
+     })
```

#### 5. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L211-L213` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L69-L71) · [Before (L211-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L211-L213)

```diff
-   8536: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => NZ
+   10526: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => Dh
```

#### 6. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L215` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L73) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L215)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 7. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L217-L219` → after: `L75-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L75-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L75-L97) · [Before (L217-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L217-L219)

```diff
-       GZ = QZ(1509),
-       pZ = QZ(1829),
-       yZ = QZ(1395);
+       kh = Bh(7724),
+       Oh = Bh(52),
+       vh = Bh(10534),
+       Zh = Bh(10539),
+       Rh = Bh(10550),
+       nh = Bh(10555),
+       oh = Bh(7726),
+       Wh = Bh(1467),
+       Th = Bh(1835),
+       Hh = Bh(1937),
+       th = Bh(10559),
+       fh = Bh(1924),
+       Xh = Bh(7792),
+       Kh = Bh(1388),
+       mh = Bh(5469),
+       wh = Bh(10567),
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L223-L224` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L101-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L101-L103) · [Before (L223-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L223-L224)

```diff
-         textKey: fZ,
-         allowed: QZ
+         noneSold: bh,
+         startOnCores: Bh,
+         loadingLevels: xh
```

#### 9. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L228-L348` → after: `L107-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L107-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L107-L137) · [Before (L228-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L228-L348)

```diff
-       } = (0, GZ.J)();
-       return (0, yZ.jsxs)("li", {
-         className: sZ()("PolicyListItem", QZ ? "Allowed" : "NotAllowed"),
-         children: [(0, yZ.jsx)(pZ.d, {
-           name: QZ ? "check" : "x"
-         }), (0, yZ.jsx)("span", {
-           children: aZ(fZ)
-         })]
-       })
-     }
- 
-     function NZ(ZZ) {
-       let {
-         allowed: fZ,
-         notAllowed: QZ
-       } = ZZ;
- ... (105 more removed lines; see GitHub link above)
+       } = (0, Wh.D)(), {
+         plans: kh,
+         loadFailed: Oh,
+         retry: vh,
+         purchaseUnderWay: Zh,
+         subscribeHeld: nh,
+         notice: oh,
+         subscribePlan: Th
+       } = (0, Rh.c)(Qh.c);
+       return Oh ? (0, ph.jsx)(Lh.g, {
+         retry: vh
+       }) : 0 === (null === kh || void 0 === kh ? void 0 : kh.length) ? bh : null === kh && 0 === xh.length ? null === bh ? null : (0, ph.jsx)("div", {
+         className: "MemberCoresPageMessage",
+         children: (0, ph.jsx)(Hh.c, {})
+       }) : (0, ph.jsxs)("section", {
+         className: "MemberCoresSection",
+ ... (15 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L350-L457` → after: `L139-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L139-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L139-L142) · [Before (L350-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L350-L457)

```diff
-           exitButton: !0,
-           className: "PublishingPolicyPopup",
-           title: "worldBuilder:publishingPolicy",
-           children: (0, CZ.jsx)(uZ, {})
-         })]
-       })
-     }
-   },
-   8504: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => uZ,
-       c: () => qZ,
-       f: () => hZ
-     });
-     QZ(74);
-     var aZ = QZ(1360),
- ... (92 more removed lines; see GitHub link above)
+           startOnCores: Bh,
+           onChoose: hh => {
+             Th(hh, "memberCores")
+           }
```

#### 11. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L465-L468` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L156-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L156-L159) · [Before (L465-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L465-L468)

```diff
-         schematicData: aZ,
-         updateSchematicData: sZ,
-         publishFormEnabled: gZ,
-         formEnabled: KZ
+         management: bh,
+         renewalMoves: Bh,
+         ownedCores: xh,
+         delegations: Vh
```

#### 12. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L471-L621` → after: `L162-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L162-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L162-L184) · [Before (L471-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L471-L621)

```diff
-         t: qZ
-       } = (0, IZ.J)(), hZ = !gZ, oZ = {
-         tpRequests: {
-           isEnabled: () => !aZ.disableTpRequests,
-           yE: ZZ => sZ("disableTpRequests", !ZZ)
-         },
-         spawnProtection: {
-           isEnabled: () => !aZ.disableSpawnProtection,
-           yE: ZZ => sZ("disableSpawnProtection", !ZZ)
-         },
-         spawnReset: {
-           isEnabled: () => !!aZ.enableSpawnReset,
-           yE: ZZ => sZ("enableSpawnReset", ZZ)
-         },
-         smpMarketplace: {
-           isEnabled: () => !!aZ.enableSmpMarketplace,
- ... (135 more removed lines; see GitHub link above)
+         t: kh,
+         selectedLanguage: vh
+       } = (0, Wh.D)(), [nh, oh] = (0, Oh.useState)(!1), {
+         plans: Th,
+         loadFailed: Hh,
+         retry: th
+       } = (0, Rh.c)(Qh.c), {
+         subscription: fh,
+         levels: Xh,
+         movingTo: Kh
+       } = Bh, {
+         busy: mh,
+         change: wh
+       } = bh, lh = hh => (0, gh.b)(vh.code, hh, fh.info.currentPeriodEnd), Ch = null === Th ? null : (0, Zh.g)(Th, Xh), ih = Xh.every((hh => hh < xh)), Yh = fh.actions.planChangedToday;
+       return (0, ph.jsxs)("section", {
+         className: "MemberCoresSection",
+ ... (7 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L623-L626` → after: `L186-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L186-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L186-L196) · [Before (L623-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L623-L626)

```diff
-               children: (0, vZ.jsx)(rZ.h, {
-                 checked: aZ.hideLobbyCode,
-                 setChecked: ZZ => sZ("hideLobbyCode", ZZ),
-                 disabled: hZ
+               analyticsClick: {
+                 id: "store.member_cores_renewal",
+                 value: "keep"
+               },
+               onClick: () => {
+                 wh({
+                   changeAtRenewalTo: null
+                 })
+               },
+               children: kh("memberCores:keepPlan", {
+                 cores: (0, Ih.H)(xh)
```

#### 14. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L630-L638` → after: `L200-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L200-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L200-L207) · [Before (L630-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L630-L638)

```diff
-         }), (0, vZ.jsx)(uZ, {
-           icon: "layer-group",
-           title: qZ("worldBuilder:pluginsSection"),
-           disabled: !KZ,
-           children: (0, vZ.jsx)(CZ.b, {
-             callbacks: oZ,
-             disabled: hZ,
-             advancedMode: !0,
-             hideWrapper: !0
+         }), !nh && Xh.length > 0 && 0 !== (null === Ch || void 0 === Ch ? void 0 : Ch.length) && (0, ph.jsx)(Nh.b, {
+           className: "MemberCoresRenewalLink",
+           disabled: mh || Yh,
+           onClick: () => {
+             oh(!0)
+           },
+           children: ih ? kh("memberCores:moveDown") : kh("memberCores:changeAtRenewal", {
+             date: lh("memberCores:changeAtRenewal")
```

#### 15. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L640-L812` → after: `L209-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L209-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L209-L215) · [Before (L640-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L640-L812)

```diff
-         })]
-       })
-     }
-   },
-   8501: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => qf,
-       b: () => uf,
-       d: () => vf,
-       i: () => zf
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1782),
-       GZ = QZ(1909),
-       pZ = QZ(2253),
-       yZ = QZ(1509),
- ... (157 more removed lines; see GitHub link above)
+         }), nh && Hh && (0, ph.jsx)(Lh.g, {
+           retry: th
+         }), nh && !Hh && (0, ph.jsx)(Lh.e, {
+           plans: Ch,
+           loadingLevels: Xh,
+           actionLabel: () => kh("memberCores:moveOn", {
+             date: lh("memberCores:moveOn")
```

#### 16. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L814-L874` → after: `L217-L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L217-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L217-L222) · [Before (L814-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L814-L874)

```diff
-           children: [(0, PZ.jsx)("input", {
-             ...mZ()
-           }), !lZ && wZ ? (0, PZ.jsxs)(PZ.Fragment, {
-             children: [(0, PZ.jsxs)("div", {
-               className: "ThumbnailAspectPreviews",
-               children: [(0, PZ.jsxs)("div", {
-                 className: "ThumbnailAspectPreview",
-                 children: [(0, PZ.jsx)("div", {
-                   className: "ThumbnailAspectLabel",
-                   children: "1:1"
-                 }), (0, PZ.jsx)("div", {
-                   className: "ThumbnailAspectFrame Square",
-                   children: (0, PZ.jsx)("img", {
-                     src: wZ,
-                     alt: "1:1 preview"
-                   })
- ... (45 more removed lines; see GitHub link above)
+           busy: mh,
+           notice: null,
+           closed: Yh,
+           analyticsClick: {
+             id: "store.member_cores_renewal",
+             value: "move"
```

#### 17. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L876-L919` → after: `L224-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L224-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L224-L247) · [Before (L876-L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L876-L919)

```diff
-           maxLength: IZ.h
-         }), ff && (0, PZ.jsx)("div", {
-           className: "ThumbnailUploadError",
-           children: CZ("thumbnail:nameRequired", {
-             min: IZ.l,
-             max: IZ.h
-           })
-         }), (0, PZ.jsxs)("label", {
-           className: "ThumbnailUploadCheckbox",
-           children: [(0, PZ.jsx)(cZ.c, {
-             checked: nZ,
-             onChange: ZZ => {
-               bZ(ZZ.target.checked)
-             }
-           }), CZ("thumbnail:setAsThumbnailOnceApproved")]
-         }), kZ && (0, PZ.jsx)("div", {
- ... (28 more removed lines; see GitHub link above)
+           quiet: !0,
+           startOnCores: Math.max(...Xh),
+           onChoose: hh => {
+             wh({
+               changeAtRenewalTo: hh.pkg.productId
+             }, (() => async function(hh, bh, Bh, xh, Vh) {
+               const kh = (0, Ih.H)(hh.cores),
+                 Oh = (0, Ih.H)(bh),
+                 vh = Bh.length > 0,
+                 Zh = 1 === Bh.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
+                 Rh = (0, Sh.f)(((hh, bh) => (0, Wh.w)(xh, hh, bh)), hh.pkg, "long");
+               return !0 === await ah.NotificationProvider.showPromptPopup({
+                 title: "memberCores:moveTitle",
+                 subtitle: vh ? Zh : "memberCores:moveKeeps",
+                 textOpts: {
+                   title: {
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L921-L922` → after: `L249-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L249-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L249-L257) · [Before (L921-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L921-L922)

```diff
-                     key: "thumbnail:failedToUploadImage",
-                     reportCode: QZ
+                     owned: Oh,
+                     cores: kh,
+                     price: Rh
+                   },
+                   confirmText: {
+                     cores: kh
+                   },
+                   cancelText: {
+                     cores: Oh
```

#### 19. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1022-L1158` → after: `L260-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L260-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L260-L270) · [Before (L1022-L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L1022-L1158)

```diff
-                 onThumbnailReady: async (ZZ, fZ, QZ) => {
-                   await GZ(ZZ, fZ, QZ), KZ(!0), nZ.current = setTimeout(sZ, OZ)
-                 }
-               })]
-             }), (0, PZ.jsxs)("div", {
-               className: "ThumbnailUploadPolicy",
-               children: [(0, PZ.jsx)("h3", {
-                 className: "ThumbnailUploadPolicyTitle",
-                 children: pZ("thumbnail:uploadPolicy")
-               }), (0, PZ.jsx)(WZ.d, {
-                 allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
-                 notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
-               }), (0, PZ.jsxs)("label", {
-                 className: uZ()("ThumbnailUploadCheckbox Policy", {
-                   ValidationError: zZ && !vZ
-                 }),
- ... (121 more removed lines; see GitHub link above)
+                 confirmText: "memberCores:moveConfirm",
+                 confirmTooltip: "",
+                 cancelText: "memberCores:keepPlan",
+                 cancelTooltip: "",
+                 tone: vh ? "destructive" : "neutral",
+                 unlockPointerKey: "memberCoresRenewalMove"
+               }).getResult()
+             }(hh, xh, (0, Jh.e)(Vh, hh.cores), vh.code, fh.info.currentPeriodEnd))).then((hh => {
+               oh(hh)
+             }))
+           }
```

#### 20. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1166-L1169` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L280) · [Before (L1166-L1169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L1166-L1169)

```diff
-         rejected: {
-           thumbnail: QZ,
-           rejection: aZ
-         }
+         whereToLook: Bh
```

#### 21. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1173-L1208` → after: `L284-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L284-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L284-L297) · [Before (L1173-L1208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L1173-L1208)

```diff
-       } = (0, yZ.J)(), GZ = null !== (fZ = (0, mZ.e)(xZ, aZ.policyId)) && void 0 !== fZ ? fZ : xZ["custom-game-bad-thumbnail"], pZ = new Date(aZ.at).toLocaleDateString();
-       return (0, PZ.jsxs)("div", {
-         className: "RejectedThumbnail",
-         children: [(0, PZ.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== QZ.preview && (0, PZ.jsx)("img", {
-             src: QZ.preview,
-             alt: QZ.name
-           }), null === QZ.preview && (0, PZ.jsx)(gZ.d, {
-             name: "image-slash"
-           })]
-         }), (0, PZ.jsxs)("div", {
-           className: "RejectedThumbnailDetails",
-           children: [(0, PZ.jsx)("div", {
-             className: "RejectedThumbnailName",
-             children: QZ.name
- ... (20 more removed lines; see GitHub link above)
+       } = (0, Wh.D)(), Vh = null !== (bh = (0, Ch.d)()) && void 0 !== bh ? bh : [];
+       return 0 !== Vh.length || Bh ? (0, ph.jsxs)("section", {
+         className: "MemberCoresSection",
+         children: [0 === Vh.length && (0, ph.jsx)("div", {
+           className: "MemberCoresNote",
+           children: xh("memberCores:emptyNote")
+         }), Vh.length > 0 && (0, ph.jsxs)(ph.Fragment, {
+           children: [(0, ph.jsx)("h2", {
+             className: "MemberCoresSectionTitle",
+             children: xh("memberCores:storePitch")
+           }), (0, ph.jsx)(wh.d, {
+             games: Vh,
+             layout: "page",
+             analyticsValue: "page_game"
```

#### 22. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1211` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L300) · [Before (L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L1211)

```diff
-       })
+       }) : null
```

#### 23. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1215-L1234` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L303-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L303-L304) · [Before (L1215-L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L1215-L1234)

```diff
-     function Zf(ZZ) {
-       return null !== ZZ.preview ? ZZ.preview : ZZ.approved ? `${BZ.clientSideServerUrls.s3Url}/${(0,qZ.f)(ZZ.id)}` : null
-     }
- 
-     function ff(ZZ) {
-       return null !== ZZ.pendingKey ? {
-         pendingKey: ZZ.pendingKey
-       } : {
-         thumbnailId: ZZ.id
-       }
-     }
- 
-     function Qf(ZZ) {
-       var fZ, QZ;
-       let {
-         schematicData: pZ,
- ... (4 more removed lines; see GitHub link above)
+     function Dh() {
+       var hh, bh, Bh, xh, wh;
```

#### 24. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1237-L1238` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L307) · [Before (L1237-L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L1237-L1238)

```diff
-       } = (0, yZ.J)(), {
-         userContext: vZ,
+       } = (0, Wh.D)(), {
```

#### 25. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1240-L1536` → after: `L309-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L309-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L309-L318) · [Before (L1240-L1536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L1240-L1536)

```diff
-       } = (0, oZ.d)(), JZ = (0, hZ.b)(), [cZ, bZ] = (0, aZ.useState)([]), [AZ, WZ] = (0, aZ.useState)([]), [SZ, LZ] = (0, aZ.useState)(!0), [eZ, MZ] = (0, aZ.useState)(!1), [XZ, dZ] = (0, aZ.useState)(null !== (fZ = pZ.customThumbnailId) && void 0 !== fZ ? fZ : null), [EZ, tZ] =  … [truncated]
- 
-       function YZ(ZZ, fZ) {
-         VZ.current && (clearTimeout(VZ.current), VZ.current = null), tZ(ZZ), null !== ZZ && fZ && (VZ.current = setTimeout((() => {
-           tZ(null), VZ.current = null
-         }), 5e3))
-       }(0, aZ.useEffect)((() => () => {
-         clearTimeout(kZ.current), clearTimeout(VZ.current)
-       }), []);
-       const OZ = (0, aZ.useCallback)((() => {
-         LZ(!0), zZ.c.getOwnedThumbnails(vZ).then((ZZ => {
-           const fZ = [],
-             QZ = [];
-           for (const aZ of ZZ.thumbnails) aZ.rejection ? fZ.push({
-             thumbnail: aZ,
-             rejection: aZ.rejection
- ... (281 more removed lines; see GitHub link above)
+       } = (0, Kh.e)(), {
+         data: Ih,
+         failed: Jh
+       } = (0, vh.i)(), Sh = (0, nh.f)(Zh.m, !0), ah = (0, Rh.i)(Sh), Nh = (0, Rh.e)(Sh), gh = (0, zh.g)(), Fh = (0, Xh.c)(null !== (hh = null === gh || void 0 === gh ? void 0 : gh.gamePath) && void 0 !== hh ? hh : null), [Dh, jh] = (0, Oh.useState)(!1), eh = null !== (bh = null = … [truncated]
+         className: "MemberCoresPageMessage",
+         children: (0, ph.jsx)("div", {
+           className: "MemberCoresPageMessageText",
+           children: Qh("memberCores:noCores")
+         })
+       });
```

#### 26. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1538-L1550` → after: `L320-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L320-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L320-L326) · [Before (L1538-L1550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L1538-L1550)

```diff
-         className: "GameCategoryPicker",
-         children: [(0, PZ.jsx)(gf.g, {
-           label: "worldBuilder:gameCategoryGroup",
-           className: "GameCategoryGroup",
-           disabled: sZ,
-           children: (0, PZ.jsx)(If.c, {
-             options: Nf.jb.map((ZZ => ({
-               value: ZZ,
-               label: Nf.gb[ZZ]
-             }))),
-             value: pZ,
-             onChange: ZZ => {
-               ZZ.value !== pZ && aZ(Nf.eb[ZZ.value][0])
+         className: Vh()("MemberCoresPage", (0, kh.o)()),
+         children: [(0, ph.jsx)("div", {
+           className: "MemberCoresPageBackground",
+           children: (0, ph.jsx)("div", {
+             className: "MemberCoresPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${oh})`
```

#### 27. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1553-L1562` → after: `L329-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L329-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L329-L352) · [Before (L1553-L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L1553-L1562)

```diff
-         }), (0, PZ.jsx)(gf.g, {
-           label: "worldBuilder:gameCategory",
-           className: "GameCategory",
-           disabled: sZ,
-           children: (0, PZ.jsx)(TZ.d, {
-             level: 2,
-             surface: "panel",
-             className: "GameCategoryOptions",
-             children: Nf.eb[pZ].map((ZZ => (0, PZ.jsx)(GZ.U, {
-               active: ZZ === QZ,
+         }), (0, ph.jsx)("div", {
+           className: "MemberCoresPageHeader",
+           children: (0, ph.jsx)(fh.b, {
+             onClick: Fh,
+             children: (0, zh.c)()
+           })
+         }), (0, ph.jsxs)("div", {
+           className: "MemberCoresPageBody",
+           children: [(0, ph.jsx)("h1", {
+             className: "MemberCoresPageTitle FullyFancyText",
+             children: Qh("memberCores:title")
+           }), Uh && (0, ph.jsx)("div", {
+             className: "MemberCoresPageMessage",
+             children: (0, ph.jsx)(Hh.c, {})
+           }), null === Ih && !Uh && (0, ph.jsxs)("div", {
+             className: "MemberCoresPageMessage",
+ ... (8 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1564` → after: `L354-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L354-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L354-L356) · [Before (L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L1564)

```diff
-                 aZ(ZZ)
+                 jh(!0), vh.c.refresh().finally((() => {
+                   jh(!1)
+                 }))
```

#### 29. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1566-L1808` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L358) · [Before (L1566-L1808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L1566-L1808)

```diff
-               children: (0, Nf.vb)(ZZ)
-             }, ZZ)))
-           })
-         })]
-       })
-     }
-     var Kf = QZ(8529);
- 
-     function vf(ZZ) {
-       let {
-         editor: fZ,
-         onClose: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, yZ.J)(), {
- ... (227 more removed lines; see GitHub link above)
+               children: Qh("general:tryAgain")
```

#### 30. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1810-L1823` → after: `L360-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L360-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L360-L415) · [Before (L1810-L1823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L1810-L1823)

```diff
-           })
-         }), !0 === qZ.gamePublished && (0, vZ.jsxs)(vZ.Fragment, {
-           children: [(0, vZ.jsx)(NZ.h, {
-             tooltipInner: (0, vZ.jsx)("div", {
-               className: "PublishButtonTooltip",
-               children: uZ("worldBuilder:unpublishAsGameDescription")
-             }),
-             children: (0, vZ.jsxs)(rZ.M, {
-               onClick: fZ.unpublishSchematic,
-               disabled: nZ,
-               children: [(0, vZ.jsx)(yZ.d, {
-                 name: "rocket-launch"
-               }), " ", uZ("worldBuilder:unpublishAsGame"), " ", (0, vZ.jsx)(yZ.d, {
-                 name: "info-circle"
+           }), null !== Ih && (0, ph.jsxs)(ph.Fragment, {
+             children: [(Ih.ownedCores > 0 || null !== Sh.subscription || Sh.loadFailed) && (0, ph.jsxs)("section", {
+               className: "MemberCoresSummary",
+               children: [Ih.ownedCores > 0 && (0, ph.jsx)("div", {
+                 className: "MemberCoresCount",
+                 children: (0, ph.jsx)(Yh.c, {
+                   mine: Ih,
+                   amountClassName: "MemberCoresCountFree"
+                 })
+               }), (0, ph.jsx)(th.b, {
+                 management: Sh,
+                 backsMemberships: eh.length > 0
+               }), (null === (xh = null !== Nh && void 0 !== Nh ? Nh : ah) || void 0 === xh ? void 0 : xh.subscription.actions.planChangedToday) && (0, ph.jsx)("div", {
+                 className: "MemberCoresNote",
+                 children: Qh(mh.h)
+               })]
+ ... (40 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1825-L1831` → after: `L417-L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L417-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L417-L427) · [Before (L1825-L1831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L1825-L1831)

```diff
-             })
-           }), (0, vZ.jsxs)(rZ.d, {
-             onClick: fZ.playGame,
-             disabled: nZ,
-             children: [(0, vZ.jsx)(yZ.d, {
-               name: "joystick"
-             }), " ", uZ("general:playGame")]
+             }), null !== ah && (0, ph.jsx)(qh.e, {
+               upgrading: ah,
+               startOnCores: Eh,
+               saysWhyClosed: !1
+             }), yh && (0, ph.jsx)(dh, {
+               noneSold: Ah ? uh : null,
+               startOnCores: Eh,
+               loadingLevels: null !== (wh = null === Ph || void 0 === Ph ? void 0 : Ph.levels) && void 0 !== wh ? wh : []
+             }), Ah && !yh && uh, (Ph || Ih.freeCores > 0) && !Mh && (0, ph.jsx)(ch, {
+               whereToLook: Ih.freeCores > 0
+             })]
```

#### 32. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1851-L1960` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L433) · [Before (L1851-L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L1851-L1960)

```diff
-   8580: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => pZ,
-       f: () => GZ
-     });
-     var aZ = QZ(1514),
-       sZ = QZ(1957);
-     async function GZ(ZZ, fZ) {
-       try {
-         return await sZ.c.getGame(ZZ, fZ, !0)
-       } catch (QZ) {
-         if ((0, sZ.e)(QZ)) throw QZ;
-         return console.error("Failed to get game, asking again", QZ), await sZ.c.getGame(ZZ, fZ, !0)
-       }
-     }
-     async function pZ(ZZ) {
- ... (94 more removed lines; see GitHub link above)
+   10606: (hh, bh, Bh) => {
```

#### 33. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1962` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L435) · [Before (L1962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L1962)

```diff
-       e: () => oZ
+       d: () => Vh
```

#### 34. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1964-L2033` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L437) · [Before (L1964-L2033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L1964-L2033)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(137),
-       GZ = QZ(164),
-       pZ = QZ(459),
-       yZ = QZ(4001),
-       rZ = QZ(2003),
-       NZ = QZ(20),
-       gZ = QZ(2637),
-       IZ = QZ(1957),
-       CZ = QZ(3127),
-       KZ = QZ(1782),
-       vZ = QZ(2158),
-       uZ = QZ(1422),
-       qZ = QZ(1970),
-       zZ = QZ(8543);
- 
- ... (54 more removed lines; see GitHub link above)
+     var xh = Bh(1467);
```

#### 35. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2035-L2039` → after: `L439-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L439-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L439-L441) · [Before (L2035-L2039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L2035-L2039)

```diff
-       function OZ(ZZ, fZ) {
-         eZ("Loading");
-         const QZ = hZ(WZ, ZZ),
-           aZ = MZ !== iZ.current ? MZ : void 0;
-         IZ.c.updateSchematic(bZ, QZ, aZ, fZ).then((fZ => {
+     function Vh(hh, bh, Bh) {
+       const Vh = (0, xh.p)(hh, bh),
+         kh = Bh.map((hh => {
```

#### 36. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2041` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L443-L444) · [Before (L2041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L2041)

```diff
-             customTexturePackKey: aZ
+             membershipName: bh,
+             game: Bh
```

#### 37. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2043-L2107` → after: `L446-L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L446-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L446-L453) · [Before (L2043-L2107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L2043-L2107)

```diff
-           eZ("Success"), VZ("customTexturePackKey", aZ), tZ.current = QZ, iZ.current = void 0, XZ(void 0), !ZZ || WZ.gamePublished || oZ || vZ.k.showGamePublished(WZ.name, YZ()), setTimeout((() => {
-             VZ("gamePublished", ZZ), eZ("Enter")
-           }), 1e3)
-         })).catch((ZZ => {
-           if (ZZ instanceof pZ.e && ZZ.errorMessageForUser === yZ.N && void 0 === fZ) return eZ("Enter"), void EZ(!0);
-           var QZ;
-           (console.error("Failed to save schematic:", ZZ), eZ("Error"), ZZ instanceof pZ.e && ZZ.errorMessageForUser) && KZ.NotificationProvider.showAlertPopup({
-             title: "worldBuilder:changesNotSaved",
-             subtitle: ZZ.errorMessageForUser,
-             textOpts: {
-               subtitle: null !== (QZ = ZZ.errorMessageTranslationParams) && void 0 !== QZ ? QZ : void 0
-             },
-             confirmText: "general:ok"
-           });
-           setTimeout((() => {
-             eZ("Enter")
- ... (49 more removed lines; see GitHub link above)
+           return null === Bh ? bh : (0, xh.w)(Vh, "memberCores:membershipInGame", {
+             membership: bh,
+             game: Bh.name
+           })
+         }));
+       return new Intl.ListFormat(Vh, {
+         type: "conjunction"
+       }).format(kh)
```

#### 38. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2110` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L456) · [Before (L2110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L2110)

```diff
-   8533: (ZZ, fZ, QZ) => {
+   8484: (hh, bh, Bh) => {
```

#### 39. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2112` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L458) · [Before (L2112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L2112)

```diff
-       d: () => rZ
+       c: () => Wh
```

#### 40. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2114-L2115` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L460) · [Before (L2114-L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L2114-L2115)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 41. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2117-L2118` → after: `L462-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L462-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L462-L468) · [Before (L2117-L2118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L2117-L2118)

```diff
-       pZ = QZ(2269),
-       yZ = QZ(1395);
+       kh = Bh(1835),
+       Oh = Bh(1937),
+       vh = Bh(5793),
+       Zh = Bh(810),
+       Rh = Bh(5768),
+       nh = Bh(7014),
+       oh = Bh(1364);
```

#### 42. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2122-L2125` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L472-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L472-L473) · [Before (L2122-L2125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L2122-L2125)

```diff
-         children: fZ,
-         className: QZ,
-         padDefaultFocus: sZ = !1,
-         onScrolledToEnd: rZ
+         game: bh,
+         defer: Bh = !1
```

#### 43. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2127-L2136` → after: `L475-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L475-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L475-L478) · [Before (L2127-L2136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L2127-L2136)

```diff
-       const NZ = (0, aZ.useRef)(null),
-         {
-           after: gZ
-         } = (0, pZ.k)(NZ, "y");
-       return (0, aZ.useEffect)((() => {
-         gZ || null === rZ || void 0 === rZ || rZ()
-       }), [gZ, rZ]), (0, yZ.jsx)("div", {
-         ref: NZ,
-         className: GZ()("ScrollToEndText", QZ, {
-           ScrollToEndTextMoreBelow: gZ
+       const xh = (0, Zh.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Wh = (0, Rh.e)(bh, xh),
+         Th = (0, vh.f)(Wh, {
+           defer: Bh
```

#### 44. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2138-L2141` → after: `L480-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L480-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L480-L498) · [Before (L2138-L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L2138-L2141)

```diff
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         "data-pad-default-focus": sZ || void 0,
-         children: fZ
+         Hh = void 0 !== Th.blurhash;
+       return (0, oh.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
+           loaderType: "Secondary"
+         }), !Th.failed && (null !== Th.src || Hh) && (0, oh.jsx)("div", {
+           className: Vh()("SchematicImage", nh.e, {
+             SchematicImageFadeIn: Th.fadeIn && !Hh
+           }),
+           style: (0, nh.d)(Th),
+           children: (0, oh.jsx)(nh.b, {
+             image: Th
+           })
+         }), Th.failed && (0, oh.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, oh.jsx)(kh.b, {
+ ... (3 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2144-L2145` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/147.js#L501) · [Before (L2144-L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/147.js#L2144-L2145)

```diff
-   },
-   8514: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/148.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/148.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162)

#### 1. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L2)

```diff
- export const ids = [148, 149];
+ export const ids = [148];
```

#### 2. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L4)

```diff
-   39468: (ZZ, fZ, QZ) => {
+   8523: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L6)

```diff
-       c: () => rZ
+       d: () => Wh,
+       e: () => oh,
+       h: () => Th
```

#### 4. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L8` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L10-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L10-L12) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L8)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1546),
+       Vh = (Bh(8527), Bh(1467)),
+       kh = Bh(1326),
```

#### 5. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L10-L12` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L14-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L14-L17) · [Before (L10-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L10-L12)

```diff
-       GZ = QZ(74),
-       pZ = QZ(2269),
-       yZ = QZ(1395);
+       vh = Bh(1815),
+       Zh = (Bh(52), Bh(7290)),
+       Rh = Bh(1835),
+       nh = Bh(1364);
```

#### 6. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L16-L17` → after: `L21-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L21-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L21-L26) · [Before (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L16-L17)

```diff
-         locked: fZ,
-         children: QZ
+         children: bh,
+         label: Bh,
+         className: kh,
+         circleInfoText: Zh,
+         disabled: oh,
+         onLabelClick: Wh
```

#### 7. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L19-L25` → after: `L28-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L28-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L28-L34) · [Before (L19-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L19-L25)

```diff
-       const aZ = (0, GZ.useRef)(null),
-         rZ = (0, pZ.k)(aZ, "y");
-       return (0, yZ.jsx)("div", {
-         ref: aZ,
-         className: sZ()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: rZ.before,
-           CreateCustomLobbyBodyMoreBelow: rZ.after
+       const {
+         t: Th
+       } = (0, Vh.D)(), Hh = (0, nh.jsxs)(xh.c, {
+         level: 2,
+         surface: "panel",
+         className: Oh()("Label", {
+           ClickableLabel: void 0 !== Wh
```

#### 8. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L27-L28` → after: `L36-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L36-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L36-L53) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L27-L28)

```diff
-         "data-pad-ignore": fZ || void 0,
-         children: QZ
+         "data-click-sound": void 0 === Wh || oh ? void 0 : "on",
+         onClick: Wh,
+         children: [Th(Bh), Zh && (0, nh.jsx)(Rh.b, {
+           name: "circle-info"
+         })]
+       });
+       return (0, nh.jsxs)("div", {
+         className: Oh()("LabeledInput", {
+           [kh]: kh,
+           DisabledLabelInput: oh
+         }),
+         children: [Zh && (0, nh.jsx)(vh.f, {
+           tooltipInner: (0, nh.jsx)("div", {
+             className: "LabeledInputTooltip",
+             children: Th(Zh)
+           }),
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L51-L63` → after: `L58-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L58-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L58-L80) · [Before (L51-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L51-L63)

```diff
-       const fZ = {
-         closed: !1
-       };
-       yZ.NotificationProvider.showCustomPopup({
-         body: QZ => (0, vZ.jsx)(qZ, {
-           flow: fZ,
-           close: QZ,
-           ...ZZ
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         onClose: () => {
-           fZ.closed = !0
-         }
+       let {
+         checked: bh,
+         setChecked: Bh,
+         disabled: Vh = !1,
+         ariaLabel: kh
+       } = hh;
+       return (0, nh.jsx)(xh.c, {
+         level: 2,
+         surface: "panel",
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": Vh || void 0,
+         onClick: hh => {
+           Vh || Bh(!bh)
+         },
+         children: (0, nh.jsx)(Zh.c, {
+ ... (7 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L69-L74` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L86-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L86-L88) · [Before (L69-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L69-L74)

```diff
-         flow: fZ,
-         close: QZ,
-         onCreating: yZ,
-         onCreated: uZ,
-         onFailedClosed: qZ,
-         join: zZ
+         checked: bh,
+         setChecked: Bh,
+         disabled: xh
```

#### 11. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L76-L147` → after: `L90-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L90-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L90-L104) · [Before (L76-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L76-L147)

```diff
-       const {
-         t: hZ
-       } = (0, pZ.J)(), [oZ, nZ] = (0, sZ.useState)(aZ.p), [JZ, cZ] = (0, sZ.useState)(!1), [bZ, AZ] = (0, sZ.useState)(""), WZ = (0, CZ.b)(), SZ = ZZ => ({
-         isEnabled: () => oZ.plugins[ZZ],
-         yE: fZ => {
-           nZ({
-             ...oZ,
-             plugins: {
-               ...oZ.plugins,
-               [ZZ]: fZ
-             }
-           })
-         }
-       });
-       return (0, vZ.jsxs)("div", {
-         className: "CreateCustomLobby",
- ... (56 more removed lines; see GitHub link above)
+       return (0, nh.jsx)("div", {
+         className: Oh()("SwitchContainer", {
+           SwitchContainerDisabled: xh
+         }),
+         "data-click-sound": xh ? void 0 : "on",
+         onClick: () => {
+           xh || Bh(!bh)
+         },
+         children: (0, nh.jsx)(Zh.c, {
+           checked: bh,
+           onChange: hh => {
+             Bh(hh.target.checked)
+           },
+           disabled: !!xh
+         })
```

#### 12. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L151` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L108) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L151)

```diff
-   8516: (ZZ, fZ, QZ) => {
+   8530: (hh, bh, Bh) => {
```

#### 13. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L155` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L112) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L155)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 14. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L157-L161` → after: `L114-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L114-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L114-L118) · [Before (L157-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L157-L161)

```diff
-       GZ = QZ(8518),
-       pZ = QZ(1509),
-       yZ = QZ(1581),
-       rZ = QZ(1395);
-     const NZ = [...GZ.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       kh = Bh(8533),
+       Oh = Bh(1467),
+       vh = Bh(1546),
+       Zh = Bh(1364);
+     const Rh = [...kh.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 15. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L169` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L126) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L169)

```diff
-       } = (0, pZ.J)(), sZ = (ZZ.advancedMode ? NZ.map((fZ => [fZ, ZZ.callbacks[fZ]])) : GZ.i.map((fZ => [fZ, ZZ.callbacks[fZ]]))).map((ZZ => {
+       } = (0, Oh.D)(), Vh = (hh.advancedMode ? Rh.map((bh => [bh, hh.callbacks[bh]])) : kh.l.map((bh => [bh, hh.callbacks[bh]]))).map((hh => {
```

#### 16. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L185` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L142) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L185)

```diff
-         }), (0, rZ.jsx)(yZ.d, {
+         }), (0, Zh.jsx)(vh.c, {
```

#### 17. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L198` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L155) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L198)

```diff
-           yE: aZ
+           vI: xh
```

#### 18. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L204-L205` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L161-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L161-L162) · [Before (L204-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L204-L205)

```diff
-       } = (0, pZ.J)(), gZ = QZ();
-       return (0, rZ.jsxs)(yZ.d, {
+       } = (0, Oh.D)(), nh = Bh();
+       return (0, Zh.jsxs)(vh.c, {
```

#### 19. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L219` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L176) · [Before (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L219)

```diff
-             src: `/textures/games/classic/customGames/${fZ}.png`,
+             src: `/textures/games/classic/customGames/${bh}.png`,
```

#### 20. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L256` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L213) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L256)

```diff
-   39461: (ZZ, fZ, QZ) => {
+   8552: (hh, bh, Bh) => {
```

#### 21. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L258-L259` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L215) · [Before (L258-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L258-L259)

```diff
-       d: () => gZ,
-       g: () => IZ
+       d: () => Rh
```

#### 22. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L261-L262` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L217) · [Before (L261-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L261-L262)

```diff
-     var aZ = QZ(1581),
-       sZ = (QZ(74), QZ(1360)),
+     var xh = Bh(1326),
```

#### 23. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L264-L267` → after: `L219-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L219-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L219-L288) · [Before (L264-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L264-L267)

```diff
-       pZ = QZ(8518),
-       yZ = QZ(481),
-       rZ = QZ(1509),
-       NZ = QZ(1395);
+       kh = Bh(1467),
+       Oh = Bh(1835),
+       vh = Bh(1364);
+ 
+     function Zh(hh) {
+       let {
+         textKey: bh,
+         allowed: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, kh.D)();
+       return (0, vh.jsxs)("li", {
+         className: Vh()("PolicyListItem", Bh ? "Allowed" : "NotAllowed"),
+         children: [(0, vh.jsx)(Oh.b, {
+           name: Bh ? "check" : "x"
+ ... (54 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L271-L274` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L292) · [Before (L271-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L271-L274)

```diff
-         value: fZ,
-         onChange: QZ,
-         showAll: sZ,
-         disabled: gZ = !1
+         onAnswer: bh
```

#### 25. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L278` → after: `L338-L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L338-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L338-L443) · [Before (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L278)

```diff
-       } = (0, rZ.J)();
+       } = (0, kh.D)(), [bh, Bh] = (0, xh.useState)(!1);
+       return (0, Wh.jsxs)(Wh.Fragment, {
+         children: [(0, Wh.jsxs)(Rh._, {
+           className: "PublishingPolicyLink",
+           onClick: () => {
+             Bh(!0)
+           },
+           children: [(0, Wh.jsx)(vh.b, {
+             name: "shield-halved"
+           }), " ", hh("worldBuilder:publishingPolicy")]
+         }), bh && (0, Wh.jsx)(Zh.h, {
+           close: () => {
+             Bh(!1)
+           },
+           exitButton: !0,
+           className: "PublishingPolicyPopup",
+ ... (90 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L280-L281` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L445-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L445-L446) · [Before (L280-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L280-L281)

```diff
-         className: GZ()("BloxdForm GamemodeForm", {
-           BasicOptions: !sZ
+         className: Vh()("ManageField", {
+           ManageFieldDisabled: xh
```

#### 27. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L283-L293` → after: `L448-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L448-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L448-L637) · [Before (L283-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L283-L293)

```diff
-         children: [(0, NZ.jsx)("div", {
-           className: "SectionTitle",
-           children: IZ("classic:defaultGamemode")
-         }), (0, NZ.jsx)(aZ.d, {
-           level: 2,
-           className: "SectionBody",
-           children: pZ.x.map((ZZ => sZ || (0, pZ.q)(ZZ) ? (0, NZ.jsx)("button", {
-             type: "button",
-             className: GZ()("WorldGamemode", {
-               Selected: fZ === ZZ
-             }),
+         children: [(0, Hh.jsxs)("div", {
+           className: "ManageFieldText",
+           children: [(0, Hh.jsx)("div", {
+             className: "ManageFieldLabel",
+             children: bh
+           }), (0, Hh.jsx)("div", {
+             className: "ManageFieldCaption",
+             children: Bh
+           })]
+         }), (0, Hh.jsx)("div", {
+           className: "ManageFieldControl",
+           children: kh
+         })]
+       })
+     }
+ 
+ ... (174 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L295-L302` → after: `L639-L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L639-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L639-L641) · [Before (L295-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L295-L302)

```diff
-             onClick: () => {
-               QZ(ZZ)
-             },
-             style: {
-               "--background-image": `url(${yZ.B[ZZ]})`
-             },
-             children: yZ.z[ZZ]
-           }, ZZ) : null))
+             advancedMode: !0,
+             hideWrapper: !0
+           })
```

#### 29. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L309-L314` → after: `L749-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L749-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L749-L752) · [Before (L309-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L309-L314)

```diff
-         mapTypes: fZ,
-         value: QZ,
-         onChange: sZ,
-         showAll: gZ,
-         disabled: IZ = !1,
-         children: CZ
+         schematicId: Bh,
+         hasReadUploadPolicy: Vh,
+         onPolicyValidationError: Zh,
+         onThumbnailReady: Rh
```

#### 30. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L318` → after: `L756-L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L756-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L756-L806) · [Before (L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L318)

```diff
-       } = (0, rZ.J)();
+       } = (0, vh.D)(), [Th, Hh] = (0, xh.useState)(null), [fh, Xh] = (0, xh.useState)(""), [Kh, mh] = (0, xh.useState)(""), [wh, ih] = (0, xh.useState)(!0), [Yh, Qh] = (0, xh.useState)(!1), Lh = (0, xh.useRef)(!1), [Jh, qh] = (0, xh.useState)(null), [zh, ch] = (0, xh.useState)(!1 … [truncated]
+         getRootProps: Ph,
+         getInputProps: rh,
+         isDragActive: Uh
+       } = (0, lh.b)({
+         accept: {
+           "image/*": Sh
+         },
+         multiple: !1,
+         onDropRejected: hh => {
+           hh.some((hh => hh.errors.some((hh => "file-invalid-type" === hh.code)))) && (yh(""), qh(Wh("feedback:fileTypeImages")))
+         },
+         onDrop: async hh => {
+           if (0 === hh.length) return;
+           const bh = hh[0],
+             Bh = yh(bh.name);
+ ... (35 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L320-L322` → after: `L808-L1150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L808-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L808-L1150) · [Before (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L320-L322)

```diff
-         className: GZ()("BloxdForm MapTypeForm", {
-           BasicOptions: !gZ
-         }),
+         className: "ThumbnailUploadContainer",
+         children: [(0, sh.jsxs)("div", {
+           ...Ph({
+             className: th()("ThumbnailUploadDropzone", {
+               ActiveDrag: Uh,
+               ValidationError: hb
+             })
+           }),
+           children: [(0, sh.jsx)("input", {
+             ...rh()
+           }), !Uh && Mh ? (0, sh.jsxs)(sh.Fragment, {
+             children: [(0, sh.jsxs)("div", {
+               className: "ThumbnailAspectPreviews",
+               children: [(0, sh.jsxs)("div", {
+                 className: "ThumbnailAspectPreview",
+                 children: [(0, sh.jsx)("div", {
+ ... (327 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L325-L326` → after: `L1314-L1318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1314-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L1314-L1318) · [Before (L325-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L325-L326)

```diff
-           children: KZ("customLobby:mapType")
-         }), (0, NZ.jsx)(aZ.d, {
+           children: [Th("thumbnail:gameThumbnail"), ah && (0, sh.jsx)("span", {
+             className: th()("ThumbnailActionMsg", `ThumbnailActionMsg--${ah.type}`),
+             children: ah.text
+           })]
+         }), (0, sh.jsxs)(yh.c, {
```

#### 33. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L329-L332` → after: `L1321-L1505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1321-L1505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L1321-L1505) · [Before (L329-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L329-L332)

```diff
-           children: fZ.map((ZZ => gZ || (0, pZ.s)(ZZ) ? (0, NZ.jsx)("button", {
-             type: "button",
-             className: GZ()("MapType", {
-               Selected: QZ === ZZ
+           children: [Yh.length > 0 && (0, sh.jsx)(Mh, {
+             rejectedThumbnails: Yh,
+             isAcknowledging: dh,
+             onAcknowledge: async function() {
+               Ih(!0);
+               const hh = await Promise.allSettled(Yh.map((hh => {
+                 let {
+                   thumbnail: bh
+                 } = hh;
+                 return Xh.c.deleteSchematicThumbnail(Hh, bb(bh))
+               })));
+               if (!lh.current) return;
+               Ih(!1);
+               const bh = hh.filter((hh => "rejected" === hh.status));
+               bh.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", bh), jh({
+                 text: Th("thumbnail:failedToHideRejections"),
+ ... (169 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L334` → after: `L1507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L1507) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L334)

```diff
-             disabled: IZ,
+             "data-click-sound": fh ? "on" : void 0,
```

#### 35. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L336` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L1509) · [Before (L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L336)

```diff
-               sZ(ZZ)
+               fh && (Rh(null), Bh(null), oh(null))
```

#### 36. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L338-L339` → after: `L1511-L1808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1511-L1808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L1511-L1808) · [Before (L338-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L338-L339)

```diff
-             style: {
-               "--background-image": `url(${yZ.p[ZZ]})`
+             children: (0, sh.jsx)("div", {
+               className: "TexturePackName",
+               children: "No Override"
+             })
+           }), Object.values(xb.n).map((hh => (0, sh.jsx)(kb.g, {
+             id: hh,
+             isSelected: hh === Zh,
+             setSelected: mh,
+             disabled: !fh
+           }, hh)))]
+         }), Zh === xb.n.CUSTOM && (0, sh.jsx)(Ob.e, {
+           folderName: nh,
+           onTexturePackUpdated: mh,
+           disabled: !fh,
+           maxFileSizeMb: 25,
+           packOwner: "customGame"
+ ... (282 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L341-L343` → after: `L1810-L1853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1810-L1853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L1810-L1853) · [Before (L341-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L341-L343)

```diff
-             children: yZ.m[ZZ]
-           }, ZZ) : null))
-         }), CZ]
+             disabled: wh || null !== Vh || null !== mh,
+             children: [(0, Hh.jsx)(vh.b, {
+               name: "rocket-launch"
+             }), " ", th("worldBuilder:publishAsGame"), " ", (0, Hh.jsx)(vh.b, {
+               name: "info-circle"
+             })]
+           })
+         }), !0 === fh.gamePublished && (0, Hh.jsxs)(Hh.Fragment, {
+           children: [(0, Hh.jsx)(Rh.f, {
+             tooltipInner: (0, Hh.jsx)("div", {
+               className: "PublishButtonTooltip",
+               children: th("worldBuilder:unpublishAsGameDescription")
+             }),
+             children: (0, Hh.jsxs)(Zh.R, {
+               onClick: bh.unpublishSchematic,
+               disabled: wh,
+ ... (28 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L347` → after: `L1857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L1857) · [Before (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L347)

```diff
-   8518: (ZZ, fZ, QZ) => {
+   8588: (hh, bh, Bh) => {
```

#### 39. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L349-L351` → after: `L1859-L1885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1859-L1885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L1859-L1885) · [Before (L349-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L349-L351)

```diff
-       B: () => NZ,
-       d: () => pZ,
-       e: () => sZ,
+       b: () => Oh,
+       e: () => kh
+     });
+     var xh = Bh(1473),
+       Vh = Bh(1965);
+     async function kh(hh, bh) {
+       try {
+         return await Vh.c.getGame(hh, bh, !0)
+       } catch (Bh) {
+         if ((0, Vh.f)(Bh)) throw Bh;
+         return console.error("Failed to get game, asking again", Bh), await Vh.c.getGame(hh, bh, !0)
+       }
+     }
+     async function Oh(hh) {
+       const bh = await fetch(`${xh.clientSideServerUrls.s3Url}/${hh}`, {
+         headers: {
+ ... (11 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L353-L361` → after: `L1887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L1887) · [Before (L353-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L353-L361)

```diff
-       i: () => CZ,
-       j: () => qZ,
-       m: () => rZ,
-       n: () => aZ,
-       p: () => KZ,
-       q: () => vZ,
-       s: () => uZ,
-       w: () => GZ,
-       x: () => yZ
+       j: () => Rh
```

#### 41. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L363-L388` → after: `L1889-L1931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1889-L1931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L1889-L1931) · [Before (L363-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L363-L388)

```diff
-     const aZ = ["public", "unlisted", "private"],
-       sZ = {
-         public: "Public",
-         unlisted: "Unlisted",
-         private: "Private"
-       },
-       GZ = 20,
-       pZ = {
-         adminLocked: "Lobby was locked by a Bloxd admin.",
-         banned: "Banned from lobby.",
-         private: "Lobby was locked by owner.",
-         notWhitelisted: "Only players on this world's whitelist can join."
-       },
-       yZ = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
-       rZ = ["default", "customSchematic"],
-       NZ = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
- ... (10 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(1965),
+       kh = Bh(1467),
+       Oh = Bh(1388);
+ 
+     function vh() {
+       let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const {
+         userContext: bh
+       } = (0, Oh.e)(), [Bh, kh] = (0, xh.useState)((() => ({
+         loading: hh && bh.isLoggedIn(),
+         eligibility: null
+       })));
+       if ((0, xh.useEffect)((() => {
+           if (!hh || !bh.isLoggedIn()) return void kh({
+             loading: !1,
+ ... (27 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L390` → after: `L1933-L2010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1933-L2010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L1933-L2010) · [Before (L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L390)

```diff
-       };
+       }
+     }
+ 
+     function Zh() {
+       const {
+         t: hh,
+         selectedLanguage: bh
+       } = (0, kh.D)();
+       return (Bh, xh) => hh(Bh, {
+         date: (0, kh.g)(bh.code, Bh, xh, {
+           dateStyle: "medium",
+           timeStyle: "short"
+         })
+       })
+     }
+ 
+ ... (62 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L393` → after: `L2013-L2113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R2013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L2013-L2113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L2013-L2113) · [Before (L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L393)

```diff
-       return gZ.includes(ZZ)
+       var bh, Bh;
+       let {
+         onNavigateAway: mh,
+         inSourceWorld: wh = !1,
+         canManage: lh = !0,
+         presetGameCategory: Ch = null
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: ih
+       } = (0, th.e)(), Yh = (0, fh.useNavigatePreserveSearch)(), [Qh, Lh] = (0, xh.useState)({
+         ...hh,
+         gameCategory: null !== Ch && void 0 !== Ch ? Ch : hh.gameCategory
+       }), [ph, dh] = (0, xh.useState)("Enter"), [Ih, Jh] = (0, xh.useState)(void 0), [Sh, ah] = (0, xh.useState)(!1), Nh = (0, xh.useRef)(Kh(hh, hh.gamePublished)), gh = (0, xh.useRef)(void 0), Fh = "Enter" === ph, sh = null !== (bh = null === (Bh = (0, Xh.c)(lh).eligibility) ||  … [truncated]
+ 
+       function ch(hh, bh) {
+         Lh((Bh => ({
+ ... (85 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L397` → after: `L2127-L2149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R2127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L2127-L2149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L2127-L2149) · [Before (L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L397)

```diff
-       return IZ.includes(ZZ)
+       let {
+         children: bh,
+         className: Bh,
+         padDefaultFocus: Vh = !1,
+         onScrolledToEnd: Zh
+       } = hh;
+       const Rh = (0, xh.useRef)(null),
+         {
+           after: nh
+         } = (0, Oh.k)(Rh, "y");
+       return (0, xh.useEffect)((() => {
+         nh || null === Zh || void 0 === Zh || Zh()
+       }), [nh, Zh]), (0, vh.jsx)("div", {
+         ref: Rh,
+         className: kh()("ScrollToEndText", Bh, {
+           ScrollToEndTextMoreBelow: nh
+ ... (7 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L401-L402` → after: `L2152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R2152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L2152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/148.js#L2152) · [Before (L401-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/148.js#L401-L402)

```diff
-   8514: () => {},
-   39451: () => {}
+   8527: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/149.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/149.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353)

#### 1. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/149.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/149.js#L2)

```diff
- export const ids = [149];
+ export const ids = [149, 150];
```

#### 2. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L4` → after: `L4-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L4-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/149.js#L4-L347) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/149.js#L4)

```diff
-   8518: (ZZ, fZ, QZ) => {
+   39416: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Zh
+     });
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(52),
+       Oh = Bh(2260),
+       vh = Bh(1364);
+ 
+     function Zh(hh) {
+       let {
+         locked: bh,
+         children: Bh
+       } = hh;
+       const xh = (0, kh.useRef)(null),
+ ... (328 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L7-L10` → after: `L350-L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L350-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/149.js#L350-L355) · [Before (L7-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/149.js#L7-L10)

```diff
-       d: () => pZ,
-       e: () => sZ,
-       g: () => IZ,
-       i: () => CZ,
+       C: () => th,
+       D: () => kh,
+       E: () => vh,
+       H: () => Rh,
+       b: () => Oh,
+       f: () => Vh,
```

#### 4. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L12-L13` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/149.js#L357) · [Before (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/149.js#L12-L13)

```diff
-       m: () => rZ,
-       n: () => aZ,
+       l: () => Wh,
```

#### 5. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L16-L18` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L360-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/149.js#L360-L361) · [Before (L16-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/149.js#L16-L18)

```diff
-       s: () => uZ,
-       w: () => GZ,
-       x: () => yZ
+       u: () => xh,
+       y: () => Th
```

#### 6. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L57` → after: `L400-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L400-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/149.js#L400-L402) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/149.js#L57)

```diff
-   }
+   },
+   8527: () => {},
+   39396: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/150.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/150.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166)

#### 1. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/150.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/150.js#L2)

```diff
- export const ids = [149, 150];
+ export const ids = [150];
```

#### 2. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L4-L622` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/150.js#L4) · [Before (L4-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/150.js#L4-L622)

```diff
-   13561: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => Uf
-     });
-     var aZ = QZ(1979),
-       sZ = QZ(20),
-       GZ = QZ(7661),
-       pZ = QZ(74),
-       yZ = QZ(1900);
-     var rZ = QZ(2637),
-       NZ = QZ(1970),
-       gZ = QZ(1782),
-       IZ = QZ(1509),
-       CZ = QZ(13564),
-       KZ = QZ(13572),
-       vZ = QZ(13577),
- ... (603 more removed lines; see GitHub link above)
+   8533: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1069-L1105` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/150.js#L14) · [Before (L1069-L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/150.js#L1069-L1105)

```diff
-       k: () => CZ
-     });
-     const aZ = {
-       reason: "matchNotKept"
-     };
- 
-     function sZ(ZZ) {
-       return "object" === typeof ZZ && null !== ZZ && ZZ.reason === aZ.reason
-     }
-     const GZ = "replays/m/",
-       pZ = 7776e6,
-       yZ = "A-Za-z0-9_",
-       rZ = new RegExp(`^${GZ.replace(/\//g,"\\/")}\\d{8}\\/[${yZ}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
- 
-     function NZ(ZZ) {
-       return "string" === typeof ZZ && rZ.test(ZZ)
- ... (21 more removed lines; see GitHub link above)
+       l: () => Wh,
```

#### 4. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1108-L1110` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L17-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/150.js#L17-L18) · [Before (L1108-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/150.js#L1108-L1110)

```diff
-       s: () => uZ,
-       w: () => GZ,
-       x: () => yZ
+       u: () => xh,
+       y: () => Th
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/151.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/151.js` (83 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b)

#### 1. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L2)

```diff
- export const ids = [149, 151];
+ export const ids = [150, 151];
```

#### 2. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4-L3569` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L4-L6) · [Before (L4-L3569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4-L3569)

```diff
-   13572: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => GZ,
-       d: () => rZ,
-       g: () => pZ,
-       i: () => gZ,
-       m: () => IZ,
-       p: () => KZ,
-       s: () => CZ
-     });
-     var aZ = QZ(913),
-       sZ = QZ(8518);
- 
-     function GZ(ZZ) {
-       return pZ(ZZ) === aZ.d.gameOrPluginOnPlayerAuthRejected.code
-     }
- ... (3550 more removed lines; see GitHub link above)
+   13680: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => Fb
```

#### 3. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3571-L3573` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L8-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L8-L23) · [Before (L3571-L3573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3571-L3573)

```diff
-     var aZ = QZ(6280),
-       sZ = QZ(6282),
-       GZ = QZ(2505),
+     var xh = Bh(1986),
+       Vh = Bh(19),
+       kh = Bh(7688),
+       Oh = Bh(52),
+       vh = Bh(1910);
+     var Zh = Bh(2639),
+       Rh = Bh(1974),
+       nh = Bh(1804),
+       oh = Bh(1467),
+       Wh = Bh(13687),
+       Th = Bh(13696),
+       Hh = Bh(13702),
+       th = Bh(3127),
+       fh = Bh(395),
+       Xh = Bh(1391),
+       Kh = Bh(1461),
```

#### 4. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3575-L3580` → after: `L25-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L25-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L25-L32) · [Before (L3575-L3580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3575-L3580)

```diff
-       yZ = QZ(7130),
-       rZ = QZ(6205),
-       NZ = QZ(965),
-       gZ = QZ(34),
-       IZ = (QZ(6246), QZ(6256));
-     const CZ = "lowFullModelDraw";
+       wh = Bh(1508),
+       lh = Bh(2374),
+       Ch = Bh(87),
+       ih = Bh(810),
+       Yh = Bh(2973),
+       Qh = Bh(1738),
+       Lh = Bh(1901),
+       ph = Bh(6621);
```

#### 5. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3583-L3597` → after: `L35-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L35-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L35-L65) · [Before (L3583-L3597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3583-L3597)

```diff
-       const ZZ = (0, NZ.x)(),
-         fZ = null === ZZ ? void 0 : function(ZZ) {
-           return "adreno_6" === ZZ ? (0, IZ.g)() ? .1 : 1 : "adreno_7" === ZZ ? .1 : void 0
-         }(ZZ);
-       return void 0 !== fZ && function() {
-         const ZZ = gZ.j.getItem(CZ);
-         if ("number" === typeof ZZ && ZZ >= 0 && ZZ < 1) return ZZ;
-         const fZ = Math.random();
-         return gZ.j.setItem(CZ, fZ), fZ
-       }() >= fZ
-     }
-     var vZ = QZ(8385),
-       uZ = QZ(42477),
-       qZ = QZ(42480),
-       zZ = QZ(10866);
+       (0, Lh.c)();
+       const hh = () => {
+           setTimeout(Lh.n, 0)
+         },
+         bh = bh => {
+           (function(hh) {
+             return !/^F\d+$/.test(hh.key) && (0, ph.d)(hh)
+           })(bh) && hh()
+         };
+       return window.addEventListener("click", hh), window.addEventListener("keydown", bh), () => {
+         window.removeEventListener("click", hh), window.removeEventListener("keydown", bh)
+       }
+     }
+     var Ih = Bh(6935),
+       Jh = Bh(7483),
+       Sh = Bh(7287),
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3599-L3615` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L67-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L67-L70) · [Before (L3599-L3615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3599-L3615)

```diff
-     function hZ(ZZ, fZ) {
-       const QZ = qZ.k[fZ.policy];
-       if (void 0 !== fZ.builtIn) return ZZ.setShaderPackPreset((0, aZ.e)(fZ.builtIn, fZ.plantless), QZ);
-       const sZ = (0, zZ.c)(fZ.variants);
-       return ZZ.setShaderPack(sZ.variantFlags, sZ.hooks, sZ.moduleCodes, (0, qZ.G)(fZ.layers), QZ, fZ.keepCircleShadows)
-     }
-     var oZ = QZ(42489);
-     const nZ = 0,
-       JZ = 1,
-       cZ = 2,
-       bZ = 3,
-       AZ = 4,
-       WZ = "shaderPack:failedToCompile";
-     class SZ extends Error {
-       constructor(ZZ) {
-         super(`the shader pack can't run in this game: ${ZZ}`), this.messageKey = ZZ, this.name = "ShaderPackJoinError"
- ... (1 more removed lines; see GitHub link above)
+     function Uh() {
+       (0, Oh.useEffect)((() => {
+         Ph.f.skipPlayWait()
+       }), [])
```

#### 7. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3621-L3722` → after: `L74-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L74-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L74-L100) · [Before (L3621-L3722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3621-L3722)

```diff
-       var fZ;
-       return null !== (fZ = ZZ.harnessPolicy) && void 0 !== fZ ? fZ : eZ
-     }
-     class XZ {
-       constructor(ZZ) {
-         this.deps = ZZ, this.pagePack = void 0, this.loaded = null, this.policy = eZ, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
-           status: "none"
-         }))).then((async ZZ => (this.loaded = ZZ, "active" === ZZ.status && (this.handOverToPreviews(ZZ.pack, MZ(ZZ)), this.policy = await this.homePolicy(ZZ), this.handOver()), ZZ)))
-       }
-       async join(ZZ) {
-         this.leave();
-         const fZ = this.game,
-           [QZ, GZ] = await Promise.all([this.pagePack, this.policyOf(ZZ)]);
-         if (fZ !== this.game || "none" === QZ.status || LZ) return null;
-         const pZ = "active" === QZ.status ? (0, aZ.p)(QZ.pack, GZ) : (0, sZ.m)(QZ.variants, GZ);
-         if (pZ && "active" === QZ.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
- ... (86 more removed lines; see GitHub link above)
+       let {
+         onApply: bh,
+         onSkip: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, oh.D)();
+       return Uh(), (0, rh.jsx)(Gh.l, {
+         icon: "download",
+         title: "customTexturePack:downloadTitle",
+         subtitle: (0, rh.jsxs)("div", {
+           className: "CustomTexturePackDownloaderSubtitleText",
+           children: [xh("customTexturePack:downloadPrompt"), (0, rh.jsx)("div", {
+             className: "CustomTexturePackDownloaderWarningText",
+             children: xh("customTexturePack:authorWarning")
+           }), (0, rh.jsx)("div", {
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3724-L3786` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L102) · [Before (L3724-L3786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3724-L3786)

```diff
-       }
-       dropToClassic() {
-         if (LZ) return;
-         LZ = !0, this.deps.droppedToClassic();
-         const {
-           looks: ZZ,
-           core: fZ,
-           previews: QZ
-         } = this.deps, aZ = () => {
-           for (const ZZ of [fZ, QZ]) null !== ZZ && ZZ.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
-         };
-         if (null === ZZ) return void aZ();
-         (async () => {
-           for (let QZ = 1;; QZ++) try {
-             return void await ZZ.ensure("classic")
-           } catch (fZ) {
- ... (47 more removed lines; see GitHub link above)
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3791-L3892` → after: `L105-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L105-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L105-L116) · [Before (L3791-L3892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3791-L3892)

```diff
-     function tZ(ZZ, fZ, sZ, GZ, NZ) {
-       let gZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-       const IZ = "compatibility_mode" === (null === NZ || void 0 === NZ ? void 0 : NZ.reason),
-         CZ = IZ ? null : ZZ,
-         vZ = IZ ? null : fZ,
-         qZ = Promise.all([Promise.resolve().then((() => QZ(6233))), Promise.resolve().then((() => QZ(6261)))]).then((ZZ => {
-           let [{
-             noteShaderPackPresetRenderer: fZ
-           }, {
-             noteShaderPackPresetV2Renderer: QZ,
-             presetV2RendererOf: aZ
-           }] = ZZ;
-           fZ((() => Promise.resolve(null !== CZ && "webgpu" === (null === NZ || void 0 === NZ ? void 0 : NZ.backend)))), QZ(aZ(null !== CZ, NZ))
-         })).catch((ZZ => {
-           GZ("the shader pack preset test could not load", ZZ)
-         }));
- ... (86 more removed lines; see GitHub link above)
+     function Mh(hh) {
+       let {
+         onRetry: bh,
+         onSkip: Bh
+       } = hh;
+       return Uh(), (0, rh.jsx)(Gh.l, {
+         icon: "face-worried",
+         title: "customTexturePack:errorTitle",
+         subtitle: "customTexturePack:checkFailed",
+         confirm: {
+           text: "general:tryAgain",
+           onClick: bh
```

#### 10. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3894` → after: `L118-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L118-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L118-L121) · [Before (L3894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3894)

```diff
-         warn: GZ
+         cancel: {
+           text: "customTexturePack:skip",
+           onClick: Bh
+         }
```

#### 11. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3897-L3905` → after: `L124-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L124-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L124-L138) · [Before (L3897-L3905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3897-L3905)

```diff
-     async function iZ(ZZ) {
-       var fZ;
-       const [{
-         shaderPackPage: aZ,
-         harnessShaderPackMode: sZ
-       }, {
-         getShaderPackPolicy: GZ
-       }] = await Promise.all([QZ.e(165).then((() => QZ(42725))), QZ.e(326).then((() => QZ(54711)))]);
-       return await aZ.load(), null !== (fZ = sZ()) && void 0 !== fZ ? fZ : GZ(ZZ)
+     async function Eh(hh, bh) {
+       let Bh = !1;
+       const xh = nh.NotificationProvider.showCustomPopup({
+           body: bh => hh((() => {
+             Bh = !0, bh()
+           }), bh),
+           disableExitButton: !0,
+           disablePressBackgroundToClose: !0
+         }),
+         Vh = () => {
+           xh.tearDownNotification()
+         };
+       return null === bh || void 0 === bh || bh.addEventListener("abort", Vh, {
+         once: !0
+       }), await xh.getResult(), null === bh || void 0 === bh || bh.removeEventListener("abort", Vh), Bh && !(null !== bh && void 0 !== bh && bh.aborted)
```

#### 12. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3926-L3928` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L141-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L141-L145) · [Before (L3926-L3928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3926-L3928)

```diff
-     function GZ(ZZ) {
-       const fZ = sZ.get(ZZ >>> aZ.Sd.STORE_SHIFT);
-       return void 0 === fZ ? "unnamed store full" : `${fZ} full at ${ZZ&aZ.Sd.ROWS}`
+     function uh() {
+       return Eh(((hh, bh) => (0, rh.jsx)(Ah, {
+         onApply: hh,
+         onSkip: bh
+       })))
```

#### 13. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3932` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L160) · [Before (L3932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3932)

```diff
-       return "store " + (ZZ >>> aZ.Sd.STORE_SHIFT)
+       hh.setGamePackConfirm(uh), bb = hh
```

#### 14. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3934-L3947` → after: `L162-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L162-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L162-L172) · [Before (L3934-L3947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3934-L3947)

```diff
-   },
-   42517: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => yZ,
-       g: () => qZ,
-       k: () => rZ,
-       l: () => NZ,
-       m: () => gZ,
-       n: () => CZ
-     });
-     var aZ = QZ(42131),
-       sZ = QZ(42526);
-     const GZ = "atlas:",
-       pZ = 3e4;
+     var xb = Bh(1173),
+       Vb = Bh(2549),
+       kb = Bh(2539),
+       Ob = Bh(7200),
+       vb = Bh(2458),
+       Zb = Bh(13719),
+       Rb = Bh(2419),
+       nb = Bh(13725),
+       ob = Bh(3046),
+       Wb = Bh(13734),
+       Tb = Bh(6961);
```

#### 15. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3949-L3950` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L174-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L174-L175) · [Before (L3949-L3950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3949-L3950)

```diff
-       constructor(ZZ, fZ) {
-         super(`fetching ${ZZ} answered HTTP ${fZ}`), this.url = ZZ, this.status = fZ, this.name = "TerrainTextureFetchError"
+       constructor() {
+         super("A later join started before matchmaking ahead could")
```

#### 16. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3954-L3957` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L190-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L190-L191) · [Before (L3954-L3957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3954-L3957)

```diff
-     function rZ(ZZ) {
-       if (!ZZ.startsWith(GZ)) return null;
-       const fZ = Number(ZZ.slice(GZ.length));
-       return Number.isInteger(fZ) && fZ >= 0 ? fZ : null
+     function Lb() {
+       !(0, Qb.e)("portrait_fov_v1") && (0, ib.j)() && ((0, Qb.h)("portrait_fov_v1"), (0, Yb.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Cb.flushClientAnalyticsEvents)())
```

#### 17. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3959-L3967` → after: `L193-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L193-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L193-L198) · [Before (L3959-L3967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3959-L3967)

```diff
-     async function NZ() {
-       const ZZ = await QZ.e(9).then((() => QZ(40079)));
-       return {
-         atlasSheets: ZZ.blockAtlasUrls,
-         texture: fZ => {
-           var QZ, aZ, GZ;
-           return null !== (QZ = null !== (aZ = null !== (GZ = ZZ.animatedBlockTextures[fZ]) && void 0 !== GZ ? GZ : ZZ.rotatedBlockTextures[fZ]) && void 0 !== aZ ? aZ : sZ.b[fZ]) && void 0 !== QZ ? QZ : null
-         }
-       }
+     var pb = Bh(1093);
+ 
+     function db(hh, bh, Bh) {
+       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, sh.h)();
+       const Vh = (0, sh.e)((0, Fh.d)(hh, bh), xh);
+       return void 0 === Bh ? Vh : (0, Fh.m)(Vh, Bh)
```

#### 18. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3969-L3992` → after: `L200-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L200-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L200-L218) · [Before (L3969-L3992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3969-L3992)

```diff
-     async function gZ(ZZ) {
-       const fZ = new AbortController,
-         QZ = setTimeout((() => {
-           fZ.abort(new DOMException(`${ZZ} took over ${pZ} ms`, "TimeoutError"))
-         }), pZ);
-       let aZ;
-       try {
-         const QZ = await fetch(ZZ, {
-           signal: fZ.signal
-         });
-         if (!QZ.ok) throw new yZ(ZZ, QZ.status);
-         aZ = await QZ.blob()
-       } finally {
-         clearTimeout(QZ)
-       }
-       const sZ = await createImageBitmap(aZ, {
- ... (8 more removed lines; see GitHub link above)
+ 
+     function Ib() {
+       Zh.gameBridge.send("setLookSensitivity", (0, lb.b)())
+     }
+     const Jb = 45e3;
+ 
+     function Sb(hh, bh) {
+       return th.e.setupDiscordLobby(hh, "classic").then((() => ({
+         next: "matchmake",
+         discordContext: hh
+       }))).catch((async hh => {
+         if (console.error("Failed to setup discord lobby", hh), null !== Vh.d.get("discordContext") || !bh()) return {
+           next: "back"
+         };
+         const Bh = await (0, kb.e)();
+         return null === Bh ? {
+ ... (3 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L3997-L4014` → after: `L222-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L222-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L222-L224) · [Before (L3997-L4014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L3997-L4014)

```diff
-       const {
-         width: fZ,
-         height: QZ
-       } = ZZ, sZ = Math.max(1, Math.min(QZ, IZ)), GZ = (0, aZ.d)(fZ, sZ, {
-         willReadFrequently: !0
-       });
-       if (!GZ) throw new Error("no 2D context to read the texture back");
-       GZ.globalCompositeOperation = "copy";
-       const pZ = new Uint8Array(fZ * QZ * 4);
-       for (let aZ = 0; aZ < QZ; aZ += sZ) {
-         const yZ = Math.min(sZ, QZ - aZ);
-         GZ.drawImage(ZZ, 0, aZ, fZ, yZ, 0, 0, fZ, yZ), pZ.set(GZ.getImageData(0, 0, fZ, yZ).data, aZ * fZ * 4)
-       }
-       return {
-         width: fZ,
-         height: QZ,
- ... (2 more removed lines; see GitHub link above)
+       if (null === hh || void 0 === hh || !hh.isError()) return !1;
+       const bh = hh.asError();
+       return bh.code === fh.j.REQUEST_TO_MATCHMAKING && !(0, Kb.b)(bh.debugResult.error)
```

#### 20. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4016-L4035` → after: `L226-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L226-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L226-L244) · [Before (L4016-L4035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4016-L4035)

```diff
-     async function KZ(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gZ;
-       const aZ = [],
-         sZ = await Promise.all(ZZ.map((async ZZ => {
-           var sZ, pZ;
-           const yZ = null !== (sZ = null === (pZ = fZ.decoded) || void 0 === pZ ? void 0 : pZ.call(fZ, ZZ)) && void 0 !== sZ ? sZ : null,
-             NZ = null === yZ ? function(ZZ, fZ) {
-               if (ZZ.startsWith(GZ)) {
-                 var QZ;
-                 const aZ = rZ(ZZ);
-                 return null === aZ ? null : null !== (QZ = fZ.atlasSheets[aZ]) && void 0 !== QZ ? QZ : null
-               }
-               return fZ.texture(ZZ)
-             }(ZZ, fZ) : null,
-             gZ = null !== yZ && void 0 !== yZ ? yZ : null === NZ ? null : QZ(NZ);
-           if (null === gZ) return aZ.push({
- ... (4 more removed lines; see GitHub link above)
+ 
+     function Nb(hh) {
+       return !0 === (null === hh || void 0 === hh ? void 0 : hh.isError()) && !0 === hh.asError().debugResult.serverWaitEnded
+     }
+     async function gb(hh, bh, Bh, xh) {
+       const Oh = (0, tb.H)(bh);
+       async function vh(hh, bh, Bh, vh) {
+         if (vh.aborted) return null;
+         null === Vh.d.get("gameEntrySource") && (0, Vh.l)("directPlayUrl"), (0, yh.loadWasmPlay)().catch((() => {})), Vh.d.set({
+           gameState: "findingLobby"
+         }), mh.i.OW("loadingScreenState", "loadingPage:findingLobby");
+         const Rh = await Xh.userContextManager.getCurrentUserContext();
+         Rh.markTrafficCodeWanted(), Rh.playerHasRank("admin") || Zh.gameBridge.send("setRequestedReview", null), Zh.gameBridge.send("setRequestedGame", {
+           gameNameWithVariation: bh,
+           discordContext: hh instanceof zh.i ? hh.getSerialisableParams() : null
+         });
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4037-L4042` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L246) · [Before (L4037-L4042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4037-L4042)

```diff
-             const fZ = await gZ;
-             if (fZ.pixels.byteLength !== fZ.width * fZ.height * 4) throw new Error(`decoded ${fZ.pixels.byteLength} bytes for ${fZ.width}x${fZ.height} texels`);
-             return {
-               name: ZZ,
-               texture: fZ
-             }
+             await (0, pb.k)(kh.reqLibsLoadedPromise, Jb, "Required libraries timed out")
```

#### 22. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4044-L4048` → after: `L248-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L248-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L248-L252) · [Before (L4044-L4048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4044-L4048)

```diff
-             return aZ.push({
-               name: ZZ,
-               url: NZ,
-               error: IZ
-             }), null
+             const hh = Zh instanceof pb.f ? `Required libraries still loading after ${Jb/1e3} s: ${(0,kh.requiredLibsPending)().join(", ")}` : Zh.toString();
+             return wh.c.errorWithCode(hh, fh.j.LOAD_REQUIRED_LIBS, {
+               error: Zh,
+               severity: "medium"
+             })
```

#### 23. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4050-L4095` → after: `L254-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L254-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/151.js#L254-L273) · [Before (L4050-L4095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/151.js#L4050-L4095)

```diff
-         }))),
-         pZ = sZ.filter((ZZ => null !== ZZ)),
-         yZ = new Uint32Array(2 * pZ.length);
-       pZ.forEach(((ZZ, fZ) => {
-         let {
-           texture: QZ
-         } = ZZ;
-         yZ[2 * fZ] = QZ.width, yZ[2 * fZ + 1] = QZ.height
-       }));
-       return {
-         handOver: {
-           names: pZ.map((ZZ => {
-             let {
-               name: fZ
-             } = ZZ;
-             return fZ
- ... (30 more removed lines; see GitHub link above)
+           return mh.i.OW("matchmakeAndPlayStepCompleted", {
+             step: fh.j.LOAD_REQUIRED_LIBS,
+             totalSubSteps: 1
+           }), vh.mark("phase_libs"), (0, kh.matchmakeAndPlayMaybeUnloaded)(hh, bh, Bh, xh, Vh, Oh, vh)
+         }(hh, bh, Bh, Rh, vh, Oh, xh), Wh = oh.isError() ? oh.asError() : null;
+         if (vh.aborted) return Wh && (0, nb.c)(oh), Zh.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), null;
+         if (null !== Wh && void 0 !== Wh && Wh.debugResult.Zh) return console.log("Join cancelled:", Wh.message), null;
+         if (Wh) return oh;
+         const {
+           gameNameWithVariation: Th,
+           lobbyName: Hh
+         } = oh.getValue();
+         return Ib(), (0, Xb.Jb)().setGameViewShown(!0), Rh.recordJoin(Th, Hh), (0, Dh.f)(Th), (0, Qh.L)(), oh
+       }
+ ... (4 more added lines; see GitHub link above)
```
