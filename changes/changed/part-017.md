# Changed — Bundle Modifications Report (Part 017 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `17 / 97` (**336** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 12. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L127-L129` → after: `L96-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L96-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L96-L108) · [Before (L127-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L127-L129)

```diff
-           goTo: yZ,
-           saver: fZ.saver
-         })]
+           onOpen: hh => {
+             null !== ah && null !== Fh && (0, th.g)({
+               name: ah,
+               isOwnProfile: Nh,
+               source: Fh,
+               start: {
+                 kind: "match",
+                 entry: hh
+               },
+               goTo: Bh
+             })
+           }
+         }, `${ih}:${String(Nh)}:${String(gh)}`)]
```

#### 13. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L136-L140` → after: `L128-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L128-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L128-L131) · [Before (L136-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L136-L140)

```diff
-         view: QZ,
-         entry: GZ,
-         now: pZ,
-         goTo: yZ,
-         saver: IZ
+         title: bh,
+         owner: Bh,
+         goBack: xh,
+         children: oh
```

#### 14. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L143-L166` → after: `L134-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L134-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L134-L157) · [Before (L143-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L143-L166)

```diff
-         t: qZ,
-         selectedLanguage: oZ
-       } = (0, sZ.J)(), nZ = (0, aZ.useMemo)((() => (0, vZ.j)(QZ)), [QZ]), [JZ, cZ] = (0, aZ.useState)(!1), [AZ, WZ] = (0, aZ.useState)(!1), [SZ, LZ] = (0, aZ.useState)(null), eZ = (0, vZ.Q)(QZ.key, null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.savedKey) && void 0 !==  … [truncated]
-         dateStyle: "medium",
-         timeStyle: "short"
-       }), (0, vZ.c)(QZ.lengthMs)].join(" \xb7 "), iZ = nZ.advanced.length > 0, HZ = (0, vZ.G)(QZ), PZ = (0, vZ.z)(QZ) ? NZ.k : NZ.g, UZ = ZZ => {
-         XZ ? WZ(!0) : yZ((0, vZ.K)(MZ, QZ.game, null === ZZ ? {
-           from: "start",
-           followEntityId: (0, vZ.B)(QZ)
-         } : {
-           from: "playOfTheGame",
-           followEntityId: ZZ
-         }))
-       };
-       return (0, zZ.jsxs)(zZ.Fragment, {
-         children: [(0, zZ.jsxs)("div", {
- ... (8 more removed lines; see GitHub link above)
+         t: Wh
+       } = (0, vh.D)();
+       return (0, Rh.c)(xh), (0, nh.jsxs)("div", {
+         className: Vh()("MatchListPage", (0, kh.o)()),
+         children: [(0, nh.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, nh.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${Oh})`
+             }
+           })
+         }), (0, nh.jsx)("div", {
+           className: "MatchListPageHeader",
+           children: (0, nh.jsx)(Zh.b, {
+             onClick: xh,
+ ... (8 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L178-L243` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L160) · [Before (L178-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L178-L243)

```diff
-           }), (0, zZ.jsxs)("div", {
-             className: "MatchReportActions",
-             children: [(0, zZ.jsxs)(NZ.g, {
-               className: rZ()("MatchReportAction", {
-                 Expired: XZ
-               }),
-               onClick: () => {
-                 UZ(null)
-               },
-               title: XZ ? qZ(dZ) : void 0,
-               analyticsClick: {
-                 id: "match_history.watch",
-                 value: XZ ? "expired" : QZ.game
-               },
-               children: [(0, zZ.jsx)(gZ.d, {
-                 name: "play"
- ... (50 more removed lines; see GitHub link above)
+           }), oh]
```

#### 16. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L250-L254` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L167) · [Before (L250-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L250-L254)

```diff
-         saver: fZ,
-         matchKey: QZ,
-         game: GZ,
-         saved: pZ,
-         onNote: yZ
+         children: bh
```

#### 17. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L256-L644` → after: `L169-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L169-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L169-L171) · [Before (L256-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L256-L644)

```diff
-       const rZ = function(ZZ, fZ, QZ) {
-         const {
-           t: GZ
-         } = (0, sZ.J)(), [pZ, yZ] = (0, aZ.useState)(QZ ? "saved" : "idle");
-         (0, aZ.useEffect)((() => {
-           yZ(QZ ? "saved" : "idle")
-         }), [QZ]);
-         const rZ = (0, oZ.h)(pZ);
-         return {
-           view: rZ,
-           note: null === rZ.note ? null : GZ(rZ.note.key),
-           save: () => {
-             yZ("saving"), ZZ.save(fZ).then((ZZ => {
-               "ok" in ZZ ? (yZ("saved"), (0, uZ.b)(fZ, ZZ.clip.key)) : "notPlayed" === ZZ.error ? yZ("failed") : yZ(ZZ.error)
-             }))
-           }
- ... (373 more removed lines; see GitHub link above)
+       return (0, nh.jsx)("div", {
+         className: "MatchListPageMessage",
+         children: bh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 1. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/189.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/189.js#L4)

```diff
-   10707: (ZZ, fZ, QZ) => {
+   10642: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L6-L179` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/189.js#L6) · [Before (L6-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/189.js#L6-L179)

```diff
-       A: () => nZ,
-       B: () => SZ,
-       F: () => MZ,
-       G: () => eZ,
-       K: () => XZ,
-       M: () => oZ,
-       N: () => cZ,
-       Q: () => bZ,
-       T: () => dZ,
-       U: () => AZ,
-       c: () => hZ,
-       f: () => vZ,
-       j: () => WZ,
-       m: () => uZ,
-       q: () => JZ,
-       r: () => zZ,
- ... (158 more removed lines; see GitHub link above)
+       e: () => ph,
```

#### 3. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L182-L244` → after: `L9-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L9-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/189.js#L9-L90) · [Before (L182-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/189.js#L182-L244)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(10740),
-       GZ = QZ(10713),
-       pZ = QZ(1957),
-       yZ = QZ(10707),
-       rZ = QZ(10719);
-     const NZ = {
-       save: GZ.g,
-       remove: GZ.d
-     };
- 
-     function gZ(ZZ) {
-       const fZ = new Error(`Social answered with no ${ZZ}`);
-       return console.error(fZ), fZ
-     }
- 
- ... (47 more removed lines; see GitHub link above)
+     Bh(10645);
+     var xh = Bh(52),
+       Vh = Bh(1467),
+       kh = Bh(1804),
+       Oh = Bh(1569),
+       vh = Bh(1326),
+       Zh = Bh.n(vh),
+       Rh = Bh(1924),
+       nh = Bh(1835),
+       oh = Bh(1937),
+       Wh = Bh(10651),
+       Th = Bh(10680),
+       Hh = Bh(10738),
+       th = Bh(10744),
+       fh = Bh(1815),
+       Xh = Bh(1364);
+ ... (66 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L248-L249` → after: `L93-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L93-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/189.js#L93-L99) · [Before (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/189.js#L248-L249)

```diff
-         return IZ().then((fZ => {
-           ZZ || yZ([...CZ, ...fZ.labSavedClips(Date.now())])
+         return Wh({
+           status: "loading"
+         }), bh.getReport(Bh).then((bh => {
+           hh || Wh({
+             status: "loaded",
+             view: bh
+           })
```

#### 5. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L251` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L101-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/189.js#L101-L103) · [Before (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/189.js#L251)

```diff
-           console.warn("Failed to load sample saved matches", ZZ)
+           hh || Wh({
+             status: (0, Hh.o)(bh) ? "gone" : "failed"
+           })
```

#### 6. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L255-L256` → after: `L107-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L107-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/189.js#L107-L249) · [Before (L255-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/189.js#L255-L256)

```diff
-       }), [QZ, rZ]), QZ ? {
-         clips: pZ,
+       }), [bh, Bh, Th]), (0, Xh.jsxs)("div", {
+         className: "MatchReportScreen",
+         children: ["loading" === nh.status && (0, Xh.jsx)("div", {
+           className: "MatchReportCentred",
+           children: (0, Xh.jsx)(oh.c, {})
+         }), "gone" === nh.status && (0, Xh.jsx)("div", {
+           className: "MatchReportCentred SmallTextLight",
+           children: Zh("matchHistory:matchGone")
+         }), "failed" === nh.status && (0, Xh.jsxs)("div", {
+           className: "MatchReportCentred SmallTextLight",
+           children: [Zh("matchHistory:reportFailed"), (0, Xh.jsx)(Rh.f, {
+             onClick: () => {
+               th(Th + 1)
+             },
+             children: Zh("matchHistory:tryAgain")
+           })]
+ ... (127 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L258-L262` → after: `L251-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L251-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/189.js#L251-L336) · [Before (L258-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/189.js#L258-L262)

```diff
-         sample: QZ
-       } : {
-         clips: fZ,
-         saver: ZZ ? NZ : null,
-         sample: QZ
+         matchKey: Bh,
+         game: kh,
+         saved: Oh,
+         onNote: vh
+       } = hh;
+       const Zh = function(hh, bh, Bh) {
+         const {
+           t: kh
+         } = (0, Vh.D)(), [Oh, vh] = (0, xh.useState)(Bh ? "saved" : "idle");
+         (0, xh.useEffect)((() => {
+           vh(Bh ? "saved" : "idle")
+         }), [Bh]);
+         const Zh = (0, mh.g)(Oh);
+         return {
+           view: Zh,
+           note: null === Zh.note ? null : kh(Zh.note.key),
+ ... (70 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L266-L429` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/189.js#L360) · [Before (L266-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/189.js#L266-L429)

```diff
-   10719: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => sZ,
-       h: () => GZ
-     });
-     var aZ = QZ(1203);
- 
-     function sZ(ZZ) {
-       return null !== ZZ && ZZ !== aZ.e.ANONYMOUS
-     }
- 
-     function GZ(ZZ) {
-       switch (ZZ) {
-         case "saved":
-           return {
-             saved: !0, disabled: !0, loading: !1, note: null
- ... (148 more removed lines; see GitHub link above)
+   10755: (hh, bh, Bh) => {
```

#### 9. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L434-L437` → after: `L365-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L365-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/189.js#L365-L647) · [Before (L434-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/189.js#L434-L437)

```diff
-     const aZ = 3,
-       sZ = 20
-   },
-   10609: () => {}
+     Bh(10645);
+     var xh = Bh(52),
+       Vh = Bh(10764),
+       kh = Bh(1467),
+       Oh = Bh(1950),
+       vh = Bh(1924),
+       Zh = Bh(1326),
+       Rh = Bh.n(Zh),
+       nh = Bh(1835),
+       oh = Bh(10738),
+       Wh = Bh(10744),
+       Th = Bh(1364);
+ 
+     function Hh(hh) {
+       var bh, Bh, xh;
+       let {
+ ... (267 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 1. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L4-L14` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/190.js#L4) · [Before (L4-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/190.js#L4-L14)

```diff
-   10684: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => sZ
-     });
-     var aZ = QZ(10690);
- 
-     function sZ() {
-       return (0, aZ.h)("Leave current game and play recording?")
-     }
-   },
-   10677: (ZZ, fZ, QZ) => {
+   10738: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L17` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/190.js#L7-L8) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/190.js#L17)

```diff
-       E: () => qZ,
+       B: () => dh,
+       D: () => Jh,
```

#### 3. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L19` → after: `L10-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L10-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/190.js#L10-L267) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/190.js#L19)

```diff
-       G: () => yZ,
+       H: () => Ch,
+       K: () => ih,
+       L: () => Sh,
+       O: () => Yh,
+       c: () => Kh,
+       f: () => Hh,
+       j: () => Qh,
+       l: () => th,
+       m: () => lh,
+       o: () => Xh,
+       p: () => fh,
+       t: () => ph,
+       u: () => wh,
+       w: () => Lh
+     });
+     var xh = Bh(133),
+ ... (242 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L21-L111` → after: `L269-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L269-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/190.js#L269-L314) · [Before (L21-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/190.js#L21-L111)

```diff
-       f: () => aZ,
-       h: () => GZ,
-       j: () => pZ,
-       k: () => NZ,
-       l: () => gZ,
-       o: () => CZ,
-       s: () => vZ,
-       w: () => uZ,
-       z: () => KZ
-     });
-     const aZ = [1, 2, 4, 8, 16, 32, 64],
-       sZ = 5;
- 
-     function GZ(ZZ, fZ) {
-       return Math.max(0, Math.min(ZZ, fZ))
-     }
- ... (75 more removed lines; see GitHub link above)
+       g: () => kh
+     });
+     var xh = Bh(1167);
+ 
+     function Vh(hh) {
+       return null !== hh && hh !== xh.c.ANONYMOUS
+     }
+ 
+     function kh(hh) {
+       switch (hh) {
+         case "saved":
+           return {
+             saved: !0, disabled: !0, loading: !1, note: null
+           };
+         case "saving":
+           return {
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L115` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/190.js#L318) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/190.js#L115)

```diff
-   10663: (ZZ, fZ, QZ) => {
+   10744: (hh, bh, Bh) => {
```

#### 6. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L119-L149` → after: `L322-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L322-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/190.js#L322-L335) · [Before (L119-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/190.js#L119-L149)

```diff
-       h: () => uZ,
-       k: () => zZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(2637),
-       GZ = QZ(10671),
-       pZ = QZ(10673),
-       yZ = QZ(167);
-     const rZ = "Someone";
-     class NZ {
-       constructor(ZZ, fZ) {
-         this.found = ZZ, this.scope = fZ, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = ZZ.me, this.myTeam = null === ZZ.me ? void 0 : ZZ.teams.get(ZZ.me), this.subject = ZZ.ownRecording || "me" === fZ ? ZZ.me : null
-       }
-       shows(ZZ) {
-         const {
-           me: fZ,
- ... (15 more removed lines; see GitHub link above)
+       g: () => Zh,
+       j: () => vh,
+       n: () => Wh
+     });
+     var xh = Bh(1965),
+       Vh = Bh(1391),
+       kh = Bh(52),
+       Oh = Bh(1587);
+     async function vh(hh) {
+       try {
+         return await xh.c.saveMatchHighlight(await Vh.userContextManager.getCurrentUserContext(), hh)
+       } catch (bh) {
+         return console.warn("Couldn't save the match", bh), {
+           error: "failed"
```

#### 7. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L152-L222` → after: `L338-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L338-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/190.js#L338-L345) · [Before (L152-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/190.js#L152-L222)

```diff
-       marker(ZZ) {
-         const {
-           subject: fZ
-         } = this, QZ = null === fZ ? void 0 : this.myTeam;
-         switch (ZZ.kind) {
-           case "kill": {
-             const QZ = ZZ.streak > 0 ? ` \xb7 ${ZZ.streak} kill streak` : "",
-               aZ = `${ZZ.finalKill?"Final kill: ":""}${this.name(ZZ.killer)} eliminated ${this.name(ZZ.victim,"you")}${QZ}`;
-             if (ZZ.victim === fZ) return {
-               oC: ZZ.oC,
-               icon: "skull",
-               tone: "bad",
-               label: aZ
-             };
-             const sZ = ZZ.finalKill ? "star" : ZZ.streak > 0 ? "fire" : "swords";
-             return {
- ... (55 more removed lines; see GitHub link above)
+     }
+     async function Zh(hh) {
+       try {
+         return await xh.c.removeMatchHighlight(await Vh.userContextManager.getCurrentUserContext(), hh), !0
+       } catch (bh) {
+         return console.warn("Couldn't remove the saved match", bh), !1
+       }
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L224-L287` → after: `L347-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L347-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/190.js#L347-L356) · [Before (L224-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/190.js#L224-L287)

```diff
-       constructor(ZZ, fZ, QZ) {
-         this.scan = ZZ, this.replayId = fZ, this.playbackMark = QZ, this.listeners = new gZ.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
-       }
-       async open(ZZ, fZ) {
-         var QZ, aZ;
-         let sZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         const GZ = ++this.opens;
-         this.opening.add(GZ), this.crop = null;
-         const pZ = this.startScan(ZZ, GZ, sZ);
-         try {
-           await fZ()
-         } catch (gZ) {
-           var yZ;
-           throw this.opening.delete(GZ), null === (yZ = this.scanning.get(GZ)) || void 0 === yZ || yZ.abort(), this.showSettled(), gZ
-         }
-         this.opening.delete(GZ);
- ... (48 more removed lines; see GitHub link above)
+       constructor(hh) {
+         this.value = hh, this.listeners = new Oh.b
+       }
+       get() {
+         return this.value
+       }
+       set(hh) {
+         this.value = hh, this.listeners.forEach((hh => {
+           hh()
+         }))
```

#### 9. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L292-L553` → after: `L361-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L361-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/190.js#L361-L365) · [Before (L292-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/190.js#L292-L553)

```diff
-       startScan(ZZ, fZ, QZ) {
-         const aZ = {
-             found: null,
-             scope: null,
-             followed: QZ
-           },
-           sZ = new AbortController;
-         return this.scanning.set(fZ, sZ), this.scan(ZZ, sZ.signal).then((ZZ => {
-           var fZ;
-           aZ.found = ZZ, (null === (fZ = this.shown) || void 0 === fZ ? void 0 : fZ.scan) === aZ && this.show(this.shown.replayId, aZ, this.shown.crops, this.shown.openedMark)
-         }), (ZZ => {
-           console.error(ZZ)
-         })).finally((() => {
-           this.scanning.delete(fZ)
-         })), aZ
-       }
- ... (246 more removed lines; see GitHub link above)
+     }({
+       saved: new Map,
+       removed: new Set,
+       version: 0
+     });
```

#### 10. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L557-L560` → after: `L369-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L369-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/190.js#L369-L390) · [Before (L557-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/190.js#L557-L560)

```diff
-         from: QZ,
-         followEntityId: sZ
-       } = fZ, GZ = null !== sZ && aZ.d.test(sZ) ? `~${sZ}` : "";
-       return "start" === QZ ? "" === GZ ? ZZ : `${ZZ}${gZ}${GZ}` : `${ZZ}${NZ}${GZ}`
+         saved: Bh,
+         removed: xh,
+         version: Vh
+       } = Rh.get(), kh = new Set(xh);
+       kh.delete(bh), Rh.set({
+         saved: new Map(Bh).set(hh, bh),
+         removed: kh,
+         version: Vh + 1
+       })
+     }
+ 
+     function oh(hh) {
+       const {
+         saved: bh,
+         removed: Bh,
+         version: xh
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L564-L616` → after: `L394-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L394-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/190.js#L394-L402) · [Before (L564-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/190.js#L564-L616)

```diff
-       const ZZ = pZ.currentUrl.getSearchParam(pZ.MATCH_REPLAY_PARAM);
-       return null === ZZ ? null : (pZ.currentUrl.removeSearchParam(pZ.MATCH_REPLAY_PARAM), function(ZZ) {
-         const fZ = ZZ.includes(gZ),
-           QZ = fZ ? gZ : NZ,
-           sZ = ZZ.indexOf(QZ),
-           GZ = sZ < 0 ? ZZ : ZZ.slice(0, sZ);
-         if (!(0, aZ.k)(GZ)) return null;
-         if (sZ < 0) return {
-           key: GZ,
-           start: {
-             from: "start",
-             followEntityId: null
-           }
-         };
-         const pZ = ZZ.slice(sZ + QZ.length);
-         return "" === pZ || pZ.startsWith("~") ? {
- ... (37 more removed lines; see GitHub link above)
+       return function(hh) {
+         const [bh, Bh] = (0, kh.useState)((() => hh.get()));
+         return (0, kh.useEffect)((() => {
+           const bh = () => {
+             Bh((() => hh.get()))
+           };
+           return bh(), hh.subscribe(bh)
+         }), [hh]), bh
+       }(Rh)
```

#### 12. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L619` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/190.js#L405) · [Before (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/190.js#L619)

```diff
-   10673: (ZZ, fZ, QZ) => {
+   10764: (hh, bh, Bh) => {
```

#### 13. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L624-L653` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L410-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/190.js#L410-L411) · [Before (L624-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/190.js#L624-L653)

```diff
-     var aZ = QZ(10654);
-     const sZ = (new TextEncoder).encode("BLXFOLLO"),
-       GZ = "w",
-       pZ = "m";
- 
-     function yZ(ZZ, fZ) {
-       if (null === fZ || !aZ.d.test(fZ.pG)) return ZZ;
-       const QZ = (new TextEncoder).encode(`${fZ.whole?GZ:pZ}${fZ.pG}`),
-         yZ = new Uint8Array(ZZ.length + QZ.length + 1 + sZ.length);
-       return yZ.set(ZZ), yZ.set(QZ, ZZ.length), yZ[ZZ.length + QZ.length] = QZ.length, yZ.set(sZ, ZZ.length + QZ.length + 1), yZ
-     }
- 
-     function rZ(ZZ, fZ) {
-       var QZ;
-       const yZ = null !== (QZ = fZ.followEntityId) && void 0 !== QZ ? QZ : null;
-       return null !== yZ ? {
- ... (14 more removed lines; see GitHub link above)
+     const xh = 3,
+       Vh = 20
```

#### 14. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L655-L744` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/190.js#L413) · [Before (L655-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/190.js#L655-L744)

```diff
-   10698: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => yZ,
-       c: () => GZ,
-       g: () => sZ
-     });
-     let aZ = "/";
- 
-     function sZ(ZZ) {
-       aZ = ZZ
-     }
- 
-     function GZ() {
-       return aZ
-     }
-     let pZ = !1;
- ... (74 more removed lines; see GitHub link above)
+   10645: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/191.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/191.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f)

#### 1. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L2)

```diff
- export const ids = [191, 192];
+ export const ids = [191];
```

#### 2. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L4)

```diff
-   10764: (ZZ, fZ, QZ) => {
+   10719: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L6)

```diff
-       d: () => sZ
+       c: () => Vh
```

#### 4. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L8)

```diff
-     var aZ = QZ(1395);
+     var xh = Bh(10722);
```

#### 5. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L10-L24` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L10-L11) · [Before (L10-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L10-L24)

```diff
-     function sZ(ZZ) {
-       let {
-         href: fZ,
-         children: QZ
-       } = ZZ;
-       return (0, aZ.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: fZ,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [QZ, " ", (0, aZ.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
+     function Vh() {
+       return (0, xh.d)("Leave current game and play recording?")
```

#### 6. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L27` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L14) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L27)

```diff
-   10757: (ZZ, fZ, QZ) => {
+   10715: (hh, bh, Bh) => {
```

#### 7. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L29-L32` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L16-L19) · [Before (L29-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L29-L32)

```diff
-       WorldCodeAiChatGptNotice: () => KZ,
-       WorldCodeAiDeepSeekNotice: () => CZ,
-       WorldCodeAiMistralNotice: () => IZ,
-       b: () => pZ,
+       C: () => oh,
+       F: () => vh,
+       d: () => Vh,
+       e: () => xh,
```

#### 8. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L35-L36` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L22-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L22-L29) · [Before (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L35-L36)

```diff
-       j: () => rZ,
-       n: () => yZ
+       i: () => Rh,
+       l: () => nh,
+       m: () => Wh,
+       q: () => Hh,
+       u: () => th,
+       w: () => Th,
+       x: () => Zh,
+       y: () => fh
```

#### 9. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L38-L45` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L31-L32) · [Before (L38-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L38-L45)

```diff
-     var aZ = QZ(1509),
-       sZ = QZ(10764),
-       GZ = QZ(1395);
-     const pZ = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       yZ = "https://openai.com/policies/terms-of-use/",
-       rZ = "https://openai.com/policies/privacy-policy/",
-       NZ = "https://openai.com/enterprise-privacy/",
-       gZ = "https://legal.mistral.ai/terms/privacy-policy";
+     const xh = [1, 2, 4, 8, 16, 32, 64],
+       Vh = 5;
```

#### 10. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L47-L59` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L34-L35) · [Before (L47-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L47-L59)

```diff
-     function IZ() {
-       const {
-         t: ZZ
-       } = (0, aZ.J)();
-       return (0, GZ.jsxs)(GZ.Fragment, {
-         children: [ZZ("aiHelperSafetyCheck:notice"), " ", (0, GZ.jsx)(sZ.d, {
-           href: NZ,
-           children: ZZ("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, GZ.jsx)(sZ.d, {
-           href: gZ,
-           children: ZZ("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
+     function kh(hh, bh) {
+       return Math.max(0, Math.min(hh, bh))
```

#### 11. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L62-L71` → after: `L38-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L38-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L38-L47) · [Before (L62-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L62-L71)

```diff
-     function CZ() {
-       const {
-         t: ZZ
-       } = (0, aZ.J)();
-       return (0, GZ.jsxs)(GZ.Fragment, {
-         children: [ZZ("superBotXd:deepSeekNotice"), " ", (0, GZ.jsx)(sZ.d, {
-           href: pZ,
-           children: ZZ("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+     function Oh(hh) {
+       const bh = hh.maxTick + 1,
+         Bh = Math.max(1, Math.ceil(bh / hh.zoomLevel)),
+         xh = Math.floor(Bh / 2);
+       let Vh = hh.centerTick - xh;
+       Vh = Math.max(0, Math.min(Vh, hh.maxTick - Bh + 1));
+       return {
+         viewStart: Vh,
+         viewEnd: Math.min(hh.maxTick, Vh + Bh - 1)
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L74-L86` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L50-L51) · [Before (L74-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L74-L86)

```diff
-     function KZ() {
-       const {
-         t: ZZ
-       } = (0, aZ.J)();
-       return (0, GZ.jsxs)(GZ.Fragment, {
-         children: [ZZ("aiHelperChatGpt:notice"), " ", (0, GZ.jsx)(sZ.d, {
-           href: yZ,
-           children: ZZ("aiHelperChatGpt:terms")
-         }), " ", (0, GZ.jsx)(sZ.d, {
-           href: rZ,
-           children: ZZ("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+     function vh(hh, bh, Bh) {
+       return Bh <= bh ? 0 : (hh - bh) / (Bh - bh) * 100
```

#### 13. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L107-L223` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L54-L56) · [Before (L107-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L107-L223)

```diff
-     function qZ(ZZ) {
-       let {
-         allowsPersonalizedAds: fZ
-       } = ZZ;
-       return (0, uZ.jsxs)(uZ.Fragment, {
-         children: [(0, uZ.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, uZ.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, uZ.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, uZ.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, uZ.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, uZ.jsxs)("table", {
- ... (101 more removed lines; see GitHub link above)
+     function Zh(hh, bh, Bh) {
+       const xh = Bh - bh;
+       return Math.round(bh + hh / 100 * xh)
```

#### 14. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L226-L585` → after: `L59-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L59-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L59-L63) · [Before (L226-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L226-L585)

```diff
-     function zZ(ZZ) {
-       let {
-         allowsPersonalizedAds: fZ
-       } = ZZ;
-       return (0, uZ.jsxs)(uZ.Fragment, {
-         children: [(0, uZ.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, uZ.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, uZ.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, uZ.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, uZ.jsxs)("table", {
-           children: [(0, uZ.jsxs)("tr", {
-             children: [(0, uZ.jsx)("td", {
- ... (344 more removed lines; see GitHub link above)
+     function Rh(hh, bh) {
+       const Bh = Math.floor(hh / bh / 60),
+         xh = Math.floor(hh / bh % 60),
+         Vh = hh % bh;
+       return `${Bh.toString().padStart(2,"0")}:${xh.toString().padStart(2,"0")}:${Vh.toString().padStart(2,"0")}`
```

#### 15. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L590-L1091` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L67) · [Before (L590-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L590-L1091)

```diff
-       let {
-         allowsPersonalizedAds: fZ
-       } = ZZ;
-       const QZ = fZ ? ", personalized with your consent" : "";
-       return (0, uZ.jsxs)(uZ.Fragment, {
-         children: [(0, uZ.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, uZ.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, uZ.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, uZ.jsxs)("table", {
-           children: [(0, uZ.jsxs)("tr", {
-             children: [(0, uZ.jsx)("td", {
-               children: (0, uZ.jsx)("p", {
-                 children: "Service Provider"
- ... (486 more removed lines; see GitHub link above)
+       return Number.isInteger(hh) || xh.includes(hh) ? `${Math.round(hh)}\xd7` : `${hh.toFixed(1)}\xd7`
```

#### 16. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1532` → after: `L71-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L71-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L71-L80) · [Before (L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L1532)

```diff
-       return ZZ.replace(/^the /, "").localeCompare(fZ.replace(/^the /, ""))
+       const Bh = xh.indexOf(hh);
+       if (-1 !== Bh) return "in" === bh ? xh[Math.min(Bh + 1, xh.length - 1)] : xh[Math.max(Bh - 1, 0)];
+       if ("in" === bh) {
+         for (const bh of xh)
+           if (bh >= hh) return bh;
+         return hh
+       }
+       for (let Vh = xh.length - 1; Vh >= 0; Vh--)
+         if (xh[Vh] <= hh) return xh[Vh];
+       return xh[0]
```

#### 17. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1534-L1535` → after: `L82-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L82-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L82-L120) · [Before (L1534-L1535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L1534-L1535)

```diff
-     const bZ = new Intl.ListFormat("en-GB", {
-       type: "conjunction"
+ 
+     function Wh(hh, bh) {
+       const Bh = bh.getBoundingClientRect();
+       if (Bh.width <= 0) return 0;
+       const xh = (hh - Bh.left) / Bh.width * 100;
+       return Math.max(0, Math.min(100, xh))
+     }
+ 
+     function Th(hh, bh) {
+       return bh <= 0 ? 0 : hh / bh * 100
+     }
+ 
+     function Hh(hh, bh, Bh) {
+       const xh = [];
+       let Vh = Math.ceil(hh / Bh) * Bh;
+       for (; Vh <= bh;) xh.push(Vh), Vh += Bh;
+ ... (23 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1539-L1558` → after: `L367-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L367-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L367-L392) · [Before (L1539-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L1539-L1558)

```diff
-       const {
-         countries: ZZ,
-         subdivisions: fZ
-       } = function(ZZ) {
-         const fZ = [],
-           QZ = [];
-         for (const [aZ, sZ] of Object.entries(nZ))
-           if ("bySubdivision" === sZ.status) {
-             const fZ = Object.entries(JZ).filter((fZ => {
-               let [QZ, sZ] = fZ;
-               return QZ.startsWith(`${aZ}-`) && ZZ(sZ)
-             })).map((ZZ => {
-               let [, fZ] = ZZ;
-               return fZ.name
-             }));
-             fZ.length > 0 && QZ.push({
- ... (4 more removed lines; see GitHub link above)
+       return Th
+     }
+     async function th(hh, bh) {
+       const Bh = Th;
+       Th = void 0 !== bh.matchKey;
+       try {
+         await Wh.open(hh, (() => (0, kh.d)().open(hh, bh)), (0, Oh.c)(hh, bh))
+       } catch (xh) {
+         throw Th = Bh, xh
+       }
+     }
+ 
+     function fh(hh, bh, Bh) {
+       Wh.noteCrop(hh, bh, Bh)
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1560-L1561` → after: `L394-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L394-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L394-L409) · [Before (L1560-L1561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L1560-L1561)

```diff
-             status: sZ.status
-           }) && fZ.push(sZ.name);
+             me: bh.Lx
+           } : hh
+         }(Vh, Oh, bh, kh)), [Vh, Oh, bh, kh]),
+         nh = Wh.scopeFor(hh),
+         Th = null === vh || null === vh.me ? "all" : null !== nh && void 0 !== nh ? nh : vh.ownRecording ? "me" : "all",
+         Hh = (0, xh.useMemo)((() => null === vh ? [] : function(hh, bh) {
+           const Bh = new Rh(hh, null === hh.me ? "all" : bh);
+           return hh.moments.filter((hh => Bh.shows(hh))).map((hh => Bh.marker(hh)))
+         }(vh, Th)), [vh, Th]),
+         th = (0, xh.useCallback)((bh => {
+           null !== hh && Wh.chooseScope(hh, bh)
+         }), [hh]);
+       return (0, xh.useMemo)((() => {
+         if (null === vh || 0 === vh.moments.length) return null;
+         const hh = null === vh.me ? null : vh.ownRecording ? "Me" : vh.names.get(vh.me) || Zh,
+           bh = vh.ownRecording ? null : kh;
```

#### 20. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1563-L1564` → after: `L411-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L411-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L411-L415) · [Before (L1563-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L1563-L1564)

```diff
-           countries: fZ.sort(cZ),
-           subdivisions: QZ.sort(((ZZ, fZ) => cZ(ZZ.country, fZ.country)))
+           markers: Hh,
+           followed: hh,
+           scope: Th,
+           onScopeChange: th,
+           gameMark: bh
```

#### 21. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1566-L1568` → after: `L417-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L417-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L417-L447) · [Before (L1566-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L1566-L1568)

```diff
-       }((ZZ => {
-         let {
-           status: fZ
+       }), [vh, Hh, th, kh, Th])
+     }
+   },
+   10680: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => wh,
+       e: () => Hh,
+       h: () => th,
+       j: () => fh
+     });
+     var xh = Bh(2639),
+       Vh = Bh(2678),
+       kh = Bh(10686),
+       Oh = Bh(10688),
+       vh = Bh(7089),
+       Zh = Bh(10698),
+ ... (15 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1570-L1583` → after: `L449-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L449-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L449-L456) · [Before (L1570-L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L1570-L1583)

```diff
-         return "off" === fZ
-       }));
-       return (0, uZ.jsxs)("ul", {
-         children: [(0, uZ.jsxs)("li", {
-           children: ["Countries and territories: ", bZ.format(ZZ), "."]
-         }), fZ.map((ZZ => {
-           let {
-             country: fZ,
-             names: QZ
-           } = ZZ;
-           return (0, uZ.jsxs)("li", {
-             children: ["In ", fZ, ": ", bZ.format(QZ), "."]
-           }, fZ)
-         }))]
+       await mh(null === xh ? Bh : {
+         bytes: Bh.bytes,
+         source: {
+           ...Bh.source,
+           followEntityId: xh
+         }
+       }, {
+         fromStart: "start" === bh.from
```

#### 23. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1588-L1621` → after: `L503-L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L503-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L503-L560) · [Before (L1588-L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L1588-L1621)

```diff
-       return (0, uZ.jsxs)(uZ.Fragment, {
-         children: [(0, uZ.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, uZ.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, uZ.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, uZ.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, uZ.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
-         }), (0, uZ.jsx)("p", {
-           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
-         }), (0, uZ.jsx)("p", {
-           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
- ... (18 more removed lines; see GitHub link above)
+       const {
+         websocketUrl: hh,
+         replay: bh
+       } = xh.gameBridge.latest("connectedGame");
+       return null !== hh && !bh
+     }
+     async function mh(hh, bh) {
+       let {
+         fromStart: Bh
+       } = bh;
+       await lh({
+         bytes: hh.bytes,
+         source: Bh ? {
+           ...hh.source,
+           fromStart: Bh
+         } : hh.source
+ ... (42 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1625-L1633` → after: `L564-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L564-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L564-L586) · [Before (L1625-L1633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L1625-L1633)

```diff
-       return (0, uZ.jsxs)(uZ.Fragment, {
-         children: [(0, uZ.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, uZ.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, uZ.jsx)("p", {
-           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
-         })]
-       })
+       const hh = Oh.currentUrl.getSearchParam(Oh.MATCH_REPLAY_PARAM);
+       return null === hh ? null : (Oh.currentUrl.removeSearchParam(Oh.MATCH_REPLAY_PARAM), function(hh) {
+         const bh = hh.includes(nh),
+           Bh = bh ? nh : Rh,
+           Vh = hh.indexOf(Bh),
+           kh = Vh < 0 ? hh : hh.slice(0, Vh);
+         if (!(0, xh.k)(kh)) return null;
+         if (Vh < 0) return {
+           key: kh,
+           start: {
+             from: "start",
+             followEntityId: null
+           }
+         };
+         const Oh = hh.slice(Vh + Bh.length);
+         return "" === Oh || Oh.startsWith("~") ? {
+ ... (7 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1639-L1718` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L590) · [Before (L1639-L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L1639-L1718)

```diff
-       return (0, uZ.jsxs)(uZ.Fragment, {
-         children: [(0, uZ.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, uZ.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, uZ.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, uZ.jsxs)("ul", {
-           children: [(0, uZ.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, uZ.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, uZ.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, uZ.jsx)("li", {
-             children: "Limit Data Collection: Request that we limit the collection or use of your data."
- ... (64 more removed lines; see GitHub link above)
+       return Oh.currentUrl.getSearchParam(Oh.MATCH_REPLAY_PARAM)
```

#### 26. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1722-L1761` → after: `L594-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L594-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L594-L652) · [Before (L1722-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L1722-L1761)

```diff
-       let {
-         section: fZ
-       } = ZZ;
-       return (0, uZ.jsxs)(uZ.Fragment, {
-         children: [(0, uZ.jsxs)("h3", {
-           children: [fZ, " The AI Helper in the Code Editor"]
-         }), (0, uZ.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, uZ.jsxs)("ul", {
-           children: [(0, uZ.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: hZ.g,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, uZ.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
- ... (24 more removed lines; see GitHub link above)
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Th();
+       if (null === bh) return hh;
+       const Bh = new URL(hh, window.location.origin);
+       return Bh.searchParams.set(Oh.MATCH_REPLAY_PARAM, bh), Bh.pathname + Bh.search + Bh.hash
+     }
+     async function th(hh) {
+       (0, Zh.j)(Zh.d.matchDownloading);
+       try {
+         return {
+           bytes: await kh.c.getMatchReplay(await vh.userContextManager.getCurrentUserContext(), hh),
+           source: {
+             fileName: hh.slice(hh.lastIndexOf("/") + 1),
+             matchKey: hh
+           }
+         }
+       } catch (bh) {
+ ... (43 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1765-L1853` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L664) · [Before (L1765-L1853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L1765-L1853)

```diff
-       let {
-         section: fZ
-       } = ZZ;
-       return (0, uZ.jsxs)(uZ.Fragment, {
-         children: [(0, uZ.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, uZ.jsxs)("table", {
-           children: [(0, uZ.jsxs)("tr", {
-             children: [(0, uZ.jsx)("td", {
-               children: (0, uZ.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, uZ.jsx)("td", {
-               children: (0, uZ.jsx)("p", {
-                 children: "What They Collect"
-               })
- ... (73 more removed lines; see GitHub link above)
+       xh = hh
```

#### 28. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1857-L2025` → after: `L668-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L668-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L668-L710) · [Before (L1857-L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L1857-L2025)

```diff
-       const {
-         t: ZZ
-       } = (0, GZ.J)(), fZ = !(0, yZ.shouldUseUkPrivacyPolicy)(), QZ = KZ.e ? "2.7" : "2.5";
-       return (0, uZ.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, uZ.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: ZZ("homePage:privacyPolicy")
-         }), (0, uZ.jsx)("p", {
-           children: (0, uZ.jsxs)("em", {
-             children: ["Last updated: ", CZ.i.toLocaleDateString()]
-           })
-         }), (0, uZ.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, uZ.jsx)("h2", {
-           children: "1. Who We Are"
- ... (153 more removed lines; see GitHub link above)
+       return xh
+     }
+     let Oh = !1;
+     async function vh(hh, bh) {
+       if (!Oh) {
+         Oh = !0;
+         try {
+           const [{
+             reloadBloxd: xh
+           }, {
+             NotificationProvider: Vh
+           }] = await Promise.all([Promise.resolve().then((() => Bh(2374))), Promise.resolve().then((() => Bh(1804)))]);
+           if (!hh || !0 === await Vh.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+ ... (27 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2028-L2045` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L724-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L724-L725) · [Before (L2028-L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L2028-L2045)

```diff
-     function tZ() {
-       const {
-         adMobPrivacyOptionsRequired: ZZ
-       } = (0, gZ.p)(["adMobPrivacyOptionsRequired"]);
-       if (!ZZ) return null;
-       return (0, uZ.jsx)(rZ.d, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await IZ.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (ZZ) {
-               console.error("Failed to open AdMob privacy options:", ZZ)
-             }
-           })()
-         },
- ... (2 more removed lines; see GitHub link above)
+     function Vh(hh) {
+       return "object" === typeof hh && null !== hh && hh.reason === xh.reason
```

#### 30. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2048-L2065` → after: `L732-L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L732-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/191.js#L732-L742) · [Before (L2048-L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/191.js#L2048-L2065)

```diff
-     function iZ() {
-       return (0, sZ.useEffect)((() => {
-         const ZZ = window.location.hash.slice(1);
-         var fZ;
-         "" !== ZZ && (null === (fZ = document.getElementById(ZZ)) || void 0 === fZ || fZ.scrollIntoView())
-       }), []), (0, uZ.jsxs)(uZ.Fragment, {
-         children: [(0, pZ.isDiscordClient)() && (0, uZ.jsx)(uZ.Fragment, {
-           children: (0, uZ.jsx)(rZ.d, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, NZ.o)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, uZ.jsx)(tZ, {}), (0, uZ.jsx)(vZ.e, {
-           className: "PrivacyPolicyLinks"
- ... (2 more removed lines; see GitHub link above)
+     function Rh(hh) {
+       return "string" === typeof hh && Zh.test(hh)
+     }
+     const nh = /^[0-9A-Za-z_-]{1,24}$/;
+     const oh = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
+     new RegExp(`(${Zh.source})|(${oh.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
+ 
+     function Wh(hh) {
+       return Rh(hh) || function(hh) {
+         return "string" === typeof hh && oh.test(hh)
+       }(hh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/192.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/192.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4)

#### 1. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/192.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/192.js#L2)

```diff
- export const ids = [192];
+ export const ids = [192, 193];
```

#### 2. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L4` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/192.js#L4-L27) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/192.js#L4)

```diff
-   10757: (ZZ, fZ, QZ) => {
+   10796: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Vh
+     });
+     var xh = Bh(1364);
+ 
+     function Vh(hh) {
+       let {
+         href: bh,
+         children: Bh
+       } = hh;
+       return (0, xh.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: bh,
+         target: "_blank",
+         rel: "noreferrer noopener",
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L9-L13` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L32-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/192.js#L32-L36) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/192.js#L9-L13)

```diff
-       b: () => pZ,
-       f: () => gZ,
-       g: () => NZ,
-       j: () => rZ,
-       n: () => yZ
+       d: () => Oh,
+       h: () => nh,
+       i: () => Rh,
+       m: () => Zh,
+       q: () => vh
```

#### 4. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L15-L17` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/192.js#L38-L40) · [Before (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/192.js#L15-L17)

```diff
-     var aZ = QZ(1509),
-       sZ = QZ(10764),
-       GZ = QZ(1395);
+     var xh = Bh(1467),
+       Vh = Bh(10796),
+       kh = Bh(1364);
```

#### 5. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L27` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/192.js#L50) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/192.js#L27)

```diff
-       } = (0, aZ.J)();
+       } = (0, xh.D)();
```

#### 6. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L29` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/192.js#L52) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/192.js#L29)

```diff
-         children: [ZZ("aiHelperSafetyCheck:notice"), " ", (0, GZ.jsx)(sZ.d, {
+         children: [hh("aiHelperSafetyCheck:notice"), " ", (0, kh.jsx)(Vh.e, {
```

#### 7. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L32` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/192.js#L55) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/192.js#L32)

```diff
-         }), " ", (0, GZ.jsx)(sZ.d, {
+         }), " ", (0, kh.jsx)(Vh.e, {
```

#### 8. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L42` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/192.js#L65) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/192.js#L42)

```diff
-       } = (0, aZ.J)();
+       } = (0, xh.D)();
```

#### 9. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L44` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/192.js#L67) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/192.js#L44)

```diff
-         children: [ZZ("superBotXd:deepSeekNotice"), " ", (0, GZ.jsx)(sZ.d, {
+         children: [hh("superBotXd:deepSeekNotice"), " ", (0, kh.jsx)(Vh.e, {
```

#### 10. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L54` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/192.js#L77) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/192.js#L54)

```diff
-       } = (0, aZ.J)();
+       } = (0, xh.D)();
```

#### 11. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L56` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/192.js#L79) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/192.js#L56)

```diff
-         children: [ZZ("aiHelperChatGpt:notice"), " ", (0, GZ.jsx)(sZ.d, {
+         children: [hh("aiHelperChatGpt:notice"), " ", (0, kh.jsx)(Vh.e, {
```

#### 12. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L59` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/192.js#L82) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/192.js#L59)

```diff
-         }), " ", (0, GZ.jsx)(sZ.d, {
+         }), " ", (0, kh.jsx)(Vh.e, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/193.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/193.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2)

#### 1. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [192, 193, 708];
+ export const ids = [193];
```

#### 2. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L4-L27` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/193.js#L4) · [Before (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/193.js#L4-L27)

```diff
-   10764: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => sZ
-     });
-     var aZ = QZ(1395);
- 
-     function sZ(ZZ) {
-       let {
-         href: fZ,
-         children: QZ
-       } = ZZ;
-       return (0, aZ.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: fZ,
-         target: "_blank",
-         rel: "noreferrer noopener",
- ... (8 more removed lines; see GitHub link above)
+   10790: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L32-L36` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/193.js#L9-L13) · [Before (L32-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/193.js#L32-L36)

```diff
-       b: () => pZ,
-       f: () => gZ,
-       g: () => NZ,
-       j: () => rZ,
-       n: () => yZ
+       d: () => Oh,
+       h: () => nh,
+       i: () => Rh,
+       m: () => Zh,
+       q: () => vh
```

#### 4. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L38-L40` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/193.js#L15-L17) · [Before (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/193.js#L38-L40)

```diff
-     var aZ = QZ(1509),
-       sZ = QZ(10764),
-       GZ = QZ(1395);
+     var xh = Bh(1467),
+       Vh = Bh(10796),
+       kh = Bh(1364);
```

#### 5. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L50` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/193.js#L27) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/193.js#L50)

```diff
-       } = (0, aZ.J)();
+       } = (0, xh.D)();
```

#### 6. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L52` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/193.js#L29) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/193.js#L52)

```diff
-         children: [ZZ("aiHelperSafetyCheck:notice"), " ", (0, GZ.jsx)(sZ.d, {
+         children: [hh("aiHelperSafetyCheck:notice"), " ", (0, kh.jsx)(Vh.e, {
```

#### 7. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L55` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/193.js#L32) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/193.js#L55)

```diff
-         }), " ", (0, GZ.jsx)(sZ.d, {
+         }), " ", (0, kh.jsx)(Vh.e, {
```

#### 8. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L65` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/193.js#L42) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/193.js#L65)

```diff
-       } = (0, aZ.J)();
+       } = (0, xh.D)();
```

#### 9. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L67` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/193.js#L44) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/193.js#L67)

```diff
-         children: [ZZ("superBotXd:deepSeekNotice"), " ", (0, GZ.jsx)(sZ.d, {
+         children: [hh("superBotXd:deepSeekNotice"), " ", (0, kh.jsx)(Vh.e, {
```

#### 10. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L77` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/193.js#L54) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/193.js#L77)

```diff
-       } = (0, aZ.J)();
+       } = (0, xh.D)();
```

#### 11. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L79` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/193.js#L56) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/193.js#L79)

```diff
-         children: [ZZ("aiHelperChatGpt:notice"), " ", (0, GZ.jsx)(sZ.d, {
+         children: [hh("aiHelperChatGpt:notice"), " ", (0, kh.jsx)(Vh.e, {
```

#### 12. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L82` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/193.js#L59) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/193.js#L82)

```diff
-         }), " ", (0, GZ.jsx)(sZ.d, {
+         }), " ", (0, kh.jsx)(Vh.e, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/194.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/194.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27)

#### 1. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/194.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/194.js#L2)

```diff
- export const ids = [194];
+ export const ids = [193, 194, 712];
```

#### 2. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/194.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/194.js#L4-L6)

```diff
-   10769: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => GZ
+   10796: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Vh
```

#### 3. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L8-L9` → after: `L8-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L8-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/194.js#L8-L45) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/194.js#L8-L9)

```diff
-     var aZ = QZ(1509),
-       sZ = QZ(1395);
+     var xh = Bh(1364);
+ 
+     function Vh(hh) {
+       let {
+         href: bh,
+         children: Bh
+       } = hh;
+       return (0, xh.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: bh,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [Bh, " ", (0, xh.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L14-L244` → after: `L50-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L50-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/194.js#L50-L84) · [Before (L14-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/194.js#L14-L244)

```diff
-       } = (0, aZ.J)();
-       return (0, sZ.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, sZ.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: ZZ("homePage:termsOfService")
-         }), (0, sZ.jsx)("p", {
-           children: (0, sZ.jsx)("em", {
-             children: "Last updated: December 22, 2026"
-           })
-         }), (0, sZ.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, sZ.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, sZ.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
- ... (215 more removed lines; see GitHub link above)
+       } = (0, xh.D)();
+       return (0, kh.jsxs)(kh.Fragment, {
+         children: [hh("aiHelperSafetyCheck:notice"), " ", (0, kh.jsx)(Vh.e, {
+           href: Rh,
+           children: hh("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, kh.jsx)(Vh.e, {
+           href: nh,
+           children: hh("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function Wh() {
+       const {
+         t: hh
+       } = (0, xh.D)();
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 1. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/195.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/195.js#L4)

```diff
-   10778: (ZZ, fZ, QZ) => {
+   10803: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L8-L13` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/195.js#L8-L9) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/195.js#L8-L13)

```diff
-     var aZ = QZ(1923),
-       sZ = QZ(74),
-       GZ = QZ(128),
-       pZ = QZ(1979),
-       yZ = QZ(2478),
-       rZ = QZ(1395);
+     var xh = Bh(1467),
+       Vh = Bh(1364);
```

#### 3. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L16-L36` → after: `L12-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L12-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/195.js#L12-L245) · [Before (L16-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/195.js#L16-L36)

```diff
-       const ZZ = (0, pZ.H)();
-       return (0, sZ.useEffect)((() => {
-         const fZ = GZ.currentUrl.getSearchParam("code");
-         GZ.currentUrl.removeSearchParam("code"), null === fZ && (console.error("No authorization code found in the URL"), window.close());
-         const QZ = {
-           type: `oauth_authentication_${ZZ.providerName}`,
-           code: fZ
-         };
-         for (const ZZ of (0, yZ.f)(window.location.origin)) {
-           var aZ;
-           null === (aZ = window.opener) || void 0 === aZ || aZ.postMessage(QZ, ZZ)
-         }
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       }), [ZZ.providerName]), (0, rZ.jsx)("div", {
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: hh
+       } = (0, xh.D)();
+       return (0, Vh.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, Vh.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: hh("homePage:termsOfService")
+         }), (0, Vh.jsx)("p", {
+           children: (0, Vh.jsx)("em", {
+             children: "Last updated: December 22, 2026"
+           })
+         }), (0, Vh.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, Vh.jsx)("h3", {
+           children: "1. General Information"
+ ... (218 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 1. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/196.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/196.js#L4)

```diff
-   10780: (ZZ, fZ, QZ) => {
+   10807: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L8-L173` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/196.js#L8-L13) · [Before (L8-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/196.js#L8-L173)

```diff
-     var aZ = QZ(7695),
-       sZ = QZ(74),
-       GZ = QZ(1979),
-       pZ = QZ(1360),
-       yZ = QZ.n(pZ),
-       rZ = QZ(10789),
-       NZ = QZ(1829),
-       gZ = QZ(1970),
-       IZ = QZ(7489),
-       CZ = QZ(1909),
-       KZ = QZ(5697),
-       vZ = QZ(7498),
-       uZ = QZ(2253),
-       qZ = QZ(7483),
-       zZ = QZ(1422),
-       hZ = QZ(1957),
- ... (150 more removed lines; see GitHub link above)
+     var xh = Bh(1937),
+       Vh = Bh(52),
+       kh = Bh(93),
+       Oh = Bh(1986),
+       vh = Bh(2521),
+       Zh = Bh(1364);
```

#### 3. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L176-L210` → after: `L16-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L16-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/196.js#L16-L35) · [Before (L176-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/196.js#L176-L210)

```diff
-       var ZZ, fZ, QZ, pZ;
-       const {
-         t: cZ
-       } = (0, JZ.J)(), bZ = (0, gZ.useNavigatePreserveSearch)(), WZ = (0, GZ.y)(), {
-         userContext: SZ,
-         isUserContextUpdating: eZ
-       } = (0, zZ.d)(), [dZ, PZ] = (0, MZ.g)(), [UZ, kZ] = (0, MZ.c)(), VZ = (0, sZ.useRef)(!1), [DZ, YZ] = (0, IZ.m)(), OZ = (0, AZ.F)(DZ), [FZ, TZ] = (0, sZ.useState)(null !== (ZZ = OZ.searchQuery) && void 0 !== ZZ ? ZZ : ""), RZ = (0, sZ.useRef)(null), {
-         searchQuery: mZ
-       } = OZ;
-       (0, sZ.useEffect)((() => {
-         TZ(null !== mZ && void 0 !== mZ ? mZ : ""), RZ.current && (RZ.current.value = null !== mZ && void 0 !== mZ ? mZ : "")
-       }), [mZ]);
-       const [lZ, xZ] = (0, sZ.useState)(null), [wZ, jZ] = (0, sZ.useState)(!1), [BZ, Zf] = (0, sZ.useState)(!1), [ff, Qf] = (0, sZ.useState)(0), af = (0, sZ.useRef)(0), sf = JSON.stringify(OZ), {
-         label: Gf,
-         goBack: pf
-       } = (0, EZ.i)();
- ... (19 more removed lines; see GitHub link above)
+       const hh = (0, Oh.t)();
+       return (0, Vh.useEffect)((() => {
+         const bh = kh.currentUrl.getSearchParam("code");
+         kh.currentUrl.removeSearchParam("code"), null === bh && (console.error("No authorization code found in the URL"), window.close());
+         const Bh = {
+           type: `oauth_authentication_${hh.providerName}`,
+           code: bh
+         };
+         for (const hh of (0, vh.h)(window.location.origin)) {
+           var xh;
+           null === (xh = window.opener) || void 0 === xh || xh.postMessage(Bh, hh)
+         }
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+       }), [hh.providerName]), (0, Zh.jsx)("div", {
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/197.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/197.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b)

#### 1. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/197.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/197.js#L4-L6)

```diff
-   10797: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => yZ
+   10809: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => sh
```

#### 2. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/197.js#L8-L11) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/197.js#L8)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(7724),
+       Vh = Bh(52),
+       kh = Bh(1986),
+       Oh = Bh(1326),
```

#### 3. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L10-L11` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L13-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/197.js#L13-L32) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/197.js#L10-L11)

```diff
-       GZ = QZ(1509),
-       pZ = QZ(1395);
+       Zh = Bh(10820),
+       Rh = Bh(1835),
+       nh = Bh(1974),
+       oh = Bh(7534),
+       Wh = Bh(1924),
+       Th = Bh(5858),
+       Hh = Bh(7543),
+       th = Bh(2240),
+       fh = Bh(7526),
+       Xh = Bh(1388),
+       Kh = Bh(1965),
+       mh = Bh(1473),
+       wh = Bh(87),
+       lh = Bh(1467),
+       Ch = Bh(1937),
+       ih = Bh(734),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L15-L16` → after: `L36-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L36-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/197.js#L36-L113) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/197.js#L15-L16)

```diff
-         item: fZ,
-         className: QZ
+         pack: bh,
+         view: Bh,
+         favourite: xh,
+         notice: Vh
+       } = hh;
+       const {
+         width: kh,
+         height: Oh
+       } = Zh.o.thumb, {
+         live: oh
+       } = bh;
+       return (0, ph.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, ph.jsx)(Lh.c, {
+           level: 3,
+           size: "medium",
+ ... (62 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L20-L26` → after: `L117-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L117-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/197.js#L117-L161) · [Before (L20-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/197.js#L20-L26)

```diff
-       } = (0, GZ.J)();
-       return null === fZ.renderId || fZ.previewsOutdated ? (0, pZ.jsx)("div", {
-         className: sZ()("ShaderPackPreviewsNotice", QZ),
-         children: (0, pZ.jsx)("span", {
-           children: aZ(null === fZ.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       } = (0, lh.D)(), Rh = (0, Ih.i)(), nh = Date.now(), oh = null === bh ? 0 : "owned" === bh.kind ? bh.packs.length : bh.page.results.length;
+       return (0, ph.jsxs)("div", {
+         className: vh()("ShaderPackBrowseResults", {
+           Loading: Bh && null !== bh
+         }),
+         children: [Bh && null === bh && (0, ph.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: (0, ph.jsx)(Ch.c, {})
+         }), xh && (0, ph.jsxs)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: [Zh("shaderPackListing:loadFailed"), (0, ph.jsx)(Wh.c, {
+             onClick: Vh,
+             children: Zh("general:tryAgain")
+           })]
+         }), "listing" === (null === bh || void 0 === bh ? void 0 : bh.kind) && oh > 0 && (0, ph.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+ ... (29 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L41-L45` → after: `L165-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L165-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/197.js#L165-L176) · [Before (L41-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/197.js#L41-L45)

```diff
-       let {
-         selected: fZ,
-         onSelect: QZ,
-         imageUrl: aZ
-       } = ZZ;
+       return "mine" === hh.section ? "shaderPackListing:noOwnPacks" : (0, Yh.v)(hh) ? "general:noResults" : "favourites" === hh.section ? "shaderPackListing:noFavourites" : "general:noResults"
+     }
+     var ah = Bh(7786),
+       Nh = Bh(10846);
+     const gh = 24,
+       Fh = {
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
+       };
+ 
+     function sh() {
+       var hh, bh, Bh, Oh;
```

#### 7. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L48-L101` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/197.js#L179) · [Before (L48-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/197.js#L48-L101)

```diff
-       } = (0, pZ.J)();
-       return (0, rZ.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: GZ.I.map((ZZ => {
-           const GZ = aZ(ZZ);
-           return (0, rZ.jsxs)("button", {
-             type: "button",
-             "aria-pressed": ZZ === fZ,
-             className: sZ()("ShaderPackViewOption", {
-               Selected: ZZ === fZ
-             }),
-             onClick: () => {
-               QZ(ZZ)
-             },
-             children: [null !== GZ && (0, rZ.jsx)("img", {
-               src: GZ,
- ... (38 more removed lines; see GitHub link above)
+       } = (0, lh.D)(), ih = (0, nh.useNavigatePreserveSearch)(), Qh = (0, kh.q)(), {
```

#### 8. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L104-L106` → after: `L182-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L182-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/197.js#L182-L193) · [Before (L104-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/197.js#L104-L106)

```diff
-       } = (0, yZ.d)(), [QZ, sZ] = (0, aZ.useState)(null), pZ = (0, aZ.useRef)(new Set);
- 
-       function rZ(ZZ, fZ) {
+       } = (0, Xh.e)(), [Sh, sh] = (0, Ih.f)(), [qh, zh] = (0, Ih.c)(), ch = (0, Vh.useRef)(!1), [Dh, jh] = (0, oh.l)(), eh = (0, Yh.H)(Dh), [Gh, yh] = (0, Vh.useState)(null !== (hh = eh.searchQuery) && void 0 !== hh ? hh : ""), Ph = (0, Vh.useRef)(null), {
+         searchQuery: rh
+       } = eh;
+       (0, Vh.useEffect)((() => {
+         yh(null !== rh && void 0 !== rh ? rh : ""), Ph.current && (Ph.current.value = null !== rh && void 0 !== rh ? rh : "")
+       }), [rh]);
+       const [Uh, Ah] = (0, Vh.useState)(null), [Mh, Eh] = (0, Vh.useState)(!1), [uh, hb] = (0, Vh.useState)(!1), [bb, Bb] = (0, Vh.useState)(0), xb = (0, Vh.useRef)(0), Vb = JSON.stringify(eh), {
+         label: kb,
+         goBack: Ob
+       } = (0, ah.l)();
+ 
+       function vb(hh) {
```

#### 9. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L108-L109` → after: `L195-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L195-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/197.js#L195-L199) · [Before (L108-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/197.js#L108-L109)

```diff
-           const aZ = new Set(QZ);
-           return fZ ? aZ.add(ZZ) : aZ.delete(ZZ), aZ
+           (0, Yh.kb)(bh, {
+             ...eh,
+             pageNumber: 1,
+             ...hh
+           })
```

#### 10. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L112` → after: `L202-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L202-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/197.js#L202-L212) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/197.js#L112)

```diff
-       return (0, aZ.useEffect)((() => {
+ 
+       function Zb() {
+         const hh = Gh.trim() || null;
+         vb({
+           searchQuery: hh,
+           ...null !== hh && !ch.current && (0, Yh.p)(eh) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
+       }(0, fh.c)(Ob), (0, Vh.useEffect)((() => {
```

#### 11. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L114-L116` → after: `L214-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L214-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/197.js#L214-L238) · [Before (L114-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/197.js#L114-L116)

```diff
-         let QZ = !1;
-         return GZ.c.getFavouriteShaderPacks(ZZ).then((ZZ => {
-           QZ || sZ(new Set(ZZ))
+         const hh = ++xb.current,
+           bh = JSON.parse(Vb);
+         Eh(!0), hb(!1), async function(hh) {
+           if ("mine" === hh.section) return {
+             kind: "owned",
+             packs: await Kh.c.getOwnedShaderPacks(Lh)
+           };
+           const bh = "favourites" === hh.section,
+             Bh = bh && (0, Yh.p)(hh),
+             xh = await Kh.c.getShaderPacks(Lh, {
+               sort: bh ? Yh.j : hh.sort,
+               features: Bh ? [] : hh.withFeatures,
+               withoutFeatures: Bh ? [] : hh.withoutFeatures,
+               searchQuery: hh.searchQuery,
+               pageNumber: hh.pageNumber,
+               pageSize: gh,
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L118-L131` → after: `L240-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L240-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/197.js#L240-L253) · [Before (L118-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/197.js#L118-L131)

```diff
-           console.error("Failed to get favourite shader packs", ZZ), QZ || sZ(new Set)
-         })), () => {
-           QZ = !0
-         }
-       }), [ZZ, fZ]), {
-         isFavourite: ZZ => null === QZ ? null : QZ.has(ZZ),
-         toggle: function(fZ) {
-           if (null === QZ || pZ.current.has(fZ)) return;
-           pZ.current.add(fZ);
-           const aZ = !QZ.has(fZ);
-           rZ(fZ, aZ), (aZ ? GZ.c.favouriteShaderPack(ZZ, fZ) : GZ.c.unfavouriteShaderPack(ZZ, fZ)).catch((ZZ => {
-             console.error("Failed to change a favourite shader pack", ZZ), rZ(fZ, !aZ)
-           })).finally((() => {
-             pZ.current.delete(fZ)
+           xb.current === hh && (console.error("Failed to get shader packs", bh), Ah(null), hb(!0))
+         })).finally((() => {
+           xb.current === hh && Eh(!1)
+         }))
+       }), [Vb, Lh, dh, bb]);
+       const [Rb, nb] = (0, Vh.useState)(null), ob = null !== (Bh = null === (Oh = ("listing" === (null === Uh || void 0 === Uh ? void 0 : Uh.kind) ? Uh.page.results : (null !== (bh = null === Uh || void 0 === Uh ? void 0 : Uh.packs) && void 0 !== bh ? bh : []).flatMap((hh => hh.l … [truncated]
+       (0, Vh.useEffect)((() => {
+         null !== ob && nb(ob)
+       }), [ob]);
+       const Wb = "mine" === eh.section,
+         Tb = (0, Yh.s)(Lh),
+         Hb = hh => {
+           "explore" !== eh.section && (hh.stopPropagation(), hh.preventDefault(), vb({
+             section: "explore"
```

#### 13. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L133-L428` → after: `L255-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L255-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/197.js#L255-L431) · [Before (L133-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/197.js#L133-L428)

```diff
-         }
-       }
-     }
-   },
-   10787: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       D: () => vZ,
-       F: () => AZ,
-       G: () => SZ,
-       I: () => CZ,
-       L: () => iZ,
-       O: () => EZ,
-       S: () => tZ,
-       T: () => NZ,
-       W: () => yZ,
-       Y: () => XZ,
- ... (280 more removed lines; see GitHub link above)
+         };
+       return (0, ph.jsxs)("div", {
+         className: vh()("ShaderPackBrowse AnimFadeIn", (0, xh.o)()),
+         children: [(0, ph.jsx)(Wh.b, {
+           onClick: Ob,
+           children: kb
+         }), (0, ph.jsxs)("div", {
+           className: "ShaderPackBrowseHeader",
+           children: [(0, ph.jsxs)("div", {
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, ph.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: Ch("shaderPackListing:title")
+             }), (0, ph.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+               children: [(0, ph.jsx)("div", {
+ ... (161 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/198.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/198.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31)

#### 1. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L2)

```diff
- export const ids = [198, 205];
+ export const ids = [198];
```

#### 2. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L4-L6)

```diff
-   45135: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       ShaderPackCategory: () => If
+   10827: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => vh
```

#### 3. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L8-L192` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L8) · [Before (L8-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L8-L192)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1909),
-       GZ = QZ(1509),
-       pZ = QZ(116),
-       yZ = QZ(10843),
-       rZ = QZ(1018),
-       NZ = QZ(6251),
-       gZ = QZ(10893),
-       IZ = QZ(10875),
-       CZ = QZ(10897),
-       KZ = QZ(10884),
-       vZ = QZ(6233),
-       uZ = QZ(6261),
-       qZ = QZ(7761),
-       zZ = QZ(10899),
-       hZ = QZ(10927),
- ... (169 more removed lines; see GitHub link above)
+     var xh = Bh(1326),
```

#### 4. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L194-L271` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L10-L11) · [Before (L194-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L194-L271)

```diff
-       lZ = QZ(8598),
-       xZ = QZ(1829),
-       wZ = QZ(10828);
-     const jZ = {
-         ready: "shaderPack:statusReady",
-         readyAfterReload: "shaderPack:statusReadyAfterReload",
-         noWebGpu: "shaderPack:statusNoWebGpu",
-         offNoWebGpu: "shaderPack:statusOffNoWebGpu",
-         failed: "shaderPack:statusFailed",
-         failedRecheck: "shaderPack:statusFailedRecheck",
-         wrongApiVersion: "shaderPack:statusWrongApiVersion",
-         checking: "shaderPack:statusChecking",
-         unchecked: "shaderPack:statusUnchecked",
-         noCompiler: "shaderPack:statusNoCompiler"
-       },
-       BZ = {
- ... (62 more removed lines; see GitHub link above)
+       kh = Bh(1467),
+       Oh = Bh(1364);
```

#### 5. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L275-L375` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L15-L16) · [Before (L275-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L275-L375)

```diff
-         webGpuUsable: fZ,
-         changePending: QZ,
-         t: aZ
-       } = ZZ;
-       const sZ = function(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return !1 !== ZZ || cZ.d ? fZ ? "readyAfterReload" : "ready" : "offNoWebGpu"
-       }(fZ, QZ);
-       return (0, eZ.jsxs)("div", {
-         className: mZ()("ShaderPackStatus", {
-           Ready: "ready" === sZ
-         }),
-         children: ["ready" === sZ && (0, eZ.jsx)(xZ.d, {
-           name: "circle-check"
-         }), aZ(jZ[sZ])]
-       })
- ... (85 more removed lines; see GitHub link above)
+         item: bh,
+         className: Bh
```

#### 6. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L379-L624` → after: `L20-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L20-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L20-L26) · [Before (L379-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L379-L624)

```diff
-       } = (0, GZ.J)(), nZ = FZ(YZ()), [JZ, cZ] = (0, aZ.useState)(null), bZ = Nf(uZ.shaderPackPresetV2ShowsLow) && null === JZ, SZ = Nf(uZ.shaderPackPresetV2OffersLow), MZ = (0, aZ.useRef)(!1);
-       (0, aZ.useEffect)((() => {
-         bZ && (MZ.current = !0)
-       }), [bZ]);
-       const [EZ, tZ] = (0, aZ.useState)(null), [iZ, HZ] = (0, aZ.useState)(null), [PZ, UZ] = (0, aZ.useState)(null), [kZ] = (0, aZ.useState)(rZ.k), [VZ, DZ] = (0, aZ.useState)(!1), [OZ, RZ] = (0, aZ.useState)(!0), [mZ, lZ] = (0, aZ.useState)(!1), xZ = (0, sf.b)(), [wZ, jZ] = (0,  … [truncated]
-         loading: BZ,
-         error: Zf,
-         setError: Gf,
-         onFiles: If
-       } = (0, dZ.e)((async ZZ => {
-         const fZ = await (0, yZ.loadPageShaderPackCompiler)();
-         if (!fZ) return void Gf(oZ("shaderPack:compilerUnavailable"));
-         HZ(fZ);
-         const QZ = (0, gZ.toStoredShaderPack)(ZZ, await (0, IZ.i)(fZ, ZZ.files));
-         await (0, gZ.saveShaderPack)(QZ, fZ) ? (tZ(null), cZ(QZ), Cf(JZ, QZ, fZ)) : Gf(oZ("shaderPack:saveFailed"))
-       }));
- ... (230 more removed lines; see GitHub link above)
+       } = (0, kh.D)();
+       return null === bh.renderId || bh.previewsOutdated ? (0, Oh.jsx)("div", {
+         className: Vh()("ShaderPackPreviewsNotice", Bh),
+         children: (0, Oh.jsx)("span", {
+           children: xh(null === bh.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 7. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L627` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L29) · [Before (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L627)

```diff
-   10831: (ZZ, fZ, QZ) => {
+   10846: (hh, bh, Bh) => {
```

#### 8. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L629-L630` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L31) · [Before (L629-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L629-L630)

```diff
-       d: () => uZ,
-       e: () => qZ
+       c: () => Rh
```

#### 9. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L632-L633` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L33) · [Before (L632-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L632-L633)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 10. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L635-L643` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L35-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L35-L38) · [Before (L635-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L635-L643)

```diff
-       pZ = QZ(8552),
-       yZ = QZ(1923),
-       rZ = QZ(1829),
-       NZ = QZ(1509),
-       gZ = QZ(10837),
-       IZ = QZ(6574),
-       CZ = QZ(8596),
-       KZ = QZ(8610),
-       vZ = QZ(1395);
+       kh = Bh(10820),
+       Oh = Bh(1467),
+       vh = Bh(10815),
+       Zh = Bh(1364);
```

#### 11. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L647-L650` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L42-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L42-L44) · [Before (L647-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L647-L650)

```diff
-         busy: fZ,
-         disabled: QZ,
-         onFiles: aZ,
-         footer: sZ
+         selected: bh,
+         onSelect: Bh,
+         imageUrl: xh
```

#### 12. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L654-L691` → after: `L48-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L48-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L48-L69) · [Before (L654-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L654-L691)

```diff
-       } = (0, NZ.J)(), {
-         getRootProps: IZ,
-         getInputProps: CZ,
-         isDragActive: uZ,
-         open: qZ
-       } = (0, pZ.c)({
-         onDrop: aZ,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: QZ
-       });
-       return (0, vZ.jsxs)("div", {
-         ...IZ({
-           className: GZ()("ShaderPackDropZone", {
-             ActiveDrag: uZ,
- ... (22 more removed lines; see GitHub link above)
+       } = (0, Oh.D)();
+       return (0, Zh.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: kh.z.map((hh => {
+           const kh = xh(hh);
+           return (0, Zh.jsxs)("button", {
+             type: "button",
+             "aria-pressed": hh === bh,
+             className: Vh()("ShaderPackViewOption", {
+               Selected: hh === bh
+             }),
+             onClick: () => {
+               Bh(hh)
+             },
+             children: [null !== kh && (0, Zh.jsx)("img", {
+               src: kh,
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L693-L700` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L71-L72) · [Before (L693-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L693-L700)

```diff
-           })]
-         }), sZ && (0, vZ.jsx)("div", {
-           className: "ShaderPackDropZoneFooter",
-           onDrop: ZZ => {
-             ZZ.preventDefault()
-           },
-           children: sZ
-         })]
+           }, hh)
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L727` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L76) · [Before (L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L727)

```diff
-   10899: (ZZ, fZ, QZ) => {
+   10836: (hh, bh, Bh) => {
```

#### 15. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L729` → after: `L78-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L78-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L78-L80) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L729)

```diff
-       b: () => CZ
+       c: () => oh,
+       f: () => nh,
+       i: () => Wh
```

#### 16. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L731-L738` → after: `L82-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L82-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L82-L88) · [Before (L731-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L731-L738)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(10789),
-       GZ = QZ(1509),
-       pZ = QZ(10787),
-       yZ = QZ(1395);
-     const rZ = "\ue000",
-       NZ = "\ue001",
-       gZ = new RegExp(`([${rZ}${NZ}])`);
+     var xh = Bh(52),
+       Vh = Bh(10820),
+       kh = Bh(1965),
+       Oh = Bh(10838),
+       vh = Bh(1388);
+     const Zh = "shaderPackListingView",
+       Rh = "shaderPackListingFilterOpen";
```

#### 17. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L740-L751` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L90-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L90-L93) · [Before (L740-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L740-L751)

```diff
-     function IZ(ZZ) {
-       let {
-         href: fZ,
-         text: QZ
-       } = ZZ;
-       return (0, yZ.jsx)("a", {
-         className: "ShaderPackHelpLink",
-         href: fZ,
-         target: "_blank",
-         rel: "noopener noreferrer",
-         children: QZ
-       })
+     function nh() {
+       var hh;
+       const [bh, Bh] = (0, Oh.e)(Zh, Vh.z[0]);
+       return [null !== (hh = Vh.z.find((hh => hh === bh))) && void 0 !== hh ? hh : Vh.z[0], Bh]
```

#### 18. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L754-L757` → after: `L96-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L96-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L96-L100) · [Before (L754-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L754-L757)

```diff
-     function CZ(ZZ) {
-       let {
-         className: fZ
-       } = ZZ;
+     function oh() {
+       return (0, Oh.e)(Rh, !1)
+     }
+ 
+     function Wh() {
```

#### 19. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L759-L775` → after: `L102-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L102-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L102-L134) · [Before (L759-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L759-L775)

```diff
-         t: QZ
-       } = (0, GZ.J)(), CZ = QZ("shaderPackListing:bloxdhubHelp", {
-         site: rZ,
-         docs: NZ
-       }).split(gZ);
-       return (0, yZ.jsx)("p", {
-         className: fZ,
-         children: CZ.map(((ZZ, fZ) => ZZ === rZ ? (0, yZ.jsx)(IZ, {
-           href: sZ.h,
-           text: sZ.b
-         }, fZ) : ZZ === NZ ? (0, yZ.jsx)(IZ, {
-           href: pZ.e,
-           text: QZ("shaderPackListing:docsLinkText")
-         }, fZ) : (0, yZ.jsx)(aZ.Fragment, {
-           children: ZZ
-         }, fZ)))
- ... (1 more removed lines; see GitHub link above)
+         userContext: hh,
+         isUserContextUpdating: bh
+       } = (0, vh.e)(), [Bh, Vh] = (0, xh.useState)(null), Oh = (0, xh.useRef)(new Set);
+ 
+       function Zh(hh, bh) {
+         Vh((Bh => {
+           const xh = new Set(Bh);
+           return bh ? xh.add(hh) : xh.delete(hh), xh
+         }))
+       }
+       return (0, xh.useEffect)((() => {
+         if (bh) return;
+         let Bh = !1;
+         return kh.c.getFavouriteShaderPacks(hh).then((hh => {
+           Bh || Vh(new Set(hh))
+         })).catch((hh => {
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L778` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L137) · [Before (L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L778)

```diff
-   10787: (ZZ, fZ, QZ) => {
+   10815: (hh, bh, Bh) => {
```

#### 21. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L780-L782` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L139-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L139-L141) · [Before (L780-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L780-L782)

```diff
-       D: () => vZ,
-       F: () => AZ,
-       G: () => SZ,
+       A: () => oh,
+       E: () => Hh,
+       H: () => Yh,
```

#### 22. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L784` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L143) · [Before (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L784)

```diff
-       L: () => iZ,
+       K: () => Wh,
```

#### 23. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L786-L789` → after: `L145-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L145-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L145-L147) · [Before (L786-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L786-L789)

```diff
-       S: () => tZ,
-       T: () => NZ,
-       W: () => yZ,
-       Y: () => XZ,
+       R: () => ah,
+       V: () => Nh,
+       Z: () => Rh,
```

#### 24. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L791` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L149-L150) · [Before (L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L791)

```diff
-       ab: () => qZ,
+       bb: () => Jh,
+       c: () => Zh,
```

#### 25. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L796` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L155-L156) · [Before (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L796)

```diff
-       m: () => KZ,
+       kb: () => Qh,
+       n: () => Th,
```

#### 26. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L798-L801` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L158-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L158-L160) · [Before (L798-L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L798-L801)

```diff
-       t: () => gZ,
-       u: () => eZ,
-       x: () => HZ,
-       z: () => IZ
+       s: () => nh,
+       v: () => dh,
+       w: () => Fh
```

#### 27. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L803-L807` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L162-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L162-L166) · [Before (L803-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L803-L807)

```diff
-     var aZ = QZ(10789),
-       sZ = QZ(459),
-       GZ = QZ(7489),
-       pZ = QZ(7761);
-     const yZ = `${pZ.f}/publish`,
+     var xh = Bh(10820),
+       Vh = Bh(395),
+       kh = Bh(7534),
+       Oh = Bh(7786);
+     const vh = `${Oh.g}/publish`,
```

#### 28. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L811` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L170) · [Before (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L811)

```diff
-       return `${pZ.f}/${encodeURIComponent(ZZ)}`
+       return `${Oh.g}/${encodeURIComponent(hh)}`
```

#### 29. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L858` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L217) · [Before (L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L858)

```diff
-         yZ = (null !== (fZ = ZZ.get(oZ)) && void 0 !== fZ ? fZ : bZ).split(","),
+         vh = (null !== (bh = hh.get(mh)) && void 0 !== bh ? bh : ih).split(","),
```

#### 30. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L861-L866` → after: `L220-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L220-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L220-L225) · [Before (L861-L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L861-L866)

```diff
-         section: "favourites" === pZ || "mine" === pZ ? pZ : "explore",
-         sort: null !== (QZ = aZ.z.find((fZ => fZ === ZZ.get(hZ)))) && void 0 !== QZ ? QZ : cZ,
-         withFeatures: IZ.filter((ZZ => yZ.includes(ZZ) && !yZ.includes(`-${ZZ}`))),
-         withoutFeatures: IZ.filter((ZZ => yZ.includes(`-${ZZ}`))),
-         searchQuery: (null === (sZ = ZZ.get(nZ)) || void 0 === sZ ? void 0 : sZ.slice(0, aZ.L)) || null,
-         pageNumber: (0, GZ.h)(ZZ.get(GZ.e)),
+         section: "favourites" === Oh || "mine" === Oh ? Oh : "explore",
+         sort: null !== (Bh = xh.t.find((bh => bh === hh.get(Kh)))) && void 0 !== Bh ? Bh : Ch,
+         withFeatures: oh.filter((hh => vh.includes(hh) && !vh.includes(`-${hh}`))),
+         withoutFeatures: oh.filter((hh => vh.includes(`-${hh}`))),
+         searchQuery: (null === (Vh = hh.get(wh)) || void 0 === Vh ? void 0 : Vh.slice(0, xh.F)) || null,
+         pageNumber: (0, kh.f)(hh.get(kh.d)),
```

#### 31. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L874` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L233) · [Before (L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L874)

```diff
-       (0, GZ.i)(ZZ, zZ, "explore" === fZ.section ? null : fZ.section), (0, GZ.i)(ZZ, hZ, fZ.sort === cZ ? null : fZ.sort), (0, GZ.i)(ZZ, oZ, aZ === bZ ? null : aZ), (0, GZ.i)(ZZ, nZ, fZ.searchQuery), (0, GZ.i)(ZZ, JZ, null !== (QZ = uZ(fZ.banned)) && void 0 !== QZ ? QZ : null), ( … [truncated]
+       (0, kh.j)(hh, Xh, "explore" === bh.section ? null : bh.section), (0, kh.j)(hh, Kh, bh.sort === Ch ? null : bh.sort), (0, kh.j)(hh, mh, xh === ih ? null : xh), (0, kh.j)(hh, wh, bh.searchQuery), (0, kh.j)(hh, lh, null !== (Bh = th(bh.banned)) && void 0 !== Bh ? Bh : null), ( … [truncated]
```

#### 32. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L887` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L246) · [Before (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L887)

```diff
-       }), `${pZ.f}?${fZ.toString()}`
+       }), `${Oh.g}?${bh.toString()}`
```

#### 33. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L901` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L260) · [Before (L901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L901)

```diff
-         return "with" === QZ ? [fZ] : "without" === QZ ? [`-${fZ}`] : []
+         return "with" === Bh ? [bh] : "without" === Bh ? [`-${bh}`] : []
```

#### 34. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L938` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L297) · [Before (L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L938)

```diff
-         detail: (0, aZ.l)(pZ.error) ? null : pZ.error
+         detail: (0, xh.j)(Oh.error) ? null : Oh.error
```

#### 35. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L964-L989` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L323) · [Before (L964-L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L964-L989)

```diff
-       return ZZ instanceof sZ.e && ZZ.errorMessageForUser ? ZZ.errorMessageForUser : fZ(QZ)
-     }
-   },
-   10859: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ,
-       shaderPackTextures: () => yZ
-     });
-     var aZ = QZ(8604);
-     let sZ = null,
-       GZ = null;
- 
-     function pZ() {
-       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: fZ,
- ... (10 more removed lines; see GitHub link above)
+       return hh instanceof Vh.d && hh.errorMessageForUser ? hh.errorMessageForUser : bh(Bh)
```

#### 36. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L992` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L326) · [Before (L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L992)

```diff
-   10875: (ZZ, fZ, QZ) => {
+   10838: (hh, bh, Bh) => {
```

#### 37. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L994-L996` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L328) · [Before (L994-L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L994-L996)

```diff
-       d: () => gZ,
-       e: () => KZ,
-       i: () => IZ
+       e: () => kh
```

#### 38. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L998-L1004` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L330-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L330-L331) · [Before (L998-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L998-L1004)

```diff
-     var aZ = QZ(6268),
-       sZ = QZ(10884),
-       GZ = QZ(10893),
-       pZ = QZ(10859),
-       yZ = QZ(781);
-     const rZ = 100,
-       NZ = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var xh = Bh(52),
+       Vh = Bh(34);
```

#### 39. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L1006` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L333) · [Before (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L1006)

```diff
-     function gZ(ZZ) {
+     function kh(hh, bh) {
```

#### 40. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L1008-L1097` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L335-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L335-L338) · [Before (L1008-L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L1008-L1097)

```diff
-       const QZ = null !== (fZ = ZZ.warnings) && void 0 !== fZ ? fZ : [],
-         aZ = ZZ.errors.length > 0 && 0 === ZZ.moreErrors && ZZ.errors.every((ZZ => null !== ZZ.file && NZ.some((fZ => ZZ.message.includes(fZ))) && QZ.some((fZ => fZ.file === ZZ.file && fZ.line === ZZ.line))));
-       return aZ ? {
-         forWarnings: aZ,
-         errors: QZ,
-         warnings: []
-       } : {
-         forWarnings: aZ,
-         errors: ZZ.errors,
-         warnings: QZ
-       }
-     }
- 
-     function IZ(ZZ, fZ, QZ) {
-       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yZ.B)();
-       return CZ(ZZ, ZZ.bY(fZ, (0, pZ.shaderPackTextures)()), QZ, aZ)
- ... (74 more removed lines; see GitHub link above)
+       const [kh, Oh] = (0, xh.useState)(null !== (Bh = Vh.e.getItem(hh)) && void 0 !== Bh ? Bh : bh);
+       return [kh, bh => {
+         Vh.e.setItem(hh, bh), Oh(bh)
+       }]
```

#### 41. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L1100` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L341) · [Before (L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L1100)

```diff
-   10789: (ZZ, fZ, QZ) => {
+   10820: (hh, bh, Bh) => {
```

#### 42. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L1102` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L343) · [Before (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L1102)

```diff
-       D: () => yZ,
+       C: () => Wh,
```

#### 43. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L1107-L1110` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L348-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L348-L349) · [Before (L1107-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L1107-L1110)

```diff
-       P: () => JZ,
-       T: () => IZ,
-       X: () => NZ,
-       b: () => uZ,
+       d: () => th,
+       e: () => Xh,
```

#### 44. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L1112` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L351) · [Before (L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L1112)

```diff
-       h: () => qZ,
+       g: () => Th,
```

#### 45. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L1116` → after: `L355-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L355-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L355-L357) · [Before (L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L1116)

```diff
-       q: () => bZ,
+       n: () => Zh,
+       o: () => Vh,
+       r: () => Ch,
```

#### 46. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L1118` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L359) · [Before (L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L1118)

```diff
-       u: () => sZ,
+       v: () => vh,
```

#### 47. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L1168` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L409) · [Before (L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L1168)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(hh)}`
```

#### 48. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L1179` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L420) · [Before (L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L1179)

```diff
-       return `shaderPacks/${ZZ}/${fZ}.json`
+       return `shaderPacks/${hh}/${bh}.json`
```

#### 49. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L1183` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L424) · [Before (L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L1183)

```diff
-       return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
+       return null === bh.renderId ? ih(hh, bh.baselineVersion, Bh, xh) : `${hh}/${function(hh,bh,Bh,xh){return`shaderPacks/${hh}/${bh}/${Bh}-${xh}.webp`}(bh.packId,bh.renderId,Bh,xh)}`
```

#### 50. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L1187` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/198.js#L428) · [Before (L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/198.js#L1187)

```diff
-       return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
+       return `${hh}/${function(hh,bh,Bh){return`shaderPacks/baseline/${hh}/${bh}-${Bh}.webp`}(bh,Bh,xh)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/199.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/199.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93)

#### 1. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L2)

```diff
- export const ids = [199];
+ export const ids = [199, 206];
```

#### 2. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L4-L7)

```diff
-   44397: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => KZ,
-       installListedShaderPack: () => CZ
+   45039: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       ShaderPackCategory: () => ob
```

#### 3. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L9-L27` → after: `L8-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L8-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L8-L68) · [Before (L9-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L9-L27)

```diff
-     var aZ = QZ(10789),
-       sZ = QZ(8604),
-       GZ = QZ(1514),
-       pZ = QZ(10843),
-       yZ = QZ(8598),
-       rZ = QZ(6251),
-       NZ = QZ(6261),
-       gZ = QZ(10893),
-       IZ = QZ(10875);
-     async function CZ(ZZ) {
-       const fZ = await (0, pZ.loadPageShaderPackCompiler)();
-       if (null === fZ) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const QZ = await KZ(ZZ, fZ);
- ... (3 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(1924),
+       kh = Bh(1467),
+       Oh = Bh(87),
+       vh = Bh(10883),
+       Zh = Bh(979),
+       Rh = Bh(6292),
+       nh = Bh(10913),
+       oh = Bh(10905),
+       Wh = Bh(10922),
+       Th = Bh(10911),
+       Hh = Bh(6275),
+       th = Bh(6304),
+       fh = Bh(7786),
+       Xh = Bh(10928),
+       Kh = Bh(10949),
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L30-L31` → after: `L109-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L109-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L109-L132) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L30-L31)

```diff
-     async function KZ(ZZ, fZ) {
-       const QZ = await async function(ZZ) {
+     var Sh = Bh(10871),
+       ah = Bh(1986),
+       Nh = Bh(1974),
+       gh = Bh(19),
+       Fh = Bh(2639),
+       sh = Bh(2129),
+       qh = Bh(1334),
+       zh = Bh(1342),
+       ch = Bh(93),
+       Dh = Bh(10722);
+ 
+     function jh() {
+       const {
+         gameState: hh
+       } = (0, gh.m)(["gameState"]);
+       return "landingPage" === hh || "studio" === hh ? "inPlace" : Oh.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L33-L35` → after: `L134-L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L134-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L134-L403) · [Before (L33-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L33-L35)

```diff
-           packId: fZ,
-           sourceHash: QZ
-         } = ZZ;
+           returnPath: Bh = `${hh}${bh}`,
+           leavesGame: xh = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         (0, fh.c)(Bh, !xh && (0, zh.n)(qh.f.stack())), (0, sh.k)()
+       }
+     }
+ 
+     function Gh(hh) {
+       const bh = eh(),
+         Bh = (0, Nh.useNavigatePreserveSearch)(),
+         Vh = (0, xh.useRef)(!1);
+       return xh => {
+         if ("newTab" !== hh) return "inPlace" === hh ? (bh(), void Bh(xh)) : void(Vh.current || (Vh.current = !0, async function() {
+           const hh = "shaderPackListing:leaveGameToBrowse";
+           return Fh.gameBridge.latest("connectedGame").replay ? (0, Dh.b)(hh) : (0, Dh.d)(hh)
+         }().then((hh => {
+ ... (254 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L37-L44` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L405) · [Before (L37-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L37-L44)

```diff
-           const ZZ = await fetch(`${GZ.clientSideServerUrls.s3Url}/${(0,aZ.P)(fZ,QZ)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!ZZ.ok) return console.error(`Failed to download shader pack ${fZ} (${ZZ.status})`), null;
-           const sZ = await ZZ.json();
-           return "object" !== typeof sZ || null === sZ ? (console.error(`Shader pack ${fZ}'s source isn't an object`), null) : sZ
+           await bh()
```

#### 7. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L46` → after: `L407-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L407-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L407-L409) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L46)

```diff
-           return console.error(`Failed to download shader pack ${fZ}`, sZ), null
+           console.error("Failed to change the shader pack", Bh), kb(mh("shaderPack:unexpectedError"))
+         } finally {
+           Ph(!1), Eh(null)
```

#### 8. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L48-L55` → after: `L411-L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L411-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L411-L577) · [Before (L48-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L48-L55)

```diff
-       }(ZZ);
-       if (null === QZ) return {
-         kind: "failed",
-         reason: "download"
-       };
-       const {
-         apiVersion: pZ,
-         keepCircleShadows: rZ
+       }(0, xh.useEffect)((() => {
+         let hh = !1;
+         return async function() {
+           const bh = (0, Oh.hasUsableWebGpuAdapter)(),
+             [Bh, xh] = await Promise.all([(0, Wh.e)(), (0, nh.loadOwnShaderPack)()]);
+           if (hh) return;
+           Ch(Bh), Nh(xh), Uh(!0), Ph(!1);
+           const Vh = null !== Bh ? (0, vh.loadPageShaderPackCompiler)() : null,
+             kh = await bh;
+           if (hh) return;
+           qh(kh), kh || (0, vb.h)().then((bh => {
+             hh || Dh(bh)
+           }));
+           const Zh = await Vh;
+           if (hh) return;
+           if (Fh(Zh), null === Bh || null === Zh) return;
+ ... (151 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L57-L74` → after: `L579-L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L579-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L579-L671) · [Before (L57-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L57-L74)

```diff
-       if (!(0, yZ.k)(pZ)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const NZ = (0, sZ.v)(QZ.files);
-       if ("string" === typeof NZ) return console.error(`A listed shader pack breaks the pack rules: ${NZ}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const CZ = await (0, IZ.i)(fZ, NZ);
-       if (!1 === (null === CZ || void 0 === CZ ? void 0 : CZ.ok)) return {
-         kind: "failed",
-         reason: "errors"
-       };
-       const KZ = {
-         manifest: (0, aZ.m)(ZZ, {
- ... (2 more removed lines; see GitHub link above)
+       return (0, kh.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [bh.map(((hh, bh) => {
+           const Bh = (0, Vh.c)(hh),
+             vh = function(hh, bh) {
+               const Bh = (0, Vh.b)(null !== hh && void 0 !== hh ? hh : []);
+               if (0 === Bh.length) return null;
+               return Bh.map((hh => hh.map((hh => bh(Oh[hh]))).join(", "))).join("; ")
+             }(hh.variants, xh);
+           return (0, kh.jsxs)("li", {
+             children: [Bh && (0, kh.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: Bh
+             }), hh.message, vh && (0, kh.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+               children: xh("shaderPack:onlyIn", {
+ ... (77 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L76` → after: `L673-L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L673-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L673-L824) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L76)

```diff
-         files: NZ
+         children: [(0, Hh.jsx)("input", {
+           ...Wh({
+             webkitdirectory: "true"
+           })
+         }), (0, Hh.jsxs)("div", {
+           className: "ShaderPackDropZoneBody",
+           children: [bh && (0, Hh.jsx)(vh.c, {}), !bh && (0, Hh.jsxs)(Hh.Fragment, {
+             children: [(0, Hh.jsx)("div", {
+               className: "ShaderPackDropZoneIcon",
+               children: (0, Hh.jsx)(Zh.b, {
+                 name: "up-from-bracket"
+               })
+             }), (0, Hh.jsx)("div", {
+               className: "ShaderPackDropZoneInstructions",
+               children: nh((0, Th.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+             }), (0, Hh.jsx)(Th.d, {
+ ... (136 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L79-L82` → after: `L843-L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L843-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L843-L949) · [Before (L79-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L79-L82)

```diff
-         kind: "loaded",
-         stored: (0, gZ.toStoredShaderPack)(KZ, CZ, {
-           packId: ZZ.packId,
-           sourceHash: ZZ.sourceHash
+         withFeatures: null === Bh ? [...hh.withFeatures, bh] : xh(hh.withFeatures),
+         withoutFeatures: "with" === Bh ? [...hh.withoutFeatures, bh] : xh(hh.withoutFeatures)
+       }
+     }
+     const Xh = "section",
+       Kh = "sort",
+       mh = "filters",
+       wh = "q",
+       lh = "banned",
+       Ch = "popular",
+       ih = "strict";
+ 
+     function Yh(hh) {
+       var bh, Bh, Vh;
+       const Oh = hh.get(Xh),
+         vh = (null !== (bh = hh.get(mh)) && void 0 !== bh ? bh : ih).split(","),
+ ... (91 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L87` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L967) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L87)

```diff
-   55050: (ZZ, fZ, QZ) => {
+   10894: (hh, bh, Bh) => {
```

#### 13. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L89` → after: `L969-L970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L969-L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L969-L970) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L89)

```diff
-       followListingUpdates: () => vZ
+       d: () => Oh,
+       shaderPackTextures: () => vh
```

#### 14. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L91-L182` → after: `L972-L989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L972-L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L972-L989) · [Before (L91-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L91-L182)

```diff
-     var aZ = QZ(155),
-       sZ = QZ(20),
-       GZ = QZ(1957),
-       pZ = QZ(1428),
-       yZ = QZ(10843),
-       rZ = QZ(8598),
-       NZ = QZ(6251),
-       gZ = QZ(44397),
-       IZ = QZ(10893),
-       CZ = QZ(10897);
-     const KZ = ["apiVersion", "invalid", "errors"];
-     async function vZ(ZZ, fZ) {
-       const QZ = await pZ.userContextManager.getCurrentUserContext(),
-         vZ = await GZ.c.getShaderPackVersions(QZ, [fZ.packId]),
-         uZ = function(ZZ, fZ, QZ) {
-           var aZ;
- ... (76 more removed lines; see GitHub link above)
+     var xh = Bh(8616);
+     let Vh = null,
+       kh = null;
+ 
+     function Oh() {
+       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: bh,
+           textureNameToIndex: Bh,
+           textureAnimationData: kh
+         } = hh;
+         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
+       })), kh
+     }
+ 
+     function vh() {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L185` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L992) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L185)

```diff
-   10875: (ZZ, fZ, QZ) => {
+   10905: (hh, bh, Bh) => {
```

#### 16. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L188` → after: `L995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L995) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L188)

```diff
-       e: () => KZ,
+       h: () => Th,
```

#### 17. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L191-L195` → after: `L998-L1002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L998-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L998-L1002) · [Before (L191-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L191-L195)

```diff
-     var aZ = QZ(6268),
-       sZ = QZ(10884),
-       GZ = QZ(10893),
-       pZ = QZ(10859),
-       yZ = QZ(781);
+     var xh = Bh(6306),
+       Vh = Bh(10911),
+       kh = Bh(10913),
+       Oh = Bh(10894),
+       vh = Bh(765);
```

#### 18. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L201` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1008) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L201)

```diff
-       const QZ = null !== (fZ = ZZ.warnings) && void 0 !== fZ ? fZ : [],
+       const Bh = null !== (bh = hh.warnings) && void 0 !== bh ? bh : [],
```

#### 19. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L215-L216` → after: `L1022-L1023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1022-L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1022-L1023) · [Before (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L215-L216)

```diff
-       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yZ.B)();
-       return CZ(ZZ, ZZ.bY(fZ, (0, pZ.shaderPackTextures)()), QZ, aZ)
+       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.E)();
+       return Wh(hh, hh.rG(bh, (0, Oh.shaderPackTextures)()), Bh, xh)
```

#### 20. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L222` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1029) · [Before (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L222)

```diff
-         return (0, yZ.b)(ZZ, "validate the shader pack")
+         return (0, vh.e)(hh, "validate the shader pack")
```

#### 21. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L225` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1032) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L225)

```diff
-       if (void 0 !== QZ && (0, aZ.p)(QZ)) return vZ(ZZ, [], fZ);
+       if (void 0 !== Bh && (0, xh.u)(Bh)) return Hh(hh, [], bh);
```

#### 22. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L258` → after: `L1065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1065) · [Before (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L258)

```diff
-         return rZ ? null : vZ(ZZ, ZZ.EY(QZ.flat()), fZ)
+         return Zh ? null : Hh(hh, hh.uG(Bh.flat()), bh)
```

#### 23. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L267` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1074) · [Before (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L267)

```diff
-       let rZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => fZ.bY((0, GZ.storedShaderPackFiles)(ZZ), (0, pZ.shaderPackTextures)());
+       let Zh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => bh.rG((0, kh.storedShaderPackFiles)(hh), (0, Oh.shaderPackTextures)());
```

#### 24. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L269` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1076) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L269)

```diff
-       const NZ = await CZ(fZ, rZ(), (0, sZ.shippedPresetOf)(ZZ), (0, yZ.B)());
+       const Rh = await Wh(bh, Zh(), (0, Vh.shippedPresetOf)(hh), (0, vh.E)());
```

#### 25. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L274` → after: `L1081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1081) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L274)

```diff
-           validation: gZ ? NZ : {
+           validation: nh ? Rh : {
```

#### 26. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L293` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1100) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L293)

```diff
-   10789: (ZZ, fZ, QZ) => {
+   10820: (hh, bh, Bh) => {
```

#### 27. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L295` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1102) · [Before (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L295)

```diff
-       D: () => yZ,
+       C: () => Wh,
```

#### 28. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L300-L303` → after: `L1107-L1108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1107-L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1107-L1108) · [Before (L300-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L300-L303)

```diff
-       P: () => JZ,
-       T: () => IZ,
-       X: () => NZ,
-       b: () => uZ,
+       d: () => th,
+       e: () => Xh,
```

#### 29. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L305` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1110) · [Before (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L305)

```diff
-       h: () => qZ,
+       g: () => Th,
```

#### 30. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L309` → after: `L1114-L1116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1114-L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1114-L1116) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L309)

```diff
-       q: () => bZ,
+       n: () => Zh,
+       o: () => Vh,
+       r: () => Ch,
```

#### 31. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L311` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1118) · [Before (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L311)

```diff
-       u: () => sZ,
+       v: () => vh,
```

#### 32. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L361` → after: `L1168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1168) · [Before (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L361)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(hh)}`
```

#### 33. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L372` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1179) · [Before (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L372)

```diff
-       return `shaderPacks/${ZZ}/${fZ}.json`
+       return `shaderPacks/${hh}/${bh}.json`
```

#### 34. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L376` → after: `L1183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1183) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L376)

```diff
-       return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
+       return null === bh.renderId ? ih(hh, bh.baselineVersion, Bh, xh) : `${hh}/${function(hh,bh,Bh,xh){return`shaderPacks/${hh}/${bh}/${Bh}-${xh}.webp`}(bh.packId,bh.renderId,Bh,xh)}`
```

#### 35. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L380` → after: `L1187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1187) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/199.js#L380)

```diff
-       return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
+       return `${hh}/${function(hh,bh,Bh){return`shaderPacks/baseline/${hh}/${bh}-${Bh}.webp`}(bh,Bh,xh)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/200.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/200.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f)

#### 1. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L4)

```diff
-   55044: (ZZ, fZ, QZ) => {
+   44330: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L6)

```diff
-       startHarnessShaderPack: () => IZ
+       b: () => Th,
+       installListedShaderPack: () => Wh
```

#### 3. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L8-L15` → after: `L9-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L9-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L9-L29) · [Before (L8-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L8-L15)

```diff
-     var aZ = QZ(10789),
-       sZ = QZ(8604),
-       GZ = QZ(6282),
-       pZ = QZ(10843),
-       yZ = QZ(8598),
-       rZ = QZ(42725),
-       NZ = QZ(10859),
-       gZ = QZ(10875);
+     var xh = Bh(10820),
+       Vh = Bh(8616),
+       kh = Bh(1473),
+       Oh = Bh(10883),
+       vh = Bh(8612),
+       Zh = Bh(6292),
+       Rh = Bh(6304),
+       nh = Bh(10913),
+       oh = Bh(10905);
+     async function Wh(hh) {
+       const bh = await (0, Oh.loadPageShaderPackCompiler)();
+       if (null === bh) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const Bh = await Th(hh, bh);
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L18-L63` → after: `L54-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L54-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L54-L179) · [Before (L18-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L18-L63)

```diff
-         stored: QZ,
-         info: IZ
-       } = await async function(ZZ, fZ) {
-         const QZ = await async function(ZZ) {
-           const fZ = await fetch(ZZ);
-           if (!fZ.ok) throw new Error(`Couldn't fetch the shader pack at ${ZZ}: HTTP ${fZ.status}`);
-           const QZ = await fZ.json();
-           if (!(0, aZ.j)(QZ)) throw new Error(`The shader pack at ${ZZ} isn't a shader pack listing source`);
-           return QZ
-         }(ZZ);
-         if (!(0, yZ.k)(QZ.apiVersion)) throw new Error(`The pack is for shader pack API version ${QZ.apiVersion}; this build runs version ${yZ.e}`);
-         const rZ = {
-             manifest: {
-               apiVersion: QZ.apiVersion,
-               name: QZ.name,
-               author: QZ.author,
- ... (30 more removed lines; see GitHub link above)
+         apiVersion: Oh,
+         keepCircleShadows: Zh
+       } = Bh;
+       if (!(0, vh.k)(Oh)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const Rh = (0, Vh.s)(Bh.files);
+       if ("string" === typeof Rh) return console.error(`A listed shader pack breaks the pack rules: ${Rh}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const Wh = await (0, oh.i)(bh, Rh);
+       if (!1 === (null === Wh || void 0 === Wh ? void 0 : Wh.ok)) return {
+         kind: "failed",
+         reason: "errors"
+ ... (110 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L65-L87` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L181-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L181-L182) · [Before (L65-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L65-L87)

```diff
-         return {
-           stored: {
-             ...rZ,
-             validation: vZ
-           },
-           info: IZ
-         }
-       }(ZZ, fZ), [CZ] = IZ.errors;
-       if (CZ) {
-         const ZZ = null === CZ.file ? "" : `${CZ.file}:${CZ.line}: `,
-           fZ = IZ.errors.length > 1 ? ` (${IZ.errors.length-1} more)` : "";
-         return {
-           info: IZ,
-           problem: `The shader pack doesn't compile: ${ZZ}${CZ.message}${fZ}`
-         }
-       }
- ... (7 more removed lines; see GitHub link above)
+       }(hh, bh, th, Xh);
+       return void 0 === Kh || (await (0, oh.replaceShaderPack)(hh, Kh, Xh) ? (null !== Kh && Kh.files === hh.files || (0, Rh.g)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, Wh.e)( … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L90` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L185) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L90)

```diff
-   10875: (ZZ, fZ, QZ) => {
+   10905: (hh, bh, Bh) => {
```

#### 7. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L93` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L188) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L93)

```diff
-       e: () => KZ,
+       h: () => Th,
```

#### 8. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L96-L100` → after: `L191-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L191-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L191-L195) · [Before (L96-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L96-L100)

```diff
-     var aZ = QZ(6268),
-       sZ = QZ(10884),
-       GZ = QZ(10893),
-       pZ = QZ(10859),
-       yZ = QZ(781);
+     var xh = Bh(6306),
+       Vh = Bh(10911),
+       kh = Bh(10913),
+       Oh = Bh(10894),
+       vh = Bh(765);
```

#### 9. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L106` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L201) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L106)

```diff
-       const QZ = null !== (fZ = ZZ.warnings) && void 0 !== fZ ? fZ : [],
+       const Bh = null !== (bh = hh.warnings) && void 0 !== bh ? bh : [],
```

#### 10. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L120-L121` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L215-L216) · [Before (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L120-L121)

```diff
-       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yZ.B)();
-       return CZ(ZZ, ZZ.bY(fZ, (0, pZ.shaderPackTextures)()), QZ, aZ)
+       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.E)();
+       return Wh(hh, hh.rG(bh, (0, Oh.shaderPackTextures)()), Bh, xh)
```

#### 11. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L127` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L222) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L127)

```diff
-         return (0, yZ.b)(ZZ, "validate the shader pack")
+         return (0, vh.e)(hh, "validate the shader pack")
```

#### 12. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L130` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L225) · [Before (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L130)

```diff
-       if (void 0 !== QZ && (0, aZ.p)(QZ)) return vZ(ZZ, [], fZ);
+       if (void 0 !== Bh && (0, xh.u)(Bh)) return Hh(hh, [], bh);
```

#### 13. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L163` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L258) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L163)

```diff
-         return rZ ? null : vZ(ZZ, ZZ.EY(QZ.flat()), fZ)
+         return Zh ? null : Hh(hh, hh.uG(Bh.flat()), bh)
```

#### 14. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L172` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L267) · [Before (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L172)

```diff
-       let rZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => fZ.bY((0, GZ.storedShaderPackFiles)(ZZ), (0, pZ.shaderPackTextures)());
+       let Zh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => bh.rG((0, kh.storedShaderPackFiles)(hh), (0, Oh.shaderPackTextures)());
```

#### 15. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L174` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L269) · [Before (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L174)

```diff
-       const NZ = await CZ(fZ, rZ(), (0, sZ.shippedPresetOf)(ZZ), (0, yZ.B)());
+       const Rh = await Wh(bh, Zh(), (0, Vh.shippedPresetOf)(hh), (0, vh.E)());
```

#### 16. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L179` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L274) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L179)

```diff
-           validation: gZ ? NZ : {
+           validation: nh ? Rh : {
```

#### 17. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L198` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L293) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L198)

```diff
-   10789: (ZZ, fZ, QZ) => {
+   10820: (hh, bh, Bh) => {
```

#### 18. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L200` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L295) · [Before (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L200)

```diff
-       D: () => yZ,
+       C: () => Wh,
```

#### 19. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L205-L208` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L300-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L300-L301) · [Before (L205-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L205-L208)

```diff
-       P: () => JZ,
-       T: () => IZ,
-       X: () => NZ,
-       b: () => uZ,
+       d: () => th,
+       e: () => Xh,
```

#### 20. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L210` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L303) · [Before (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L210)

```diff
-       h: () => qZ,
+       g: () => Th,
```

#### 21. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L214` → after: `L307-L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L307-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L307-L309) · [Before (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L214)

```diff
-       q: () => bZ,
+       n: () => Zh,
+       o: () => Vh,
+       r: () => Ch,
```

#### 22. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L216` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L311) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L216)

```diff
-       u: () => sZ,
+       v: () => vh,
```

#### 23. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L266` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L361) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L266)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(hh)}`
```

#### 24. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L277` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L372) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L277)

```diff
-       return `shaderPacks/${ZZ}/${fZ}.json`
+       return `shaderPacks/${hh}/${bh}.json`
```

#### 25. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L281` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L376) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L281)

```diff
-       return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
+       return null === bh.renderId ? ih(hh, bh.baselineVersion, Bh, xh) : `${hh}/${function(hh,bh,Bh,xh){return`shaderPacks/${hh}/${bh}/${Bh}-${xh}.webp`}(bh.packId,bh.renderId,Bh,xh)}`
```

#### 26. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L285` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L380) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/200.js#L285)

```diff
-       return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
+       return `${hh}/${function(hh,bh,Bh){return`shaderPacks/baseline/${hh}/${bh}-${Bh}.webp`}(bh,Bh,xh)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/201.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/201.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9)

#### 1. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/201.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/201.js#L2)

```diff
- export const ids = [201, 209];
+ export const ids = [201];
```

#### 2. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/201.js#L4-L6) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/201.js#L4-L12)

```diff
-   10884: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       SHADER_PACK_PRESETS: () => rZ,
-       isShaderPackPreset: () => NZ,
-       loadShaderPackPreset: () => IZ,
-       shippedPresetOf: () => gZ,
-       toStoredPreset: () => CZ,
-       turnOffFailedPreset: () => vZ,
-       withCurrentPreset: () => KZ
+   55182: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       startHarnessShaderPack: () => oh
```

#### 3. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L14-L28` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/201.js#L8-L16) · [Before (L14-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/201.js#L14-L28)

```diff
-     var aZ = QZ(10837),
-       sZ = QZ(10893),
-       GZ = QZ(10897),
-       pZ = QZ(1247),
-       yZ = QZ(6268);
-     const rZ = ["low", "high", "ultra"];
- 
-     function NZ(ZZ) {
-       return rZ.includes(ZZ)
-     }
- 
-     function gZ(ZZ) {
-       return NZ(ZZ.preset) ? ZZ.preset : void 0
-     }
-     async function IZ(ZZ) {
+     var xh = Bh(10820),
+       Vh = Bh(8616),
+       kh = Bh(6322),
+       Oh = Bh(10883),
+       vh = Bh(8612),
+       Zh = Bh(42699),
+       Rh = Bh(10894),
+       nh = Bh(10905);
+     async function oh(hh, bh) {
```

#### 4. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L30-L32` → after: `L18-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L18-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/201.js#L18-L184) · [Before (L30-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/201.js#L30-L32)

```diff
-         PRESET_SOURCES: fZ
-       } = await QZ.e(338).then((() => QZ(44394)));
-       return (0, aZ.h)(fZ[ZZ])
+         stored: Bh,
+         info: oh
+       } = await async function(hh, bh) {
+         const Bh = await async function(hh) {
+           const bh = await fetch(hh);
+           if (!bh.ok) throw new Error(`Couldn't fetch the shader pack at ${hh}: HTTP ${bh.status}`);
+           const Bh = await bh.json();
+           if (!(0, xh.g)(Bh)) throw new Error(`The shader pack at ${hh} isn't a shader pack listing source`);
+           return Bh
+         }(hh);
+         if (!(0, vh.k)(Bh.apiVersion)) throw new Error(`The pack is for shader pack API version ${Bh.apiVersion}; this build runs version ${vh.e}`);
+         const Zh = {
+             manifest: {
+               apiVersion: Bh.apiVersion,
+               name: Bh.name,
+               author: Bh.author,
+ ... (151 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L37-L73` → after: `L189-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L189-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/201.js#L189-L238) · [Before (L37-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/201.js#L37-L73)

```diff
-         ...(0, sZ.toStoredShaderPack)(ZZ, fZ),
-         preset: QZ
-       }
-     }
-     async function KZ(ZZ, fZ) {
-       if (!NZ(ZZ.preset)) return ZZ;
-       const QZ = await uZ(ZZ.preset);
-       return null === QZ || qZ(ZZ, QZ) && !(0, yZ.o)(ZZ.validation) ? ZZ : await (0, sZ.replaceShaderPack)(ZZ, QZ, fZ) ? QZ : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ZZ)
-     }
-     async function vZ(ZZ) {
-       var fZ, QZ;
-       if (!NZ(ZZ.preset)) return;
-       const aZ = null !== (0, yZ.k)(ZZ),
-         rZ = aZ ? await uZ(ZZ.preset) : null,
-         gZ = await (0, GZ.c)(!0);
-       if ((null === gZ || void 0 === gZ ? void 0 : gZ.preset) !== ZZ.preset) return;
- ... (21 more removed lines; see GitHub link above)
+         headerVersion: (0, kh.pageShaderPackValidationVersion)(hh),
+         ok: 0 === bh.length,
+         errors: bh.slice(0, Zh),
+         moreErrors: Math.max(0, bh.length - Zh),
+         offInStrict: Bh.offInStrict,
+         warnings: Bh.warnings
+       }
+     }
+   },
+   10820: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       C: () => Wh,
+       F: () => nh,
+       G: () => lh,
+       I: () => oh,
+       L: () => Rh,
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L76-L197` → after: `L241-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L241-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/201.js#L241-L253) · [Before (L76-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/201.js#L76-L197)

```diff
-       const QZ = Object.keys(ZZ.files);
-       return JSON.stringify(ZZ.manifest) === JSON.stringify(fZ.manifest) && QZ.length === Object.keys(fZ.files).length && QZ.every((QZ => Object.hasOwn(fZ.files, QZ) && ZZ.files[QZ] === fZ.files[QZ]))
-     }
-   },
-   10837: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => NZ,
-       h: () => gZ
-     });
-     var aZ = QZ(8604),
-       sZ = QZ(8598),
-       GZ = QZ(6574);
-     const pZ = 33554432,
-       yZ = 1024,
-       rZ = 65536;
-     async function NZ(ZZ) {
- ... (106 more removed lines; see GitHub link above)
+       return hh.slice(0, bh).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const nh = 64,
+       oh = 512,
+       Wh = 18e5;
+ 
+     function Th(hh) {
+       const bh = hh,
+         Bh = null === bh || void 0 === bh ? void 0 : bh.files;
+       return "number" === typeof(null === bh || void 0 === bh ? void 0 : bh.apiVersion) && "string" === typeof bh.name && (null === bh.author || "string" === typeof bh.author) && (void 0 === bh.keepCircleShadows || "boolean" === typeof bh.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function Hh(hh, bh) {
```

#### 7. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L199-L201` → after: `L255-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L255-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/201.js#L255-L273) · [Before (L199-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/201.js#L199-L201)

```diff
-         manifest: NZ,
-         files: KZ
-       }
+         apiVersion: bh.apiVersion,
+         name: hh.name,
+         author: hh.ownerName,
+         description: hh.description || null,
+         keepCircleShadows: !0 === bh.keepCircleShadows
+       }
+     }
+     const th = "Bloxdhub",
+       fh = "https://bloxdhub.com/shaders";
+ 
+     function Xh(hh) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(hh)}`
+     }
+     const Kh = "Screenshot generation failed.",
+       mh = "Its screenshots couldn't be generated:";
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L205-L391` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L277-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/201.js#L277-L285) · [Before (L205-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/201.js#L205-L391)

```diff
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(ZZ)
-       } catch (QZ) {
-         throw new GZ.e("shaderPack:loadNotUtf8", {
-           path: fZ
-         }, {
-           cause: QZ
-         })
-       }
-     }
-   },
-   10893: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       forgetOwnShaderPack: () => JZ,
- ... (171 more removed lines; see GitHub link above)
+       return `shaderPacks/${hh}/${bh}.json`
+     }
+ 
+     function Ch(hh, bh, Bh, xh) {
+       return null === bh.renderId ? ih(hh, bh.baselineVersion, Bh, xh) : `${hh}/${function(hh,bh,Bh,xh){return`shaderPacks/${hh}/${bh}/${Bh}-${xh}.webp`}(bh.packId,bh.renderId,Bh,xh)}`
+     }
+ 
+     function ih(hh, bh, Bh, xh) {
+       return `${hh}/${function(hh,bh,Bh){return`shaderPacks/baseline/${hh}/${bh}-${Bh}.webp`}(bh,Bh,xh)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/202.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/202.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9)

#### 1. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/202.js#L2)

```diff
- export const ids = [202];
+ export const ids = [202, 210];
```

#### 2. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/202.js#L4)

```diff
-   10843: (ZZ, fZ, QZ) => {
+   10911: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/202.js#L6)

```diff
-       loadPageShaderPackCompiler: () => vf
+       SHADER_PACK_PRESETS: () => Zh,
+       isShaderPackPreset: () => Rh,
+       loadShaderPackPreset: () => oh,
+       shippedPresetOf: () => nh,
+       toStoredPreset: () => Wh,
+       turnOffFailedPreset: () => Hh,
+       withCurrentPreset: () => Th
```

#### 4. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L8` → after: `L14-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L14-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L14-L218) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/202.js#L8)

```diff
-     var aZ = {};
+     var xh = Bh(10877),
+       Vh = Bh(10913),
+       kh = Bh(10922),
+       Oh = Bh(1204),
+       vh = Bh(6306);
+     const Zh = ["low", "high", "ultra"];
+ 
+     function Rh(hh) {
+       return Zh.includes(hh)
+     }
+ 
+     function nh(hh) {
+       return Rh(hh.preset) ? hh.preset : void 0
+     }
+     async function oh(hh) {
+       const {
+ ... (189 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L10-L23` → after: `L220-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L220-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L220-L236) · [Before (L10-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/202.js#L10-L23)

```diff
-       i_: () => sZ,
-       bY: () => GZ,
-       default: () => TZ,
-       gfZ: () => pZ,
-       IfZ: () => yZ,
-       initSync: () => FZ,
-       XQ: () => rZ,
-       EY: () => NZ,
-       CfZ: () => gZ,
-       KfZ: () => IZ,
-       Lk: () => CZ,
-       vfZ: () => KZ,
-       GV: () => vZ,
-       ufZ: () => uZ
+       forgetOwnShaderPack: () => lh,
+       forgetShaderPackActiveHint: () => Nh,
+       isOtherApiVersion: () => Ih,
+       isShaderPackActive: () => ph,
+       loadOwnShaderPack: () => wh,
+       pageShaderPackValidationVersion: () => Jh,
+       reconcileStoredShaderPackHint: () => ah,
+       removeShaderPack: () => Qh,
+       removeShaderPackIf: () => Lh,
+       replaceShaderPack: () => Ch,
+       restoreOwnShaderPack: () => mh,
+       saveShaderPack: () => Xh,
+       shaderPackNeedsCheck: () => Sh,
+       storedPackOutcome: () => dh,
+       storedShaderPackFiles: () => Hh,
+       switchShaderPack: () => Kh,
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L25-L44` → after: `L238-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L238-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L238-L255) · [Before (L25-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/202.js#L25-L44)

```diff
-     class sZ {
-       static __wrap(ZZ) {
-         const fZ = Object.create(sZ.prototype);
-         return fZ.__wbg_ptr = ZZ, zZ.register(fZ, fZ.__wbg_ptr, fZ), fZ
-       }
-       __destroy_into_raw() {
-         const ZZ = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, zZ.unregister(this), ZZ
-       }
-       free() {
-         const ZZ = this.__destroy_into_raw();
-         DZ.jXxS(ZZ, 0)
-       }
-       get qfZ() {
-         let ZZ, fZ;
-         try {
- ... (4 more removed lines; see GitHub link above)
+     var xh = Bh(8616),
+       Vh = Bh(8612),
+       kh = Bh(34),
+       Oh = Bh(6306),
+       vh = Bh(1052),
+       Zh = Bh(6275),
+       Rh = Bh(10922),
+       nh = Bh(10894);
+     const oh = "shaderPackOwn";
+     let Wh = null;
+ 
+     function Th(hh, bh, Bh) {
+       return {
+         manifest: hh.manifest,
+         files: (0, xh.t)(hh.files),
+         validation: bh,
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L47-L131` → after: `L258-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L258-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L258-L296) · [Before (L47-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/202.js#L47-L131)

```diff
-       get features() {
-         const ZZ = DZ.Qv5o(this.__wbg_ptr);
-         var fZ = oZ(ZZ[0], ZZ[1]);
-         return DZ.NNxW(ZZ[0], 4 * ZZ[1], 4), fZ
-       }
-       get hooks() {
-         const ZZ = DZ.kTpD(this.__wbg_ptr);
-         var fZ = nZ(ZZ[0], ZZ[1]).slice();
-         return DZ.NNxW(ZZ[0], 1 * ZZ[1], 1), fZ
-       }
-       mapValidationMessage(ZZ, fZ, QZ, aZ, sZ) {
-         let GZ, pZ;
-         try {
-           const NZ = DZ.DJLo(this.__wbg_ptr, ZZ, fZ, QZ, hZ(aZ), hZ(sZ));
-           var yZ = NZ[0],
-             rZ = NZ[1];
- ... (69 more removed lines; see GitHub link above)
+     }
+ 
+     function Hh(hh) {
+       return Object.keys(hh.files).map((bh => ({
+         path: bh,
+         source: hh.files[bh]
+       })))
+     }
+     let th = Promise.resolve();
+ 
+     function fh(hh) {
+       const bh = th.then(hh);
+       return th = bh.catch((() => {})), bh
+     }
+ 
+     function Xh(hh, bh) {
+ ... (23 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L135-L137` → after: `L300-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L300-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L300-L313) · [Before (L135-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/202.js#L135-L137)

```diff
-       const ZZ = DZ.g4kc();
-       var fZ = oZ(ZZ[0], ZZ[1]);
-       return DZ.NNxW(ZZ[0], 4 * ZZ[1], 4), fZ
+       return fh((async () => {
+         await kh.c.removeItem(oh)
+       }))
+     }
+ 
+     function Ch(hh, bh, Bh) {
+       return fh((async () => JSON.stringify(await (0, Rh.e)()) === JSON.stringify(hh) && (null === bh ? (await Yh(), !0) : ih(bh, Bh))))
+     }
+     async function ih(hh, bh) {
+       const Bh = await kh.c.setItem(Rh.d, hh);
+       return Bh && gh(hh, bh), Bh
+     }
+     async function Yh() {
+       await kh.c.removeItem(Rh.d), (0, vh.j)(null)
```

#### 9. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L141-L143` → after: `L317-L381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L317-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L317-L381) · [Before (L141-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/202.js#L141-L143)

```diff
-       const ZZ = DZ.wi9s();
-       var fZ = oZ(ZZ[0], ZZ[1]);
-       return DZ.NNxW(ZZ[0], 4 * ZZ[1], 4), fZ
+       return fh(Yh)
+     }
+ 
+     function Lh(hh) {
+       return fh((async () => {
+         const bh = await (0, Rh.e)(!0);
+         return !(null === bh || !hh(bh)) && (await Yh(), !0)
+       }))
+     }
+ 
+     function ph(hh, bh) {
+       return "active" === dh(hh, bh).kind
+     }
+ 
+     function dh(hh, bh) {
+       var Bh;
+ ... (49 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L147-L766` → after: `L385-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L385-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L385-L391) · [Before (L147-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/202.js#L147-L766)

```diff
-       DZ.yawk()
-     }
- 
-     function NZ(ZZ, fZ, QZ, aZ, sZ) {
-       let GZ, pZ;
-       try {
-         const NZ = EZ(ZZ, DZ.hd2T),
-           gZ = YZ,
-           IZ = dZ(fZ, DZ.hd2T),
-           CZ = YZ,
-           KZ = EZ(QZ, DZ.hd2T),
-           vZ = YZ,
-           uZ = dZ(aZ, DZ.hd2T),
-           qZ = YZ,
-           zZ = function(ZZ, fZ) {
-             const QZ = fZ(1 * ZZ.length, 1) >>> 0;
- ... (604 more removed lines; see GitHub link above)
+       return fh((async () => {
+         (0, vh.j)(null)
+       }))
+     }
+ 
+     function gh(hh, bh) {
+       null !== hh && ph(hh, bh) && !(0, Zh.shaderPackPresetTestStopsForcing)(hh) ? (0, vh.j)(null !== (0, Oh.o)(hh) ? "builtIn" : "active") : (0, vh.j)(null)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/203.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/203.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd)

#### 1. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L2)

```diff
- export const ids = [203, 302];
+ export const ids = [203];
```

#### 2. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L4)

```diff
-   42041: (ZZ, fZ, QZ) => {
+   10883: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => GZ,
-       reportCappedWasmFailure: () => rZ,
-       reportUncappedWasmFailure: () => yZ,
-       reportWasmCrash: () => sZ,
-       reportWasmFailure: () => pZ
+       loadPageShaderPackCompiler: () => Hb
```

#### 4. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L12-L15` → after: `L8-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L8-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L8-L111) · [Before (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L12-L15)

```diff
-     var aZ = QZ(2379);
- 
-     function sZ(ZZ) {
-       (0, aZ.reportClientError)("wasm_load", ZZ.message, ZZ.code)
+     var xh = {};
+     Bh.r(xh), Bh.d(xh, {
+       ahh: () => Vh,
+       rG: () => kh,
+       default: () => yh,
+       kBh: () => Oh,
+       OBh: () => vh,
+       initSync: () => Gh,
+       MB: () => Zh,
+       uG: () => Rh,
+       vBh: () => nh,
+       ZBh: () => oh,
+       yN: () => Wh,
+       RBh: () => Th,
+       Qq: () => Hh,
+       nBh: () => th
+ ... (88 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L19-L22` → after: `L114-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L114-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L114-L131) · [Before (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L19-L22)

```diff
-     function pZ(ZZ, fZ, QZ, sZ) {
-       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, aZ.MAX_ERRORS_PER_VISIT, {
-         context: sZ
-       })
+     function kh(hh, bh, Bh, xh, kh, Oh, vh) {
+       const Zh = ah(hh, Dh.wQ2i),
+         Rh = jh,
+         nh = ah(bh, Dh.wQ2i),
+         oh = jh,
+         Wh = ah(Bh, Dh.wQ2i),
+         Th = jh,
+         Hh = Sh(xh, Dh.wQ2i),
+         th = jh,
+         fh = ah(kh, Dh.wQ2i),
+         Xh = jh,
+         Kh = ah(Oh, Dh.wQ2i),
+         mh = jh,
+         wh = ah(vh, Dh.wQ2i),
+         lh = jh,
+         Ch = Dh.cFU2(Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh, Kh, mh, wh, lh);
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L25-L28` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L134-L137) · [Before (L25-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L25-L28)

```diff
-     function yZ(ZZ, fZ, QZ, sZ) {
-       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, 1 / 0, {
-         context: sZ
-       })
+     function Oh() {
+       const hh = Dh.gXAt();
+       var bh = mh(hh[0], hh[1]);
+       return Dh.gtt1(hh[0], 4 * hh[1], 4), bh
```

#### 7. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L31-L34` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L140-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L140-L143) · [Before (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L31-L34)

```diff
-     function rZ(ZZ, fZ, QZ, sZ) {
-       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, GZ, {
-         context: sZ
-       })
+     function vh() {
+       const hh = Dh.mRhr();
+       var bh = mh(hh[0], hh[1]);
+       return Dh.gtt1(hh[0], 4 * hh[1], 4), bh
```

#### 8. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L47` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L147) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L47)

```diff
-       return pZ()('(()=>{var ZZ={d:(fZ,QZ)=>{for(var aZ in QZ)ZZ.o(QZ,aZ)&&!ZZ.o(fZ,aZ)&&Object.defineProperty(fZ,aZ,{enumerable:!0,get:QZ[aZ]})},o:(ZZ,fZ)=>Object.prototype.hasOwnProperty.call(ZZ,fZ),r:ZZ=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(Z … [truncated]
+       Dh.Xyaf()
```

#### 9. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L54-L61` → after: `L150-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L150-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L150-L173) · [Before (L54-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L54-L61)

```diff
-     function CZ() {
-       return IZ ??= (async () => (0, NZ.d)((() => (0, rZ.u)(new URL(new URL(new QZ.U(QZ(42068)).href, globalThis.location?.href).href), (0, gZ.e)("bloxd_wasm_textures", "optional")))))().catch((ZZ => {
-         throw function(ZZ, fZ) {
-           return new Error(`${ZZ}: ${fZ instanceof Error?`${fZ.name}: ${fZ.message}`:String(fZ)}`, {
-             cause: fZ
-           })
-         }((0, rZ.w)(ZZ), ZZ)
-       })), IZ
+     function Rh(hh, bh, Bh, xh, Vh) {
+       let kh, Oh;
+       try {
+         const Rh = ah(hh, Dh.wQ2i),
+           nh = jh,
+           oh = Sh(bh, Dh.wQ2i),
+           Wh = jh,
+           Th = ah(Bh, Dh.wQ2i),
+           Hh = jh,
+           th = Sh(xh, Dh.wQ2i),
+           fh = jh,
+           Xh = function(hh, bh) {
+             const Bh = bh(1 * hh.length, 1) >>> 0;
+             return ph().set(hh, Bh / 1), jh = hh.length, Bh
+           }(Vh, Dh.wQ2i),
+           Kh = jh,
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L69` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L177-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L177-L183) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L69)

```diff
-       return "undefined" === typeof WebAssembly
+       let hh, bh;
+       try {
+         const Bh = Dh.pTq3();
+         return hh = Bh[0], bh = Bh[1], ih(Bh[0], Bh[1])
+       } finally {
+         Dh.gtt1(hh, bh, 1)
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L76` → after: `L187-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L187-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L187-L196) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L76)

```diff
-       return "" === ZZ ? [] : ZZ.split("\0")
+       let bh, Bh;
+       try {
+         const kh = Dh.sUqb(hh);
+         var xh = kh[0],
+           Vh = kh[1];
+         if (kh[3]) throw xh = 0, Vh = 0, Nh(kh[2]);
+         return bh = xh, Bh = Vh, ih(xh, Vh)
+       } finally {
+         Dh.gtt1(bh, Bh, 1)
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L79-L81` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L199-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L199-L200) · [Before (L79-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L79-L81)

```diff
-     function nZ(ZZ) {
-       if ("" !== ZZ)
-         for (const fZ of ZZ.split("\n")) console.error(fZ)
+     function Wh() {
+       return Dh.lqsE() >>> 0
```

#### 13. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L84-L129` → after: `L203-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L203-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L203-L210) · [Before (L84-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L84-L129)

```diff
-     function JZ(ZZ, fZ) {
-       return async function(ZZ, fZ) {
-         const QZ = Object.keys(ZZ),
-           aZ = [],
-           sZ = new Map,
-           GZ = new Uint32Array(QZ.length);
-         for (const [pZ, yZ] of QZ.entries()) {
-           const {
-             url: fZ
-           } = ZZ[yZ];
-           sZ.has(fZ) || (sZ.set(fZ, aZ.length), aZ.push(fZ)), GZ[pZ] = sZ.get(fZ)
-         }
-         return {
-           sources: await fZ(aZ),
-           names: QZ.join("\0"),
-           sourceOfName: GZ
- ... (30 more removed lines; see GitHub link above)
+     function Th() {
+       let hh, bh;
+       try {
+         const Bh = Dh.sKL1();
+         return hh = Bh[0], bh = Bh[1], ih(Bh[0], Bh[1])
+       } finally {
+         Dh.gtt1(hh, bh, 1)
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L133-L134` → after: `L214-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L214-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L214-L227) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L133-L134)

```diff
-       const QZ = qZ.k.from(ZZ, fZ ? qZ.g.Optional : qZ.g.Error);
-       return QZ.code !== qZ.g.Fetch && QZ.code !== qZ.g.Error && (0, vZ.g)(QZ.message), QZ
+       let Bh, xh;
+       try {
+         const Oh = ah(hh, Dh.wQ2i),
+           vh = jh,
+           Zh = Sh(bh, Dh.wQ2i),
+           Rh = jh,
+           nh = Dh.tsLt(Oh, vh, Zh, Rh);
+         var Vh = nh[0],
+           kh = nh[1];
+         if (nh[3]) throw Vh = 0, kh = 0, Nh(nh[2]);
+         return Bh = Vh, xh = kh, ih(Vh, kh)
+       } finally {
+         Dh.gtt1(Bh, xh, 1)
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L138-L144` → after: `L231-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L231-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L231-L239) · [Before (L138-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L138-L144)

```diff
-       return ZZ.message ? new Error(`the texture worker failed: ${ZZ.message}`) : new qZ.k(qZ.g.Load, "the texture worker failed to start")
-     }
-     class AZ {
-       constructor(ZZ) {
-         this.worker = ZZ, this.failure = void 0, this.abandonStep = null, ZZ.addEventListener("error", (ZZ => {
-           ZZ.preventDefault(), this.failure ??= bZ(ZZ)
-         }))
+       let bh, Bh;
+       try {
+         const kh = Dh.UVrC(Kh(hh));
+         var xh = kh[0],
+           Vh = kh[1];
+         if (kh[3]) throw xh = 0, Vh = 0, Nh(kh[2]);
+         return bh = xh, Bh = Vh, ih(xh, Vh)
+       } finally {
+         Dh.gtt1(bh, Bh, 1)
```

#### 16. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L146-L185` → after: `L241-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L241-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L241-L268) · [Before (L146-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L146-L185)

```diff
-       static async generateRequired(ZZ, fZ, QZ, GZ) {
-         let pZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qZ.c,
-           rZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const NZ = function() {
-           if (uZ()) return "this browser has no WebAssembly";
-           const ZZ = (0, KZ.n)();
-           return "compile" === ZZ || "instantiate" === ZZ ? `the core wasm didn't load here (${(0,KZ.f)()})` : null
-         }();
-         if (null !== NZ) throw cZ(new qZ.k(qZ.g.Load, NZ), !1);
-         let gZ;
-         const IZ = new AbortController;
-         try {
-           gZ = new AZ(function() {
-             try {
-               return new yZ
-             } catch (ZZ) {
- ... (24 more removed lines; see GitHub link above)
+     }
+ 
+     function fh() {
+       return {
+         __proto__: null,
+         aqIK: {
+           __proto__: null,
+           IvPd: function(hh, bh) {
+             return Kh(Error(ih(hh, bh)))
+           },
+           WgG2: function(hh) {
+             return null === dh(hh)
+           },
+           GjHq: function(hh) {
+             return "string" === typeof dh(hh)
+           },
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L187-L204` → after: `L270-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L270-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L270-L273) · [Before (L187-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L187-L204)

```diff
-                 for (const KZ in ZZ) {
-                   const fZ = ZZ[KZ];
-                   pZ.push(GZ(KZ));
-                   const QZ = (fZ.transTex ? 1 : 0) | (fZ.iC ? 2 : 0) | (fZ.particlesIgnoreBlack ? 4 : 0),
-                     aZ = "string" === typeof fZ.itemTexture ? GZ(fZ.itemTexture) : 4294967295,
-                     sZ = `${QZ},${aZ}`,
-                     IZ = fZ.textureInfo,
-                     CZ = rZ.get(IZ);
-                   if ((null === CZ || void 0 === CZ ? void 0 : CZ.fields) !== sZ)
-                     if (rZ.set(IZ, {
-                         entry: gZ++,
-                         fields: sZ
-                       }), pZ.push(1, QZ, aZ), "string" === typeof IZ) pZ.push(1, GZ(IZ));
-                     else if (Array.isArray(IZ)) {
-                     pZ.push(3, IZ.length);
-                     for (const ZZ of IZ) "string" === typeof ZZ ? pZ.push(0, GZ(ZZ)) : "number" === typeof ZZ ? (pZ.push(2, yZ.length), yZ.push(ZZ)) : (pZ.push(1), NZ(ZZ, KZ))
- ... (2 more removed lines; see GitHub link above)
+                 for (; Oh < xh; Oh++) {
+                   const bh = hh.charCodeAt(Oh);
+                   if (bh > 127) break;
+                   kh[Vh + Oh] = bh
```

#### 18. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L206-L214` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L275-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L275-L278) · [Before (L206-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L206-L214)

```diff
-                 const IZ = [];
-                 for (const KZ in fZ) IZ.push(GZ(KZ), fZ[KZ]);
-                 const CZ = new Uint32Array(QZ.map(GZ));
-                 return {
-                   strings: aZ.join("\0"),
-                   blocks: new Uint32Array(pZ),
-                   numbers: new Float64Array(yZ),
-                   index: new Uint32Array(IZ),
-                   armour: CZ
+                 if (Oh !== xh) {
+                   0 !== Oh && (hh = hh.slice(Oh)), Vh = Bh(Vh, xh, xh = Oh + 3 * hh.length, 1) >>> 0;
+                   const bh = ph().subarray(Vh + Oh, Vh + xh);
+                   Oh += qh.encodeInto(hh, bh).written, Vh = Bh(Vh, xh, Oh, 1) >>> 0
```

#### 19. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L216-L255` → after: `L280-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L280-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L280-L301) · [Before (L216-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L216-L255)

```diff
-               }(ZZ, fZ, aZ.d.map(sZ.d));
-               return {
-                 inputs: GZ,
-                 sources: await JZ(QZ, IZ.signal)
-               }
-             })(),
-             [vZ, {
-               inputs: uZ,
-               sources: hZ
-             }] = await Promise.all([NZ, KZ]),
-             oZ = [uZ.blocks.buffer, uZ.numbers.buffer, uZ.index.buffer, uZ.armour.buffer, hZ.sourceOfName.buffer];
-           for (const ZZ of hZ.sources) oZ.push(ZZ.buffer);
-           const cZ = [],
-             {
-               assets: bZ,
-               layerCap: WZ,
- ... (24 more removed lines; see GitHub link above)
+                 return jh = Oh, Vh
+               }(xh, Dh.wQ2i, Dh.vWel),
+               Oh = jh;
+             Ch().setInt32(hh + 4, Oh, !0), Ch().setInt32(hh + 0, kh, !0)
+           },
+           wKye: function(hh, bh) {
+             throw new Error(ih(hh, bh))
+           },
+           uZLe: function(hh, bh) {
+             return dh(hh).charCodeAt(bh >>> 0)
+           },
+           Vfq1: function(hh, bh) {
+             console.error(ih(hh, bh))
+           },
+           xw6I: function(hh) {
+             return dh(hh).length
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L262-L336` → after: `L305-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L305-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L305-L315) · [Before (L262-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L262-L336)

```diff
-       async generateOptional() {
-         let ZZ;
-         try {
-           ZZ = await this.request({
-             type: "optional"
-           }, [])
-         } catch (fZ) {
-           throw cZ(fZ, !0)
-         } finally {
-           this.terminate()
-         }
-         return nZ(ZZ.warnings),
-           function(ZZ) {
-             let {
-               blocks: fZ,
-               counts: QZ,
- ... (59 more removed lines; see GitHub link above)
+     }
+     Symbol.dispose && (Vh.prototype[Symbol.dispose] = Vh.prototype.free);
+     const Xh = "undefined" === typeof FinalizationRegistry ? {
+       register: () => {},
+       unregister: () => {}
+     } : new FinalizationRegistry((hh => Dh.Hlti(hh, 1)));
+ 
+     function Kh(hh) {
+       Jh === Ih.length && Ih.push(Ih.length + 1);
+       const bh = Jh;
+       return Jh = Ih[bh], Ih[bh] = hh, bh
```

#### 21. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L340` → after: `L319-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L319-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L319-L323) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L340)

```diff
-       return fZ > 0 ? `${ZZ}, its module's memory ${Math.round(fZ/2**20)} MiB` : ZZ
+       hh >>>= 0;
+       const Bh = Ch(),
+         xh = [];
+       for (let Vh = hh; Vh < hh + 4 * bh; Vh += 4) xh.push(Nh(Bh.getUint32(Vh, !0)));
+       return xh
```

#### 22. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L352-L353` → after: `L326-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L326-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L326-L349) · [Before (L352-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L352-L353)

```diff
-     function GZ(ZZ) {
-       return (ZZ / sZ).toFixed(1)
+     function wh(hh, bh) {
+       return hh >>>= 0, ph().subarray(hh / 1, hh / 1 + bh)
+     }
+     let lh = null;
+ 
+     function Ch() {
+       return null !== lh && lh.buffer === Dh.memory.buffer || (lh = new DataView(Dh.memory.buffer)), lh
+     }
+ 
+     function ih(hh, bh) {
+       return function(hh, bh) {
+         sh += bh, sh >= Fh && (gh = new TextDecoder("utf-8", {
+           ignoreBOM: !0,
+           fatal: !0
+         }), gh.decode(), sh = bh);
+         return gh.decode(ph().subarray(hh, hh + bh))
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L366-L368` → after: `L353-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L353-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L353-L368) · [Before (L366-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L366-L368)

```diff
-       if (ZZ instanceof WebAssembly.RuntimeError) return !0;
-       const fZ = ZZ instanceof Error ? ZZ.stack : void 0;
-       return "string" === typeof fZ && sZ.test(fZ)
+       return Ih[hh]
+     }
+     let Ih = new Array(1024).fill(void 0);
+     Ih.push(void 0, null, !0, !1);
+     let Jh = Ih.length;
+ 
+     function Sh(hh, bh) {
+       const Bh = bh(4 * hh.length, 4) >>> 0;
+       return (null !== Qh && 0 !== Qh.byteLength || (Qh = new Uint32Array(Dh.memory.buffer)), Qh).set(hh, Bh / 4), jh = hh.length, Bh
+     }
+ 
+     function ah(hh, bh) {
+       const Bh = bh(4 * hh.length, 4) >>> 0,
+         xh = Ch();
+       for (let Vh = 0; Vh < hh.length; Vh++) xh.setUint32(Bh + 4 * Vh, Kh(hh[Vh]), !0);
+       return jh = hh.length, Bh
```

#### 24. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L373-L380` → after: `L372-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L372-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L372-L389) · [Before (L373-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L373-L380)

```diff
-       var fZ;
-       let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(ZZ instanceof Error) || !pZ.test(ZZ.message)) return {};
-       if (!("detached" in QZ)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, aZ.Q)(null === (fZ = (0, aZ.H)(QZ, "detached")) || void 0 === fZ ? void 0 : fZ.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       const bh = dh(hh);
+       return function(hh) {
+         hh < 1028 || (Ih[hh] = Jh, Jh = hh)
+       }(hh), bh
+     }
+     let gh = new TextDecoder("utf-8", {
+       ignoreBOM: !0,
+       fatal: !0
+     });
+     gh.decode();
+     const Fh = 2146435072;
+     let sh = 0;
+     const qh = new TextEncoder;
+     "encodeInto" in qh || (qh.encodeInto = function(hh, bh) {
+       const Bh = qh.encode(hh);
+       return bh.set(Bh), {
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L386-L396` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L399-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L399-L405) · [Before (L386-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L386-L396)

```diff
-       let fZ = "[object Object]";
-       try {
-         fZ = String(ZZ)
-       } catch {}
-       if ("[object Object]" !== fZ) return fZ;
-       try {
-         var QZ, aZ;
-         return null !== (QZ = null === (aZ = JSON.stringify(ZZ)) || void 0 === aZ ? void 0 : aZ.slice(0, rZ)) && void 0 !== QZ ? QZ : fZ
-       } catch {
-         return fZ
-       }
+       if (void 0 !== Dh) return Dh;
+       void 0 !== hh && (Object.getPrototypeOf(hh) === Object.prototype ? ({
+         module: hh
+       } = hh) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const bh = fh();
+       hh instanceof WebAssembly.Module || (hh = new WebAssembly.Module(hh));
+       return eh(new WebAssembly.Instance(hh, bh), hh)
```

#### 26. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L398-L406` → after: `L407-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L407-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L407-L421) · [Before (L398-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L398-L406)

```diff
-   },
-   42033: ZZ => {
-     ZZ.exports = function(ZZ, fZ, QZ, aZ) {
-       var sZ = self || window;
-       try {
-         try {
-           var GZ;
-           try {
-             GZ = new sZ.Blob([ZZ])
+     async function yh(hh) {
+       if (void 0 !== Dh) return Dh;
+       void 0 !== hh && (Object.getPrototypeOf(hh) === Object.prototype ? ({
+         module_or_path: hh
+       } = hh) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
+       const bh = fh();
+       ("string" === typeof hh || "function" === typeof Request && hh instanceof Request || "function" === typeof URL && hh instanceof URL) && (hh = fetch(hh));
+       const {
+         instance: Bh,
+         module: xh
+       } = await async function(hh, bh) {
+         if ("function" === typeof Response && hh instanceof Response) {
+           if (!hh.ok) throw new Error(`failed to fetch Wasm: ${hh.status} ${hh.statusText} fetching '${hh.url}'`);
+           if ("function" === typeof WebAssembly.instantiateStreaming) try {
+             return await WebAssembly.instantiateStreaming(hh, bh)
```

#### 27. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L408` → after: `L423-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L423-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L423-L432) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L408)

```diff
-             (GZ = new(sZ.BlobBuilder || sZ.WebKitBlobBuilder || sZ.MozBlobBuilder || sZ.MSBlobBuilder)).append(ZZ), GZ = GZ.getBlob()
+             if (! function(hh) {
+                 switch (hh) {
+                   case "basic":
+                   case "cors":
+                   case "default":
+                     return !0
+                 }
+                 return !1
+               }(hh.type) || "application/wasm" === hh.headers.get("Content-Type")) throw Bh;
+             console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Bh)
```

#### 28. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L410-L415` → after: `L434-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L434-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L434-L441) · [Before (L410-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L410-L415)

```diff
-           var pZ = sZ.URL || sZ.webkitURL,
-             yZ = pZ.createObjectURL(GZ),
-             rZ = new sZ[fZ](yZ, QZ);
-           return pZ.revokeObjectURL(yZ), rZ
-         } catch (NZ) {
-           return new sZ[fZ]("data:application/javascript,".concat(encodeURIComponent(ZZ)), QZ)
+           const xh = await hh.arrayBuffer();
+           return await WebAssembly.instantiate(xh, bh)
+         } {
+           const Bh = await WebAssembly.instantiate(hh, bh);
+           return Bh instanceof WebAssembly.Instance ? {
+             instance: Bh,
+             module: hh
+           } : Bh
```

#### 29. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L417-L419` → after: `L443-L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L443-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L443-L453) · [Before (L417-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L417-L419)

```diff
-       } catch (NZ) {
-         if (!aZ) throw Error("Inline worker is not supported");
-         return new sZ[fZ](aZ, QZ)
+       }(await hh, bh);
+       return eh(Bh, xh)
+     }
+     var Ph = Bh(4039),
+       rh = Bh(10888);
+     class Uh extends Error {
+       stage;
+       constructor(hh, bh) {
+         super((0, Ph.B)(hh, bh), {
+           cause: bh
+         }), this.name = "BloxdShaderPackWasmLoadError", this.stage = hh
```

#### 30. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L422-L434` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L456-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L456-L457) · [Before (L422-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L422-L434)

```diff
-   },
-   42068: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/bloxd_wasm_textures_bg.1aff270cd19257971095.wasm"
-   },
-   42060: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => rZ,
-       h: () => NZ,
-       i: () => gZ,
-       l: () => GZ
-     });
-     var aZ = QZ(3432);
-     let sZ = null;
+     let Ah = null,
+       Mh = null;
```

#### 31. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L437-L443` → after: `L460-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L460-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L460-L465) · [Before (L437-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L437-L443)

```diff
-       if (null === sZ) {
-         const ZZ = (0, aZ.i)((ZZ => {
-           ZZ()
-         }));
-         sZ = {
-           core: ZZ,
-           optional: ZZ
+       return Ah ? Promise.resolve(Ah) : (Mh || (Mh = async function() {
+         let hh;
+         try {
+           hh = await (0, Ph.F)(new Bh.U(Bh(10892)), (0, rh.c)("bloxd_wasm_shader_pack", "optional"))
+         } catch (bh) {
+           throw new Uh((0, Ph.L)(bh), bh)
```

#### 32. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L445` → after: `L467-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L467-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L467-L477) · [Before (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L445)

```diff
-       }
+         try {
+           await yh({
+             module_or_path: hh
+           })
+         } catch (bh) {
+           throw new Uh("instantiate", bh)
+         }
+         return Ah = xh, Ah
+       }(), Mh.then(void 0, (() => {
+         Mh = null
+       }))), Mh)
```

#### 33. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L449-L454` → after: `L482-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L482-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L482-L492) · [Before (L449-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L449-L454)

```diff
-       return (0, aZ.i)((fZ => {
-         const QZ = () => {
-           fZ()
-         };
-         (0, aZ.q)(ZZ, QZ, QZ)
-       }))
+       let [bh, Bh, xh, Vh] = hh;
+       const kh = {
+         file: bh,
+         line: Bh,
+         message: xh
+       };
+       return Vh && (kh.variants = Vh.map(uh.j)), kh
+     }
+ 
+     function bb(hh) {
+       return JSON.parse(hh).map(hb)
```

#### 34. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L458-L468` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L496-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L496-L497) · [Before (L458-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L458-L468)

```diff
-       return (0, aZ.i)(((QZ, sZ) => {
-         const GZ = () => {
-           let ZZ;
-           try {
-             ZZ = fZ()
-           } catch (GZ) {
-             return void sZ(GZ)
-           }(0, aZ.q)(ZZ, QZ, sZ)
-         };
-         (0, aZ.q)(ZZ, GZ, GZ)
-       }))
+       if (!Number.isInteger(hh) || hh < 0 || hh > 4294967295) throw new Error(`${bh} ${hh} is not a whole number from 0 to 4294967295`);
+       return hh
```

#### 35. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L472-L474` → after: `L501-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L501-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L501-L513) · [Before (L472-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L472-L474)

```diff
-       if (null === sZ) return ZZ();
-       const fZ = yZ(sZ.core, ZZ);
-       return sZ.core = pZ(fZ), fZ
+       return [hh.named.map((hh => hh.name)), Uint32Array.from(hh.named, (hh => Bb(hh.id, "Texture ID")))]
+     }
+     const Vb = new WeakMap;
+     const kb = new WeakMap,
+       Ob = new WeakSet;
+ 
+     function vb(hh, bh) {
+       if (Ob.has(hh)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+       try {
+         return bh()
+       } catch (Bh) {
+         throw Bh instanceof WebAssembly.RuntimeError && Ob.add(hh), Bh
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L478-L492` → after: `L517-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L517-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L517-L536) · [Before (L478-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L478-L492)

```diff
-       if (null === sZ) return ZZ();
-       const fZ = sZ.optional,
-         QZ = yZ((0, aZ.i)((ZZ => {
-           const QZ = () => {
-               ZZ()
-             },
-             GZ = () => {
-               (0, aZ.q)((0, aZ.i)((ZZ => {
-                 const fZ = () => {
-                   const QZ = sZ?.core;
-                   if (void 0 === QZ) return void ZZ();
-                   const GZ = () => {
-                     sZ?.core === QZ ? ZZ() : fZ()
-                   };
-                   (0, aZ.q)(QZ, GZ, GZ)
+       let bh = kb.get(hh);
+       if (!bh) {
+         let Bh, xh;
+         bh = {
+           rG: (bh, Bh) => vb(hh, (() => function(hh, bh, Bh) {
+             const xh = hh.rG(bh.map((hh => hh.path)), bh.map((hh => hh.source)), ...xb(Bh), Bh.aliases.map((hh => hh.name)), Bh.aliases.map((hh => hh.texture)), Bh.aliases.map((hh => hh.kind)));
+             let Vh = !1;
+             try {
+               const hh = xh.validationModuleCodes,
+                 bh = Array.from(xh.validationModuleKeys, ((bh, Bh) => ({
+                   key: (0, uh.j)(bh),
+                   code: hh[Bh]
+                 }))),
+                 Bh = {
+                   errors: bb(xh.oBh),
+                   offInStrict: bb(xh.WBh),
+ ... (4 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L494-L499` → after: `L538-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L538-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L538-L579) · [Before (L494-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L494-L499)

```diff
-                 fZ()
-               })), QZ, QZ)
-             };
-           (0, aZ.q)(fZ, GZ, GZ)
-         })), ZZ);
-       return sZ.optional = pZ(QZ), QZ
+               return bh.forEach(((hh, bh) => {
+                 Vb.set(hh, {
+                   pack: xh,
+                   index: bh
+                 })
+               })), Vh = bh.length > 0, Bh
+             } finally {
+               Vh || xh.free()
+             }
+           }(hh, bh, Bh))),
+           mapValidationMessage: (bh, Bh) => {
+             const xh = Vb.get(bh);
+             if (!xh) throw new Error("mapValidationMessage takes a validation module this compiler made");
+             return hb(JSON.parse(vb(hh, (() => xh.pack.mapValidationMessage(xh.index, Bh.lineNum, Bh.linePos, Bh.message, Bh.type)))))
+           },
+           uG: bh => vb(hh, (() => function(hh, bh) {
+ ... (26 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L503` → after: `L588-L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L588-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L588-L606) · [Before (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L503)

```diff
-       return null !== sZ
+       return Tb ??= async function() {
+         if ("undefined" === typeof WebAssembly) return tb("unsupported", "This browser has no WebAssembly"), null;
+         const hh = (0, ob.d)().then((() => !0), (hh => (console.error("Could not load the shader pack textures, so shader packs can't run", hh), !1)));
+         try {
+           await (0, nb.m)();
+           const bh = await async function() {
+             let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Eh;
+             return Zb(await hh())
+           }();
+           return await hh ? bh : null
+         } catch (bh) {
+           const hh = bh instanceof Error ? bh.message : String(bh);
+           return tb(Rb.b[bh instanceof Uh ? bh.stage : "instantiate"], hh), null
+         }
+       }(), Tb
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L506` → after: `L609-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L609-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L609-L612) · [Before (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L506)

```diff
-   10848: (ZZ, fZ, QZ) => {
+   10892: (hh, bh, Bh) => {
+     hh.exports = Bh.p + "static/media/bloxd_wasm_shader_pack_bg.332f561c34898a1efbd5.wasm"
+   },
+   10888: (hh, bh, Bh) => {
```

#### 40. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L508` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L614) · [Before (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L508)

```diff
-       e: () => pZ
+       c: () => Oh
```

#### 41. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L510` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L616) · [Before (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L510)

```diff
-     var aZ = QZ(3420);
+     var xh = Bh(4039);
```

#### 42. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L512-L523` → after: `L618-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L618-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L618-L629) · [Before (L512-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L512-L523)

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

#### 43. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L525` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L631) · [Before (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L525)

```diff
-     var GZ = QZ(8099);
+     var kh = Bh(8124);
```

#### 44. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L532` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L638) · [Before (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L532)

```diff
-           (0, GZ.p)(ZZ, fZ)
+           (0, kh.j)(hh, bh)
```

#### 45. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L535` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L641) · [Before (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L535)

```diff
-           (0, GZ.p)(ZZ, "reload")
+           (0, kh.j)(hh, "reload")
```

#### 46. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L538` → after: `L644-L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L644-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L644-L768) · [Before (L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/203.js#L538)

```diff
-       throw new aZ.h(`${ZZ} has no release digest, so this build refuses it`)
+       throw new xh.f(`${hh} has no release digest, so this build refuses it`)
+     }
+   },
+   10897: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => dh,
+       f: () => Ih,
+       h: () => Qh,
+       j: () => Yh
+     });
+     var xh = Bh(6322);
+     const Vh = 8,
+       kh = 3,
+       Oh = 1,
+       vh = 2,
+       Zh = 4,
+ ... (109 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/204.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/204.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1)

#### 1. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L2)

```diff
- export const ids = [204];
+ export const ids = [204, 304];
```

#### 2. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4-L7` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L4-L10) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L4-L7)

```diff
-   44566: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => yZ,
-       e: () => rZ
+   41994: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       CAPPED_COUNTS_VISIT_CAP: () => kh,
+       reportCappedWasmFailure: () => Zh,
+       reportUncappedWasmFailure: () => vh,
+       reportWasmCrash: () => Vh,
+       reportWasmFailure: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L9-L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L12) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L9-L12)

```diff
-     var aZ = QZ(42060),
-       sZ = QZ(44573),
-       GZ = QZ(6344),
-       pZ = QZ(3180);
+     var xh = Bh(2419);
```

#### 4. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L14-L15) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L14-L15)

```diff
-     function yZ() {
-       (0, pZ.l)() && (0, aZ.l)()
+     function Vh(hh) {
+       (0, xh.reportClientError)("wasm_load", hh.message, hh.code)
```

#### 5. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L18-L19` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L19-L22) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L18-L19)

```diff
-     function rZ() {
-       (0, GZ.h)() && (0, sZ.l)()
+     function Oh(hh, bh, Bh, Vh) {
+       (0, xh.reportClientError)(hh, bh, Bh, !1, xh.MAX_ERRORS_PER_VISIT, {
+         context: Vh
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L21-L36` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L24-L27) · [Before (L21-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L21-L36)

```diff
-   },
-   44594: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => NZ,
-       g: () => gZ
-     });
-     var aZ = QZ(44596),
-       sZ = QZ(44553),
-       GZ = QZ(7313),
-       pZ = QZ(1003),
-       yZ = QZ(42321),
-       rZ = QZ(44566);
-     async function NZ(ZZ, fZ) {
-       return await Promise.all([(0, GZ.k)(void 0, !0), (0, pZ.m)()]), (0, rZ.c)(), (0, rZ.e)(), (0, aZ.q)(ZZ, sZ.f, {
-         ...fZ,
-         memoryMaximumBytes: (0, yZ.k)()
+ 
+     function vh(hh, bh, Bh, Vh) {
+       (0, xh.reportClientError)(hh, bh, Bh, !1, 1 / 0, {
+         context: Vh
```

#### 7. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L39-L40` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L30-L34) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L39-L40)

```diff
-     async function gZ() {
-       return await (0, GZ.k)(void 0, !0), (0, aZ.u)((0, yZ.k)())
+ 
+     function Zh(hh, bh, Bh, Vh) {
+       (0, xh.reportClientError)(hh, bh, Bh, !1, kh, {
+         context: Vh
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L43-L58` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L37-L39) · [Before (L43-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L43-L58)

```diff
-   44559: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/bloxd_wasm_models_bg.47c415bea4ea461bbb0a.wasm"
-   },
-   44556: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/bloxd_wasm_workers_bg.05e988c4aaac3e2e8aec.wasm"
-   },
-   44596: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => zZ,
-       g: () => JZ,
-       k: () => WZ,
-       l: () => uZ,
-       o: () => bZ,
-       q: () => qZ,
-       s: () => hZ,
-       u: () => nZ
+   41988: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       WasmTextureWorker: () => Yh
```

#### 9. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L60-L76` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L41-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L41-L44) · [Before (L60-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L60-L76)

```diff
-     var aZ = QZ(3416),
-       sZ = QZ(3432),
-       GZ = QZ(42060),
-       pZ = QZ(10848),
-       yZ = QZ(8099),
-       rZ = QZ(44573);
-     let NZ = null,
-       gZ = !1;
-     const IZ = new Map,
-       CZ = new Map;
-     let KZ = null;
- 
-     function vZ(ZZ) {
-       const fZ = fZ => ZZ.filter((ZZ => IZ.get(ZZ)?.state === fZ)).length,
-         QZ = fZ("compiled");
-       return QZ > 0 && QZ === ZZ.length ? "compiled" : QZ + fZ("compiling") > 0 ? "compiling" : "none"
- ... (1 more removed lines; see GitHub link above)
+     var xh = Bh(402),
+       Vh = Bh(6689),
+       kh = Bh(41990),
+       Oh = Bh.n(kh);
```

#### 10. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L79-L87` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L47) · [Before (L79-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L79-L87)

```diff
-       return KZ ?? vZ([...IZ.keys()])
-     }
- 
-     function qZ(ZZ, fZ, QZ) {
-       if (null === NZ) NZ = cZ(ZZ, fZ, QZ?.memoryMaximumBytes);
-       else if (function(ZZ, fZ, QZ) {
-           fZ !== ZZ.build ? console.warn(`Bloxd wasm: ${fZ.name} was asked for after ${ZZ.build.name} started loading, which this thread keeps`) : QZ.name !== ZZ.workers.name && console.warn(`Bloxd wasm: ${QZ.name} was asked for workers after ${ZZ.workers.name}, which this thread … [truncated]
-         }(NZ, ZZ, fZ), NZ.recycled && null !== NZ.ZC.compiled) return NZ = oZ(NZ.build, NZ.workers, NZ.ZC.compiled, QZ?.memoryMaximumBytes ?? NZ.memoryMaximumBytes), NZ.loaded;
-       return QZ?.reloadFailedDownload && !gZ && (0, aZ.X)() && (gZ = !0, NZ = cZ(NZ.build, NZ.workers, NZ.memoryMaximumBytes)), NZ.loaded
+       return Oh()('(()=>{var hh={d:(bh,Bh)=>{for(var xh in Bh)hh.o(Bh,xh)&&!hh.o(bh,xh)&&Object.defineProperty(bh,xh,{enumerable:!0,get:Bh[xh]})},o:(hh,bh)=>Object.prototype.hasOwnProperty.call(hh,bh),r:hh=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(h … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L91` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L55-L61) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L91)

```diff
-       return null !== NZ && !NZ.recycled && null !== NZ.ZC.compiled && "ready" === (0, aZ.v)() && (0, aZ.h)() === NZ.build && "function" === typeof NZ.build.bindings.YK
+       return oh ??= (async () => (0, Rh.c)((() => (0, Zh.F)(new URL(new URL(new Bh.U(Bh(42011)).href, globalThis.location?.href).href), (0, nh.c)("bloxd_wasm_textures", "optional")))))().catch((hh => {
+         throw function(hh, bh) {
+           return new Error(`${hh}: ${bh instanceof Error?`${bh.name}: ${bh.message}`:String(bh)}`, {
+             cause: bh
+           })
+         }((0, Zh.L)(hh), hh)
+       })), oh
```

#### 12. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L95-L101` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L69) · [Before (L95-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L95-L101)

```diff
-       return !(null === NZ || !zZ()) && (NZ.build.bindings.YK(), (0, aZ.$)(), CZ.clear(), NZ = {
-         ...NZ,
-         loaded: (0, sZ.i)((ZZ => {
-           ZZ(!1)
-         })),
-         recycled: !0
-       }, !0)
+       return "undefined" === typeof WebAssembly
```

#### 13. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L104-L121` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L75-L76) · [Before (L104-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L104-L121)

```diff
-     function oZ(ZZ, fZ, QZ, sZ) {
-       const GZ = (0, aZ.C)((() => ((0, yZ.q)(), CZ.clear(), CZ.set(ZZ.name, {
-         path: "ZC",
-         ms: 0
-       }), CZ.set(fZ.name, {
-         path: "ZC",
-         ms: 0
-       }), Promise.resolve(QZ))), ZZ, sZ);
-       return {
-         build: ZZ,
-         workers: fZ,
-         memoryMaximumBytes: sZ,
-         loaded: GZ,
-         ZC: {
-           compiled: QZ
-         },
- ... (2 more removed lines; see GitHub link above)
+     function mh(hh) {
+       return "" === hh ? [] : hh.split("\0")
```

#### 14. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L125-L136` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L80-L81) · [Before (L125-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L125-L136)

```diff
-       if (null === NZ) return (0, sZ.i)((ZZ => {
-         ZZ(!1)
-       }));
-       if (!NZ.recycled && (0, aZ.V)()) {
-         const {
-           build: fZ,
-           workers: QZ,
-           ZC: aZ
-         } = NZ, sZ = ZZ ?? NZ.memoryMaximumBytes;
-         NZ = null === aZ.compiled ? cZ(fZ, QZ, sZ) : oZ(fZ, QZ, aZ.compiled, sZ)
-       }
-       return NZ.loaded
+       if ("" !== hh)
+         for (const bh of hh.split("\n")) console.error(bh)
```

#### 15. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L139-L156` → after: `L84-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L84-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L84-L117) · [Before (L139-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L139-L156)

```diff
-     function JZ(ZZ, fZ, QZ) {
-       if (null !== NZ) return (0, sZ.g)([]);
-       const aZ = ZZ.filter((ZZ => !IZ.has(ZZ.name))).map((ZZ => {
-         const aZ = new AbortController,
-           yZ = () => {
-             gZ.downloaded = !1, null !== NZ && aZ.abort()
-           },
-           gZ = {
-             compiled: (0, GZ.d)((() => (0, rZ.e)(ZZ, (0, pZ.e)(ZZ.name, "ahead"), {
-               priority: fZ,
-               GZ: aZ.signal,
-               onProgress: QZ,
-               onDownloaded: () => {
-                 gZ.downloaded = !0
-               },
-               onRefetch: yZ,
- ... (2 more removed lines; see GitHub link above)
+     function lh(hh, bh) {
+       return async function(hh, bh) {
+         const Bh = Object.keys(hh),
+           xh = [],
+           Vh = new Map,
+           kh = new Uint32Array(Bh.length);
+         for (const [Oh, vh] of Bh.entries()) {
+           const {
+             url: bh
+           } = hh[vh];
+           Vh.has(bh) || (Vh.set(bh, xh.length), xh.push(bh)), kh[Oh] = Vh.get(bh)
+         }
+         return {
+           sources: await bh(xh),
+           names: Bh.join("\0"),
+           sourceOfName: kh
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L158-L171` → after: `L119-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L119-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L119-L129) · [Before (L158-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L158-L171)

```diff
-             }))),
-             cancel: aZ,
-             downloaded: !1,
-             state: "compiling"
-           };
-         return IZ.set(ZZ.name, gZ), (0, sZ.i)((fZ => {
-           (0, sZ.q)(gZ.compiled, (() => {
-             gZ.downloaded = !0, gZ.state = "compiled", fZ()
-           }), (QZ => {
-             gZ.state = "failed", aZ.signal.aborted || console.warn(`Bloxd wasm: ${ZZ.name}'s compile ahead of the load failed: the load compiles it afresh`, QZ), fZ()
-           }))
-         }))
-       }));
-       return (0, sZ.g)(aZ)
+             })));
+             return new Map(bh)
+           } finally {
+             bh.removeEventListener("abort", xh)
+           }
+         }(hh.filter((hh => !hh.startsWith("data:"))), bh);
+         return Promise.all(hh.map((hh => {
+           var bh;
+           return (0, Kh.g)(null !== (bh = Bh.get(hh)) && void 0 !== bh ? bh : hh)
+         })))
+       }))
```

#### 17. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L174-L202` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L132-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L132-L134) · [Before (L174-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L174-L202)

```diff
-     function cZ(ZZ, fZ, QZ) {
-       KZ ??= vZ(fZ.name === ZZ.name ? [ZZ.name] : [ZZ.name, fZ.name]);
-       const GZ = {
-           compiled: null
-         },
-         pZ = (0, aZ.C)((async () => {
-           (0, yZ.q)(), CZ.clear();
-           const QZ = AZ(ZZ),
-             aZ = fZ.name === ZZ.name ? QZ : AZ(fZ);
-           for (const {
-               cancel: ZZ
-             }
-             of IZ.values()) ZZ.abort();
-           IZ.clear(), await (0, sZ.g)([QZ, aZ]);
-           const pZ = await QZ,
-             rZ = await aZ;
- ... (13 more removed lines; see GitHub link above)
+     function Ch(hh, bh) {
+       const Bh = fh.o.from(hh, bh ? fh.m.Optional : fh.m.Error);
+       return Bh.code !== fh.m.Fetch && Bh.code !== fh.m.Error && (0, Hh.c)(Bh.message), Bh
```

#### 18. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L206` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L138) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L206)

```diff
-       return CZ.get(ZZ)
+       return hh.message ? new Error(`the texture worker failed: ${hh.message}`) : new fh.o(fh.m.Load, "the texture worker failed to start")
```

#### 19. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L208-L224` → after: `L140-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L140-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L140-L312) · [Before (L208-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L208-L224)

```diff
- 
-     function AZ(ZZ) {
-       let fZ = performance.now();
-       const QZ = IZ.get(ZZ.name);
-       IZ.delete(ZZ.name);
-       const aZ = !0 === QZ?.downloaded ? QZ : void 0;
-       return void 0 !== QZ && void 0 === aZ && QZ.cancel.abort(), (0, sZ.i)(((QZ, pZ) => {
-         const yZ = (aZ, sZ) => {
-             CZ.set(ZZ.name, {
-               path: sZ,
-               ms: performance.now() - fZ
-             }), QZ(aZ)
-           },
-           rZ = () => {
-             (0, sZ.q)(SZ(ZZ, "load", {}, (() => {
-               (0, GZ.i)() && (fZ = performance.now())
- ... (1 more removed lines; see GitHub link above)
+     class Yh {
+       constructor(hh) {
+         this.worker = hh, this.failure = void 0, this.abandonStep = null, hh.addEventListener("error", (hh => {
+           hh.preventDefault(), this.failure ??= ih(hh)
+         }))
+       }
+       static async generateRequired(hh, bh, Bh, kh) {
+         let Oh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : fh.b,
+           Zh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const Rh = function() {
+           if (th()) return "this browser has no WebAssembly";
+           const hh = (0, Th.l)();
+           return "compile" === hh || "instantiate" === hh ? `the core wasm didn't load here (${(0,Th.d)()})` : null
+         }();
+         if (null !== Rh) throw Ch(new fh.o(fh.m.Load, Rh), !1);
+         let nh;
+ ... (157 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L226-L227` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L314-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L314-L315) · [Before (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L226-L227)

```diff
-                 module: fZ,
-                 path: QZ
+                 reason: Bh,
+                 stack: xh
```

#### 21. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L229-L230` → after: `L317-L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L317-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L317-L324) · [Before (L229-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L229-L230)

```diff
-               yZ(fZ, QZ)
-             }), pZ)
+               const Vh = new Error(Qh(Bh, bh));
+               void 0 !== xh && (Vh.stack = xh);
+               return Vh
+             }(Rh, Oh)) : Rh.type !== hh.type ? Vh(new Error(`the texture worker answered ${Rh.type} to ${hh.type}`)) : xh(Rh))
+           }, this.worker.onerror = hh => {
+             Zh(), Vh(ih(hh))
+           }, this.worker.onmessageerror = () => {
+             Zh(), Vh(new Error("the texture worker's answer couldn't be read"))
```

#### 22. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L232-L243` → after: `L326-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L326-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L326-L336) · [Before (L232-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L232-L243)

```diff
-         void 0 === aZ ? rZ() : (0, sZ.q)(aZ.compiled, (ZZ => {
-           yZ(ZZ, "ahead")
-         }), rZ)
-       }))
-     }
-     async function WZ(ZZ, fZ) {
-       const {
-         module: QZ
-       } = await SZ(ZZ, "optional", {
-         retries: fZ
-       });
-       return QZ
+           try {
+             this.worker.postMessage(hh, bh), vh = (0, fh.s)((() => {
+               Zh();
+               const bh = new fh.o("required" === hh.type ? `${fh.m.Stalled}${kh}` : fh.m.Optional, Qh("the texture worker stopped responding", Oh));
+               Vh(bh)
+             }))
+           } catch (Rh) {
+             Zh(), Vh(Rh)
+           }
+         }))
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L245-L249` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L338-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L338-L340) · [Before (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L245-L249)

```diff
-     async function SZ(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         aZ = arguments.length > 3 ? arguments[3] : void 0;
-       const sZ = () => (aZ?.(), (0, rZ.g)(ZZ, (0, pZ.e)(ZZ.name, fZ), QZ));
-       return await ("optional" === fZ ? (0, GZ.h)(sZ) : (0, GZ.d)(sZ))
+ 
+     function Qh(hh, bh) {
+       return bh > 0 ? `${hh}, its module's memory ${Math.round(bh/2**20)} MiB` : hh
```

#### 24. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L252` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L343) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L252)

```diff
-   44553: (ZZ, fZ, QZ) => {
+   41996: (hh, bh, Bh) => {
```

#### 25. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L257-L260` → after: `L349-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L349-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L349-L380) · [Before (L257-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L257-L260)

```diff
-     const aZ = {
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new QZ.U(QZ(44556))
+     const xh = 1024,
+       Vh = 1024 * xh;
+ 
+     function kh(hh) {
+       return (hh / Vh).toFixed(1)
+     }
+   },
+   42001: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => vh,
+       c: () => kh,
+       e: () => Rh
+     });
+     var xh = Bh(6);
+     const Vh = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L262-L266` → after: `L382-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L382-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L382-L419) · [Before (L262-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L262-L266)

```diff
-     };
-     const sZ = {
-       name: "bloxd_wasm_models",
-       url: function() {
-         return new QZ.U(QZ(44559))
+     }
+     const Zh = 500;
+ 
+     function Rh(hh) {
+       let bh = "[object Object]";
+       try {
+         bh = String(hh)
+       } catch {}
+       if ("[object Object]" !== bh) return bh;
+       try {
+         var Bh, xh;
+         return null !== (Bh = null === (xh = JSON.stringify(hh)) || void 0 === xh ? void 0 : xh.slice(0, Zh)) && void 0 !== Bh ? Bh : bh
+       } catch {
+         return bh
+       }
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L270` → after: `L423-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L423-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L423-L426) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L270)

```diff
-   42060: (ZZ, fZ, QZ) => {
+   42011: (hh, bh, Bh) => {
+     hh.exports = Bh.p + "static/media/bloxd_wasm_textures_bg.f9d66138d35e0f927900.wasm"
+   },
+   42003: (hh, bh, Bh) => {
```

#### 28. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L273-L275` → after: `L430-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L430-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L430-L431) · [Before (L273-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L273-L275)

```diff
-       h: () => NZ,
-       i: () => gZ,
-       l: () => GZ
+       f: () => nh,
+       g: () => kh
```

#### 29. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L277` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L433) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L277)

```diff
-     var aZ = QZ(3432);
+     var xh = Bh(4049);
```

#### 30. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L282` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L438) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L282)

```diff
-         const ZZ = (0, aZ.i)((ZZ => {
+         const hh = (0, xh.h)((hh => {
```

#### 31. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L293` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L449) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L293)

```diff
-       return (0, aZ.i)((fZ => {
+       return (0, xh.h)((bh => {
```

#### 32. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L297` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L453) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L297)

```diff
-         (0, aZ.q)(ZZ, QZ, QZ)
+         (0, xh.u)(hh, Bh, Bh)
```

#### 33. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L302` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L458) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L302)

```diff
-       return (0, aZ.i)(((QZ, sZ) => {
+       return (0, xh.h)(((Bh, Vh) => {
```

#### 34. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L309` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L465) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L309)

```diff
-           }(0, aZ.q)(ZZ, QZ, sZ)
+           }(0, xh.u)(hh, Bh, Vh)
```

#### 35. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L311` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L467) · [Before (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L311)

```diff
-         (0, aZ.q)(ZZ, GZ, GZ)
+         (0, xh.u)(hh, kh, kh)
```

#### 36. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L324` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L480) · [Before (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L324)

```diff
-         QZ = yZ((0, aZ.i)((ZZ => {
+         Bh = vh((0, xh.h)((hh => {
```

#### 37. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L329` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L485) · [Before (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L329)

```diff
-               (0, aZ.q)((0, aZ.i)((ZZ => {
+               (0, xh.u)((0, xh.h)((hh => {
```

#### 38. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L336` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L492) · [Before (L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L336)

```diff
-                   (0, aZ.q)(QZ, GZ, GZ)
+                   (0, xh.u)(Bh, kh, kh)
```

#### 39. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L341` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L497) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L341)

```diff
-           (0, aZ.q)(fZ, GZ, GZ)
+           (0, xh.u)(bh, kh, kh)
```

#### 40. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L350` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L506) · [Before (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L350)

```diff
-   10848: (ZZ, fZ, QZ) => {
+   10888: (hh, bh, Bh) => {
```

#### 41. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L352` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L508) · [Before (L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L352)

```diff
-       e: () => pZ
+       c: () => Oh
```

#### 42. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L354` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L510) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L354)

```diff
-     var aZ = QZ(3420);
+     var xh = Bh(4039);
```

#### 43. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L356-L367` → after: `L512-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L512-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L512-L523) · [Before (L356-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L356-L367)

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

#### 44. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L369` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L525) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L369)

```diff
-     var GZ = QZ(8099);
+     var kh = Bh(8124);
```

#### 45. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L376` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L532) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L376)

```diff
-           (0, GZ.p)(ZZ, fZ)
+           (0, kh.j)(hh, bh)
```

#### 46. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L379-L568` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L535) · [Before (L379-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L379-L568)

```diff
-           (0, GZ.p)(ZZ, "reload")
-         }
-       };
-       throw new aZ.h(`${ZZ} has no release digest, so this build refuses it`)
-     }
-   },
-   44579: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => gZ,
-       e: () => IZ,
-       f: () => NZ,
-       j: () => rZ
-     });
-     var aZ = QZ(3425),
-       sZ = QZ(3420),
-       GZ = QZ(44588);
- ... (174 more removed lines; see GitHub link above)
+           (0, kh.j)(hh, "reload")
```

#### 47. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L733-L922` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L538) · [Before (L733-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/204.js#L733-L922)

```diff
-       let eZ = !1;
-       QZ.addEventListener("abort", (() => {
-         eZ && oZ.markWorkerFailed(), LZ(new Error(`${ZZ} stalled`))
-       }), {
-         once: !0
-       }), (0, GZ.q)(CZ, (() => {}), LZ);
-       try {
-         let rZ;
-         try {
-           rZ = await fetch(ZZ, {
-             signal: QZ
-           })
-         } catch (dZ) {
-           throw new Error(`Fetching ${ZZ} failed: ${(0,aZ.h)(dZ)}`)
-         }
-         const {
- ... (174 more removed lines; see GitHub link above)
+       throw new xh.f(`${hh} has no release digest, so this build refuses it`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/205.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/205.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7)

#### 1. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L4` → after: `L4-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L4-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/205.js#L4-L456) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/205.js#L4)

```diff
-   10859: (ZZ, fZ, QZ) => {
+   44495: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => vh,
+       d: () => Zh
+     });
+     var xh = Bh(42003),
+       Vh = Bh(44504),
+       kh = Bh(6402),
+       Oh = Bh(3171);
+ 
+     function vh() {
+       (0, Oh.j)() && (0, xh.g)()
+     }
+ 
+     function Zh() {
+       (0, kh.l)() && (0, Vh.m)()
+ ... (437 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L7` → after: `L459-L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L459-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/205.js#L459-L462) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/205.js#L7)

```diff
-       shaderPackTextures: () => yZ
+       g: () => th,
+       h: () => Th,
+       l: () => Wh,
+       n: () => fh
```

#### 3. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L9-L26` → after: `L464-L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L464-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/205.js#L464-L922) · [Before (L9-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/205.js#L9-L26)

```diff
-     var aZ = QZ(8604);
-     let sZ = null,
-       GZ = null;
- 
-     function pZ() {
-       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: fZ,
-           textureNameToIndex: QZ,
-           textureAnimationData: GZ
-         } = ZZ;
-         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
-       })), GZ
-     }
- 
-     function yZ() {
- ... (2 more removed lines; see GitHub link above)
+     const xh = "bloxd-wasmDownloaded",
+       Vh = "bloxd-wasmFilled",
+       kh = 12;
+ 
+     function Oh(hh) {
+       return hh.pathname.slice(hh.pathname.lastIndexOf("/") + 1)
+     }
+ 
+     function vh(hh) {
+       try {
+         if ("undefined" === typeof localStorage) return null;
+         const bh = JSON.parse(localStorage.getItem(hh) ?? "[]");
+         return Array.isArray(bh) ? bh.filter((hh => "string" === typeof hh)) : []
+       } catch (bh) {
+         return console.warn(`Bloxd wasm: the record ${hh} could not be read: taking it as empty`, bh), null
+       }
+ ... (443 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/206.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/206.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643)

#### 1. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/206.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/206.js#L2)

```diff
- export const ids = [205, 206, 209];
+ export const ids = [206];
```

#### 2. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4-L180` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/206.js#L4) · [Before (L4-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/206.js#L4-L180)

```diff
-   10893: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       forgetOwnShaderPack: () => JZ,
-       forgetShaderPackActiveHint: () => tZ,
-       isOtherApiVersion: () => MZ,
-       isShaderPackActive: () => LZ,
-       loadOwnShaderPack: () => nZ,
-       pageShaderPackValidationVersion: () => XZ,
-       reconcileStoredShaderPackHint: () => EZ,
-       removeShaderPack: () => WZ,
-       removeShaderPackIf: () => SZ,
-       replaceShaderPack: () => cZ,
-       restoreOwnShaderPack: () => oZ,
-       saveShaderPack: () => zZ,
-       shaderPackNeedsCheck: () => dZ,
-       storedPackOutcome: () => eZ,
- ... (161 more removed lines; see GitHub link above)
+   10894: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L182` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/206.js#L6) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/206.js#L182)

```diff
-       e: () => pZ,
+       d: () => Oh,
```

#### 4. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L185` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/206.js#L9) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/206.js#L185)

```diff
-     var aZ = QZ(8604);
+     var xh = Bh(8616);
```

#### 5. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L190` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/206.js#L14) · [Before (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/206.js#L190)

```diff
-       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
+       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
```
