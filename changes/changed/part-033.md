# Changed — Bundle Modifications Report (Part 033 / 123)

- **Updated at**: `2026-12-28T01:01 JST`
- **Part**: `33 / 123` (**301** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 032](part-032.md) · [Part 034 →](part-034.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 5. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L49-L51` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/188.js#L95) · [Before (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/188.js#L49-L51)

```diff
-         }), Ut.b.get(wt, {
-           urlId: Qt
-         }).then((rt => {
+         }), fZ.getReport(QZ).then((fZ => {
```

#### 6. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L54` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/188.js#L98) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/188.js#L54)

```diff
-             profile: rt
+             view: fZ
```

#### 7. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L57` → after: `L101-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L101-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/188.js#L101-L509) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/188.js#L57)

```diff
-           console.warn("Failed to load the profile of a Match history page", rt), tt || jt({
+           ZZ || CZ({
+             status: (0, vZ.r)(fZ) ? "gone" : "failed"
+           })
+         })), () => {
+           ZZ = !0
+         }
+       }), [fZ, QZ, KZ]), (0, zZ.jsxs)("div", {
+         className: "MatchReportScreen",
+         children: ["loading" === gZ.status && (0, zZ.jsx)("div", {
+           className: "MatchReportCentred",
+           children: (0, zZ.jsx)(IZ.d, {})
+         }), "gone" === gZ.status && (0, zZ.jsx)("div", {
+           className: "MatchReportCentred SmallTextLight",
+           children: rZ("matchHistory:matchGone")
+         }), "failed" === gZ.status && (0, zZ.jsxs)("div", {
+           className: "MatchReportCentred SmallTextLight",
+ ... (393 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L63-L83` → after: `L515-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L515-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/188.js#L515-L530) · [Before (L63-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/188.js#L63-L83)

```diff
-       }), [Qt, wt, ht, Pt]);
-       const mt = "loaded" !== Ot.status || ht ? null : Ot.profile,
-         yt = null !== (tt = null === mt || void 0 === mt ? void 0 : mt.player.name) && void 0 !== tt ? tt : null,
-         Ft = null !== yt && wt.getPlayerName().toLowerCase() === yt.toLowerCase(),
-         pt = (0, kt.useMemo)((() => null === yt ? null : (0, ft.c)(wt, {
-           urlId: Qt
-         }, Ft)), [yt, Qt, wt, Ft]),
-         st = (0, Wt.k)(Xt.pathname);
-       return (0, Zt.jsxs)(it.g, {
-         title: rt("matchHistory:title"),
-         owner: null === yt || Ft ? null : yt,
-         goBack: () => {
-           const tt = (0, dt.getPreviousLocation)();
-           ht ? (0, dt.navigateToHomePage)() : null === tt || tt.startsWith("/play") ? Bt(st) : Bt(-1)
-         },
-         children: ["failed" === Ot.status && (0, Zt.jsxs)(it.c, {
- ... (5 more removed lines; see GitHub link above)
+       }), [NZ, oZ, QZ]);
+       const bZ = "loaded" === qZ.status ? qZ.page : null;
+       return (0, KZ.jsxs)("div", {
+         className: `ProfileMatchList ${fZ}`,
+         children: [(0, KZ.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: QZ
+         }), !0 === (null === bZ || void 0 === bZ ? void 0 : bZ.hidden) && (0, KZ.jsx)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: rZ.hidden
+         }), null !== bZ && !bZ.hidden && 0 === bZ.entries.length && (0, KZ.jsx)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: rZ.empty
+         }), "failed" === qZ.status && (0, KZ.jsxs)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: [uZ("matchHistory:loadFailed"), (0, KZ.jsx)(yZ.g, {
```

#### 9. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L87` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/188.js#L534) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/188.js#L87)

```diff
-             children: rt("general:tryAgain")
+             children: uZ("matchHistory:tryAgain")
```

#### 10. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L89-L104` → after: `L536-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L536-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/188.js#L536-L626) · [Before (L89-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/188.js#L89-L104)

```diff
-         }), "failed" !== Ot.status && (null === yt || null === pt) && (0, Zt.jsx)(it.c, {
-           children: (0, Zt.jsx)(Dt.c, {})
-         }), null !== yt && null !== pt && (0, Zt.jsx)(Kt.d, {
-           texts: (0, Mt.d)(rt, yt, Ft),
-           source: pt,
-           now: bt,
-           onOpen: tt => {
-             null !== yt && null !== pt && (0, Mt.g)({
-               name: yt,
-               isOwnProfile: Ft,
-               source: pt,
-               start: {
-                 kind: "match",
-                 entry: tt
-               },
-               goTo: Bt
+         }), ("loading" === qZ.status || null !== bZ && bZ.entries.length > 0) && (0, KZ.jsxs)("div", {
+           className: "MatchHistoryRows",
+           children: ["loading" === qZ.status && (0, KZ.jsx)(zZ, {
+             count: sZ.h
+           }), null === bZ || void 0 === bZ ? void 0 : bZ.entries.slice(0, sZ.h).map((ZZ => (0, KZ.jsx)(vZ, {
+             entry: ZZ,
+             now: JZ,
+             onOpen: gZ
+           }, ZZ.key)))]
+         }), null !== bZ && null !== bZ.cursor && bZ.entries.length > 0 && (0, KZ.jsx)("button", {
+           type: "button",
+           className: "ProfileMatchListSeeMore SmallTextBold",
+           onClick: IZ,
+           ...(0, pZ.getAnalyticsClickAttributes)(CZ),
+           children: uZ("matchHistory:seeMore")
+         })]
+ ... (75 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L106-L156` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L628-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/188.js#L628-L629) · [Before (L106-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/188.js#L106-L156)

```diff
-           }
-         }, `${Qt}:${String(Ft)}`)]
-       })
-     }
-   },
-   10505: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       g: () => Yt,
-       c: () => Dt
-     });
-     var kt = Bt(7762),
-       St = Bt(1452),
-       Nt = Bt(1902),
-       gt = Bt(7174),
-       Lt = Bt(1338);
- 
- ... (35 more removed lines; see GitHub link above)
+           },
+           children: NZ("matchHistory:loadMore")
```

#### 12. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L163-L167` → after: `L636-L644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L636-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/188.js#L636-L644) · [Before (L163-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/188.js#L163-L167)

```diff
-         children: rt
-       } = tt;
-       return (0, Lt.jsx)("div", {
-         className: "MatchListPageMessage",
-         children: rt
+         count: fZ
+       } = ZZ;
+       return (0, KZ.jsx)(KZ.Fragment, {
+         children: Array.from({
+           length: fZ
+         }, ((ZZ, fZ) => (0, KZ.jsx)("div", {
+           className: "MatchHistoryRow Placeholder",
+           "aria-hidden": !0
+         }, fZ)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 1. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4-L6` → after: `L4-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/189.js#L4-L179) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/189.js#L4-L6)

```diff
-   10386: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => ct,
+   10707: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       A: () => nZ,
+       B: () => SZ,
+       F: () => MZ,
+       G: () => eZ,
+       K: () => XZ,
+       M: () => oZ,
+       N: () => cZ,
+       Q: () => bZ,
+       T: () => dZ,
+       U: () => AZ,
+       c: () => hZ,
+       f: () => vZ,
+       j: () => WZ,
+       m: () => uZ,
+ ... (160 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L9-L90` → after: `L182-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L182-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/189.js#L182-L244) · [Before (L9-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/189.js#L9-L90)

```diff
-     Bt(10388);
-     var kt = Bt(69),
-       St = Bt(1452),
-       Nt = Bt(1781),
-       gt = Bt(1577),
-       Lt = Bt(1313),
-       Yt = Bt.n(Lt),
-       Dt = Bt(1902),
-       dt = Bt(1815),
-       xt = Bt(1912),
-       nt = Bt(10394),
-       Ut = Bt(10418),
-       Mt = Bt(10477),
-       it = Bt(10480),
-       Wt = Bt(1787),
-       ft = Bt(1338);
- ... (66 more removed lines; see GitHub link above)
+     var aZ = QZ(74),
+       sZ = QZ(10740),
+       GZ = QZ(10713),
+       pZ = QZ(1957),
+       yZ = QZ(10707),
+       rZ = QZ(10719);
+     const NZ = {
+       save: GZ.g,
+       remove: GZ.d
+     };
+ 
+     function gZ(ZZ) {
+       const fZ = new Error(`Social answered with no ${ZZ}`);
+       return console.error(fZ), fZ
+     }
+ 
+ ... (47 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L93-L99` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/189.js#L248-L249) · [Before (L93-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/189.js#L93-L99)

```diff
-         return nt({
-           status: "loading"
-         }), rt.getReport(Bt).then((rt => {
-           tt || nt({
-             status: "loaded",
-             view: rt
-           })
+         return IZ().then((fZ => {
+           ZZ || yZ([...CZ, ...fZ.labSavedClips(Date.now())])
```

#### 4. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L101-L103` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/189.js#L251) · [Before (L101-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/189.js#L101-L103)

```diff
-           tt || nt({
-             status: (0, Mt.p)(rt) ? "gone" : "failed"
-           })
+           console.warn("Failed to load sample saved matches", ZZ)
```

#### 5. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L107-L129` → after: `L255-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L255-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/189.js#L255-L376) · [Before (L107-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/189.js#L107-L129)

```diff
-       }), [rt, Bt, Ut]), (0, ft.jsxs)("div", {
-         className: "MatchReportScreen",
-         children: ["loading" === dt.status && (0, ft.jsx)("div", {
-           className: "MatchReportCentred",
-           children: (0, ft.jsx)(xt.c, {})
-         }), "gone" === dt.status && (0, ft.jsx)("div", {
-           className: "MatchReportCentred SmallTextLight",
-           children: Yt("matchHistory:matchGone")
-         }), "failed" === dt.status && (0, ft.jsxs)("div", {
-           className: "MatchReportCentred SmallTextLight",
-           children: [Yt("matchHistory:reportFailed"), (0, ft.jsx)(Dt.j, {
-             onClick: () => {
-               it(Ut + 1)
-             },
-             children: Yt("matchHistory:tryAgain")
-           })]
- ... (7 more removed lines; see GitHub link above)
+       }), [QZ, rZ]), QZ ? {
+         clips: pZ,
+         saver: vZ,
+         sample: QZ
+       } : {
+         clips: fZ,
+         saver: ZZ ? NZ : null,
+         sample: QZ
+       }
+     }
+   },
+   10719: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => sZ,
+       h: () => GZ
+     });
+ ... (106 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L143-L244` → after: `L382-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L382-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/189.js#L382-L389) · [Before (L143-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/189.js#L143-L244)

```diff
-         t: Wt,
-         selectedLanguage: Zt
-       } = (0, St.B)(), Xt = (0, kt.useMemo)((() => (0, Mt.g)(Bt)), [Bt]), [Qt, wt] = (0, kt.useState)(!1), [Ot, jt] = (0, kt.useState)(!1), [Pt, ct] = (0, kt.useState)(null), bt = (0, Mt.M)(Bt.key, null !== (rt = null === Nt || void 0 === Nt ? void 0 : Nt.savedKey) && void 0 !==  … [truncated]
-         dateStyle: "medium",
-         timeStyle: "short"
-       }), (0, Mt.c)(Bt.lengthMs)].join(" \xb7 "), Ct = Xt.advanced.length > 0, Vt = (0, Mt.C)(Bt), Tt = (0, Mt.t)(Bt) ? Dt.l : Dt.j, ut = tt => {
-         yt ? jt(!0) : Lt((0, Mt.E)(mt, Bt.game, null === tt ? {
-           from: "start",
-           followEntityId: (0, Mt.z)(Bt)
-         } : {
-           from: "playOfTheGame",
-           followEntityId: tt
-         }))
-       };
-       return (0, ft.jsxs)(ft.Fragment, {
-         children: [(0, ft.jsxs)("div", {
- ... (86 more removed lines; see GitHub link above)
+         saved: fZ,
+         removed: QZ,
+         version: aZ
+       } = NZ.get();
+       NZ.set({
+         saved: fZ,
+         removed: new Set(QZ).add(ZZ),
+         version: aZ + 1
```

#### 7. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L248-L359` → after: `L393-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L393-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/189.js#L393-L429) · [Before (L248-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/189.js#L248-L359)

```diff
-     function ht(tt) {
-       let {
-         saver: rt,
-         matchKey: Bt,
-         game: Nt,
-         saved: gt,
-         onNote: Lt
-       } = tt;
-       const Yt = function(tt, rt, Bt) {
-         const {
-           t: Nt
-         } = (0, St.B)(), [gt, Lt] = (0, kt.useState)(Bt ? "saved" : "idle");
-         (0, kt.useEffect)((() => {
-           Lt(Bt ? "saved" : "idle")
-         }), [Bt]);
-         const Yt = (0, Zt.d)(gt);
- ... (96 more removed lines; see GitHub link above)
+     function CZ() {
+       return function(ZZ) {
+         const [fZ, QZ] = (0, GZ.useState)((() => ZZ.get()));
+         return (0, GZ.useEffect)((() => {
+           const fZ = () => {
+             QZ((() => ZZ.get()))
+           };
+           return fZ(), ZZ.subscribe(fZ)
+         }), [ZZ]), fZ
+       }(NZ)
+     }
+   },
+   10740: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => pZ
+     });
+ ... (21 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L362-L646` → after: `L432-L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L432-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/189.js#L432-L437) · [Before (L362-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/189.js#L362-L646)

```diff
-       e: () => it
-     });
-     Bt(10388);
-     var kt = Bt(69),
-       St = Bt(10501),
-       Nt = Bt(1452),
-       gt = Bt(1938),
-       Lt = Bt(1902),
-       Yt = Bt(1313),
-       Dt = Bt.n(Yt),
-       dt = Bt(1815),
-       xt = Bt(10477),
-       nt = Bt(10480),
-       Ut = Bt(1338);
- 
-     function Mt(tt) {
- ... (269 more removed lines; see GitHub link above)
+       h: () => aZ
+     });
+     const aZ = 3,
+       sZ = 20
+   },
+   10609: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 1. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L4-L5` → after: `L4-L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L4-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/190.js#L4-L657) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/190.js#L4-L5)

```diff
-   10510: (tt, rt, Bt) => {
-     Bt.d(rt, {
+   10684: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => sZ
+     });
+     var aZ = QZ(10690);
+ 
+     function sZ() {
+       return (0, aZ.h)("Leave current game and play recording?")
+     }
+   },
+   10677: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       A: () => rZ,
+       E: () => qZ,
+       F: () => IZ,
+       G: () => yZ,
+ ... (638 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L9-L12` → after: `L661-L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L661-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/190.js#L661-L719) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/190.js#L9-L12)

```diff
-     var kt = Bt(1960),
-       St = Bt(10477),
-       Nt = Bt(10488),
-       gt = Bt(10480);
+     let aZ = "/";
+ 
+     function sZ(ZZ) {
+       aZ = ZZ
+     }
+ 
+     function GZ() {
+       return aZ
+     }
+     let pZ = !1;
+     async function yZ(ZZ, fZ) {
+       if (!pZ) {
+         pZ = !0;
+         try {
+           const [{
+             reloadBloxd: aZ
+ ... (43 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L14-L15` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/190.js#L721) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/190.js#L14-L15)

```diff
-       save: gt.k,
-       remove: gt.g
+       reason: "matchNotKept"
```

#### 4. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L19-L347` → after: `L725-L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L725-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/190.js#L725-L741) · [Before (L19-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/190.js#L19-L347)

```diff
-       const rt = new Error(`Social answered with no ${tt}`);
-       return console.error(rt), rt
-     }
- 
-     function Dt(tt, rt, Bt) {
-       return {
-         async getPage(Bt, Nt) {
-           const gt = await kt.e.getMatchHistory(tt, rt, Bt, Nt);
-           if (!(0, St.k)(gt)) throw Yt("match history page");
-           return gt
-         },
-         async getReport(Nt) {
-           const gt = await kt.e.getMatchReport(tt, Nt, Bt ? null : rt);
-           if (!(0, St.q)(gt)) throw Yt("match report");
-           return gt
-         },
- ... (313 more removed lines; see GitHub link above)
+       return "object" === typeof ZZ && null !== ZZ && ZZ.reason === aZ.reason
+     }
+     const GZ = "replays/m/",
+       pZ = 7776e6,
+       yZ = "A-Za-z0-9_",
+       rZ = new RegExp(`^${GZ.replace(/\//g,"\\/")}\\d{8}\\/[${yZ}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+ 
+     function NZ(ZZ) {
+       return "string" === typeof ZZ && rZ.test(ZZ)
+     }
+     const gZ = /^[0-9A-Za-z_-]{1,24}$/;
+     const IZ = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
+     new RegExp(`(${rZ.source})|(${IZ.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
+ 
+     function CZ(ZZ) {
+       return NZ(ZZ) || function(ZZ) {
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L350-L359` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/190.js#L744) · [Before (L350-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/190.js#L350-L359)

```diff
-   },
-   10501: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => St,
-       f: () => kt
-     });
-     const kt = 3,
-       St = 20
-   },
-   10388: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/191.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/191.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f)

#### 1. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L2)

```diff
- export const ids = [191];
+ export const ids = [191, 192];
```

#### 2. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L4)

```diff
-   10465: (tt, rt, Bt) => {
+   10764: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L6)

```diff
-       b: () => St
+       d: () => sZ
```

#### 4. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L8)

```diff
-     var kt = Bt(10469);
+     var aZ = QZ(1395);
```

#### 5. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L10-L11` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L10-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L10-L24) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L10-L11)

```diff
-     function St() {
-       return (0, kt.g)("Leave current game and play recording?")
+     function sZ(ZZ) {
+       let {
+         href: fZ,
+         children: QZ
+       } = ZZ;
+       return (0, aZ.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: fZ,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [QZ, " ", (0, aZ.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L14` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L27) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L14)

```diff
-   10456: (tt, rt, Bt) => {
+   10757: (ZZ, fZ, QZ) => {
```

#### 7. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L16-L18` → after: `L29-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L29-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L29-L32) · [Before (L16-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L16-L18)

```diff
-       C: () => xt,
-       E: () => Lt,
-       d: () => St,
+       WorldCodeAiChatGptNotice: () => KZ,
+       WorldCodeAiDeepSeekNotice: () => CZ,
+       WorldCodeAiMistralNotice: () => IZ,
+       b: () => pZ,
```

#### 8. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L22-L29` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L36) · [Before (L22-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L22-L29)

```diff
-       k: () => Dt,
-       l: () => dt,
-       p: () => nt,
-       t: () => Mt,
-       v: () => it,
-       w: () => Ut,
-       x: () => Yt,
-       z: () => Wt
+       n: () => yZ
```

#### 9. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L31-L32` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L38-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L38-L45) · [Before (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L31-L32)

```diff
-     const kt = [1, 2, 4, 8, 16, 32, 64],
-       St = 5;
+     var aZ = QZ(1509),
+       sZ = QZ(10764),
+       GZ = QZ(1395);
+     const pZ = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       yZ = "https://openai.com/policies/terms-of-use/",
+       rZ = "https://openai.com/policies/privacy-policy/",
+       NZ = "https://openai.com/enterprise-privacy/",
+       gZ = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 10. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L34-L51` → after: `L47-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L47-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L47-L59) · [Before (L34-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L34-L51)

```diff
-     function Nt(tt, rt) {
-       return Math.max(0, Math.min(tt, rt))
-     }
- 
-     function gt(tt) {
-       const rt = tt.maxTick + 1,
-         Bt = Math.max(1, Math.ceil(rt / tt.zoomLevel)),
-         kt = Math.floor(Bt / 2);
-       let St = tt.centerTick - kt;
-       St = Math.max(0, Math.min(St, tt.maxTick - Bt + 1));
-       return {
-         viewStart: St,
-         viewEnd: Math.min(tt.maxTick, St + Bt - 1)
-       }
-     }
- 
- ... (2 more removed lines; see GitHub link above)
+     function IZ() {
+       const {
+         t: ZZ
+       } = (0, aZ.J)();
+       return (0, GZ.jsxs)(GZ.Fragment, {
+         children: [ZZ("aiHelperSafetyCheck:notice"), " ", (0, GZ.jsx)(sZ.d, {
+           href: NZ,
+           children: ZZ("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, GZ.jsx)(sZ.d, {
+           href: gZ,
+           children: ZZ("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L54-L56` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L62-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L62-L71) · [Before (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L54-L56)

```diff
-     function Yt(tt, rt, Bt) {
-       const kt = Bt - rt;
-       return Math.round(rt + tt / 100 * kt)
+     function CZ() {
+       const {
+         t: ZZ
+       } = (0, aZ.J)();
+       return (0, GZ.jsxs)(GZ.Fragment, {
+         children: [ZZ("superBotXd:deepSeekNotice"), " ", (0, GZ.jsx)(sZ.d, {
+           href: pZ,
+           children: ZZ("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L59-L63` → after: `L74-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L74-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L74-L86) · [Before (L59-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L59-L63)

```diff
-     function Dt(tt, rt) {
-       const Bt = Math.floor(tt / rt / 60),
-         kt = Math.floor(tt / rt % 60),
-         St = tt % rt;
-       return `${Bt.toString().padStart(2,"0")}:${kt.toString().padStart(2,"0")}:${St.toString().padStart(2,"0")}`
+     function KZ() {
+       const {
+         t: ZZ
+       } = (0, aZ.J)();
+       return (0, GZ.jsxs)(GZ.Fragment, {
+         children: [ZZ("aiHelperChatGpt:notice"), " ", (0, GZ.jsx)(sZ.d, {
+           href: yZ,
+           children: ZZ("aiHelperChatGpt:terms")
+         }), " ", (0, GZ.jsx)(sZ.d, {
+           href: rZ,
+           children: ZZ("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L67-L87` → after: `L108-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L108-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L108-L223) · [Before (L67-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L67-L87)

```diff
-       return Number.isInteger(tt) || kt.includes(tt) ? `${Math.round(tt)}\xd7` : `${tt.toFixed(1)}\xd7`
-     }
- 
-     function xt(tt, rt) {
-       const Bt = kt.indexOf(tt);
-       if (-1 !== Bt) return "in" === rt ? kt[Math.min(Bt + 1, kt.length - 1)] : kt[Math.max(Bt - 1, 0)];
-       if ("in" === rt) {
-         for (const rt of kt)
-           if (rt >= tt) return rt;
-         return tt
-       }
-       for (let St = kt.length - 1; St >= 0; St--)
-         if (kt[St] <= tt) return kt[St];
-       return kt[0]
-     }
- 
- ... (5 more removed lines; see GitHub link above)
+       let {
+         allowsPersonalizedAds: fZ
+       } = ZZ;
+       return (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, uZ.jsx)("h2", {
+           children: "4. Cookies and Tracking Technologies"
+         }), (0, uZ.jsx)("h3", {
+           children: "4.1 What Are Cookies?"
+         }), (0, uZ.jsx)("p", {
+           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
+         }), (0, uZ.jsx)("h3", {
+           children: "4.2 Types of Cookies We Use"
+         }), (0, uZ.jsx)("p", {
+           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
+         }), (0, uZ.jsxs)("table", {
+           children: [(0, uZ.jsxs)("tr", {
+ ... (100 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L90-L91` → after: `L226-L585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L226-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L226-L585) · [Before (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L90-L91)

```diff
-     function Ut(tt, rt) {
-       return rt <= 0 ? 0 : tt / rt * 100
+     function zZ(ZZ) {
+       let {
+         allowsPersonalizedAds: fZ
+       } = ZZ;
+       return (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, uZ.jsx)("h2", {
+           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
+         }), (0, uZ.jsx)("h3", {
+           children: "2.1 Visitors"
+         }), (0, uZ.jsx)("h4", {
+           children: "2.1.1 Data Collection and Usage"
+         }), (0, uZ.jsxs)("p", {
+           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
+         }), (0, uZ.jsxs)("table", {
+           children: [(0, uZ.jsxs)("tr", {
+             children: [(0, uZ.jsx)("td", {
+ ... (344 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L94-L98` → after: `L589-L1091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L589-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L589-L1091) · [Before (L94-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L94-L98)

```diff
-     function Mt(tt, rt, Bt) {
-       const kt = [];
-       let St = Math.ceil(tt / Bt) * Bt;
-       for (; St <= rt;) kt.push(St), St += Bt;
-       return kt
+     function oZ(ZZ) {
+       let {
+         allowsPersonalizedAds: fZ
+       } = ZZ;
+       const QZ = fZ ? ", personalized with your consent" : "";
+       return (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, uZ.jsx)("h3", {
+           children: "3.3 Service Providers"
+         }), (0, uZ.jsx)("p", {
+           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
+         }), (0, uZ.jsx)("h4", {
+           children: "Hosting and Data Storage"
+         }), (0, uZ.jsxs)("table", {
+           children: [(0, uZ.jsxs)("tr", {
+             children: [(0, uZ.jsx)("td", {
+               children: (0, uZ.jsx)("p", {
+ ... (487 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L102` → after: `L1532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L1532) · [Before (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L102)

```diff
-       return null !== tt && null !== rt && tt.inTick === rt.inTick && tt.outTick === rt.outTick
+       return ZZ.replace(/^the /, "").localeCompare(fZ.replace(/^the /, ""))
```

#### 17. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L104-L120` → after: `L1534-L1535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1534-L1535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L1534-L1535) · [Before (L104-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L104-L120)

```diff
- 
-     function Wt(tt, rt, Bt, kt) {
-       const St = null !== Bt && (tt < Bt.inTick || tt > Bt.outTick),
-         Nt = it(Bt, kt);
-       return {
-         kn: Math.max(0, tt - 3 * rt),
-         clearMark: St && Nt,
-         pastMark: St && !Nt
-       }
-     }
-   },
-   10444: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => Ut,
-       f: () => it,
-       j: () => Mt,
- ... (1 more removed lines; see GitHub link above)
+     const bZ = new Intl.ListFormat("en-GB", {
+       type: "conjunction"
```

#### 18. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L366-L396` → after: `L1539-L1558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1539-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L1539-L1558) · [Before (L366-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L366-L396)

```diff
-       return nt
-     }
-     async function Mt(tt, rt) {
-       var Bt;
-       const kt = nt;
-       nt = void 0 !== rt.matchKey;
-       const St = null !== (Bt = rt.followEntityId) && void 0 !== Bt ? Bt : null;
-       try {
-         await xt.open(tt, (() => (0, Nt.d)().open(tt, rt)), null === St ? null : {
-           Fk: St,
-           whole: !0 === rt.fromStart
-         })
-       } catch (gt) {
-         throw nt = kt, gt
-       }
-     }
- ... (15 more removed lines; see GitHub link above)
+       const {
+         countries: ZZ,
+         subdivisions: fZ
+       } = function(ZZ) {
+         const fZ = [],
+           QZ = [];
+         for (const [aZ, sZ] of Object.entries(nZ))
+           if ("bySubdivision" === sZ.status) {
+             const fZ = Object.entries(JZ).filter((fZ => {
+               let [QZ, sZ] = fZ;
+               return QZ.startsWith(`${aZ}-`) && ZZ(sZ)
+             })).map((ZZ => {
+               let [, fZ] = ZZ;
+               return fZ.name
+             }));
+             fZ.length > 0 && QZ.push({
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L398-L413` → after: `L1560-L1561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1560-L1561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L1560-L1561) · [Before (L398-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L398-L413)

```diff
-             me: rt.Fk
-           } : tt
-         }(St, gt, rt, Nt)), [St, gt, rt, Nt]),
-         nt = xt.scopeFor(tt),
-         Ut = null === Dt || null === Dt.me ? "all" : null !== nt && void 0 !== nt ? nt : Dt.ownRecording ? "me" : "all",
-         Mt = (0, kt.useMemo)((() => null === Dt ? [] : function(tt, rt) {
-           const Bt = new Yt(tt, null === tt.me ? "all" : rt);
-           return tt.moments.filter((tt => Bt.shows(tt))).map((tt => Bt.marker(tt)))
-         }(Dt, Ut)), [Dt, Ut]),
-         it = (0, kt.useCallback)((rt => {
-           null !== tt && xt.chooseScope(tt, rt)
-         }), [tt]);
-       return (0, kt.useMemo)((() => {
-         if (null === Dt || 0 === Dt.moments.length) return null;
-         const tt = null === Dt.me ? null : Dt.ownRecording ? "Me" : Dt.names.get(Dt.me) || Lt,
-           rt = Dt.ownRecording ? null : Nt;
+             status: sZ.status
+           }) && fZ.push(sZ.name);
```

#### 20. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L415-L419` → after: `L1563-L1564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1563-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L1563-L1564) · [Before (L415-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L415-L419)

```diff
-           markers: Mt,
-           followed: tt,
-           scope: Ut,
-           onScopeChange: it,
-           gameMark: rt
+           countries: fZ.sort(cZ),
+           subdivisions: QZ.sort(((ZZ, fZ) => cZ(ZZ.country, fZ.country)))
```

#### 21. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L421-L451` → after: `L1566-L1568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1566-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L1566-L1568) · [Before (L421-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L421-L451)

```diff
-       }), [Dt, Mt, it, Nt, Ut])
-     }
-   },
-   10418: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => Xt,
-       e: () => Mt,
-       f: () => it,
-       h: () => Wt
-     });
-     var kt = Bt(2571),
-       St = Bt(2600),
-       Nt = Bt(10426),
-       gt = Bt(10429),
-       Lt = Bt(6732),
-       Yt = Bt(10444),
- ... (15 more removed lines; see GitHub link above)
+       }((ZZ => {
+         let {
+           status: fZ
```

#### 22. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L453-L460` → after: `L1570-L1583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1570-L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L1570-L1583) · [Before (L453-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L453-L460)

```diff
-       await Zt(null === kt ? Bt : {
-         bytes: Bt.bytes,
-         source: {
-           ...Bt.source,
-           followEntityId: kt
-         }
-       }, {
-         fromStart: "start" === rt.from
+         return "off" === fZ
+       }));
+       return (0, uZ.jsxs)("ul", {
+         children: [(0, uZ.jsxs)("li", {
+           children: ["Countries and territories: ", bZ.format(ZZ), "."]
+         }), fZ.map((ZZ => {
+           let {
+             country: fZ,
+             names: QZ
+           } = ZZ;
+           return (0, uZ.jsxs)("li", {
+             children: ["In ", fZ, ": ", bZ.format(QZ), "."]
+           }, fZ)
+         }))]
```

#### 23. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L507-L564` → after: `L1588-L1621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1588-L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L1588-L1621) · [Before (L507-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L507-L564)

```diff
-       const {
-         websocketUrl: tt,
-         replay: rt
-       } = kt.gameBridge.latest("connectedGame");
-       return null !== tt && !rt
-     }
-     async function Zt(tt, rt) {
-       let {
-         fromStart: Bt
-       } = rt;
-       await Qt({
-         bytes: tt.bytes,
-         source: Bt ? {
-           ...tt.source,
-           fromStart: Bt
-         } : tt.source
- ... (42 more removed lines; see GitHub link above)
+       return (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, uZ.jsx)("h3", {
+           id: "session-recordings",
+           children: "2.5 Session Recordings"
+         }), (0, uZ.jsx)("p", {
+           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
+         }), (0, uZ.jsx)("p", {
+           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
+         }), (0, uZ.jsx)("p", {
+           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
+         }), (0, uZ.jsx)("p", {
+           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
+         }), (0, uZ.jsx)("p", {
+           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
+         }), (0, uZ.jsx)("p", {
+           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
+ ... (18 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L568-L590` → after: `L1625-L1633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1625-L1633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L1625-L1633) · [Before (L568-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L568-L590)

```diff
-       const tt = gt.currentUrl.getSearchParam(gt.MATCH_REPLAY_PARAM);
-       return null === tt ? null : (gt.currentUrl.removeSearchParam(gt.MATCH_REPLAY_PARAM), function(tt) {
-         const rt = tt.includes(dt),
-           Bt = rt ? dt : Dt,
-           St = tt.indexOf(Bt),
-           Nt = St < 0 ? tt : tt.slice(0, St);
-         if (!(0, kt.g)(Nt)) return null;
-         if (St < 0) return {
-           key: Nt,
-           start: {
-             from: "start",
-             followEntityId: null
-           }
-         };
-         const gt = tt.slice(St + Bt.length);
-         return "" === gt || gt.startsWith("~") ? {
- ... (7 more removed lines; see GitHub link above)
+       return (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, uZ.jsx)("h3", {
+           children: "2.6 Our Staff Analytics Tool"
+         }), (0, uZ.jsx)("p", {
+           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
+         }), (0, uZ.jsx)("p", {
+           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
+         })]
+       })
```

#### 25. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L594` → after: `L1639-L1718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1639-L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L1639-L1718) · [Before (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L594)

```diff
-       return gt.currentUrl.getSearchParam(gt.MATCH_REPLAY_PARAM)
+       return (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, uZ.jsx)("h2", {
+           children: "8. Your Rights"
+         }), (0, uZ.jsx)("h3", {
+           children: "8.1 Your Choices and Control"
+         }), (0, uZ.jsx)("p", {
+           children: "As a user of Bloxd.io, you have the right to:"
+         }), (0, uZ.jsxs)("ul", {
+           children: [(0, uZ.jsx)("li", {
+             children: "Access Your Data: Request a copy of the personal information we hold about you."
+           }), (0, uZ.jsx)("li", {
+             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
+           }), (0, uZ.jsx)("li", {
+             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
+           }), (0, uZ.jsx)("li", {
+             children: "Limit Data Collection: Request that we limit the collection or use of your data."
+ ... (64 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L598-L620` → after: `L1722-L1761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1722-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L1722-L1761) · [Before (L598-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L598-L620)

```diff
-       let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ut();
-       if (null === rt) return tt;
-       const Bt = new URL(tt, window.location.origin);
-       return Bt.searchParams.set(gt.MATCH_REPLAY_PARAM, rt), Bt.pathname + Bt.search + Bt.hash
-     }
-     async function it(tt) {
-       (0, Yt.h)(Yt.c.matchDownloading);
-       try {
-         return {
-           bytes: await Nt.e.getMatchReplay(await Lt.userContextManager.getCurrentUserContext(), tt),
-           source: {
-             fileName: tt.slice(tt.lastIndexOf("/") + 1),
-             matchKey: tt
-           }
-         }
-       } catch (rt) {
- ... (7 more removed lines; see GitHub link above)
+       let {
+         section: fZ
+       } = ZZ;
+       return (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, uZ.jsxs)("h3", {
+           children: [fZ, " The AI Helper in the Code Editor"]
+         }), (0, uZ.jsx)("p", {
+           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
+         }), (0, uZ.jsxs)("ul", {
+           children: [(0, uZ.jsxs)("li", {
+             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
+               href: hZ.g,
+               children: "business privacy terms"
+             }), " say."]
+           }), (0, uZ.jsx)("li", {
+             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
+ ... (24 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L632` → after: `L1765-L1853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1765-L1853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L1765-L1853) · [Before (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L632)

```diff
-       kt = tt
+       let {
+         section: fZ
+       } = ZZ;
+       return (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, uZ.jsx)("h4", {
+           children: "AI Helper"
+         }), (0, uZ.jsxs)("table", {
+           children: [(0, uZ.jsxs)("tr", {
+             children: [(0, uZ.jsx)("td", {
+               children: (0, uZ.jsx)("p", {
+                 children: "Service Provider"
+               })
+             }), (0, uZ.jsx)("td", {
+               children: (0, uZ.jsx)("p", {
+                 children: "What They Collect"
+               })
+ ... (73 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L636-L693` → after: `L1857-L2025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1857-L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L1857-L2025) · [Before (L636-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L636-L693)

```diff
-       return kt
-     }
-     let gt = !1;
-     async function Lt(tt, rt) {
-       if (!gt) {
-         gt = !0;
-         try {
-           const [{
-             reloadBloxd: kt
-           }, {
-             NotificationProvider: St
-           }] = await Promise.all([Promise.resolve().then((() => Bt(2320))), Promise.resolve().then((() => Bt(1781)))]);
-           if (!tt || !0 === await St.showPromptPopup({
-               title: "Unsaved changes",
-               subtitle: "Exit and lose your unsaved changes?",
-               confirmText: "Exit",
- ... (42 more removed lines; see GitHub link above)
+       const {
+         t: ZZ
+       } = (0, GZ.J)(), fZ = !(0, yZ.shouldUseUkPrivacyPolicy)(), QZ = KZ.e ? "2.7" : "2.5";
+       return (0, uZ.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, uZ.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: ZZ("homePage:privacyPolicy")
+         }), (0, uZ.jsx)("p", {
+           children: (0, uZ.jsxs)("em", {
+             children: ["Last updated: ", CZ.i.toLocaleDateString()]
+           })
+         }), (0, uZ.jsx)("p", {
+           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
+         }), (0, uZ.jsx)("h2", {
+           children: "1. Who We Are"
+ ... (153 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L700-L701` → after: `L2028-L2045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2028-L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L2028-L2045) · [Before (L700-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L700-L701)

```diff
-     function Dt(tt) {
-       return "string" === typeof tt && Yt.test(tt)
+     function tZ() {
+       const {
+         adMobPrivacyOptionsRequired: ZZ
+       } = (0, gZ.p)(["adMobPrivacyOptionsRequired"]);
+       if (!ZZ) return null;
+       return (0, uZ.jsx)(rZ.d, {
+         className: "PrivacyChoicesButton",
+         onClick: () => {
+           (async () => {
+             try {
+               await IZ.appBridge.request("ads.showPrivacyOptions", {})
+             } catch (ZZ) {
+               console.error("Failed to open AdMob privacy options:", ZZ)
+             }
+           })()
+         },
+ ... (2 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L707-L710` → after: `L2048-L2065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2048-L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/191.js#L2048-L2065) · [Before (L707-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/191.js#L707-L710)

```diff
-     function nt(tt) {
-       return Dt(tt) || function(tt) {
-         return "string" === typeof tt && xt.test(tt)
-       }(tt)
+     function iZ() {
+       return (0, sZ.useEffect)((() => {
+         const ZZ = window.location.hash.slice(1);
+         var fZ;
+         "" !== ZZ && (null === (fZ = document.getElementById(ZZ)) || void 0 === fZ || fZ.scrollIntoView())
+       }), []), (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, pZ.isDiscordClient)() && (0, uZ.jsx)(uZ.Fragment, {
+           children: (0, uZ.jsx)(rZ.d, {
+             className: "PrivacyChoicesButton",
+             onClick: () => {
+               (0, NZ.o)()
+             },
+             children: "Adjust Discord Privacy Choices"
+           })
+         }), (0, uZ.jsx)(tZ, {}), (0, uZ.jsx)(vZ.e, {
+           className: "PrivacyPolicyLinks"
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/192.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/192.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4)

#### 1. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/192.js#L4-L13) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/192.js#L4-L6)

```diff
-   13343: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       default: () => Vr
+   10757: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       WorldCodeAiChatGptNotice: () => KZ,
+       WorldCodeAiDeepSeekNotice: () => CZ,
+       WorldCodeAiMistralNotice: () => IZ,
+       b: () => pZ,
+       f: () => gZ,
+       g: () => NZ,
+       j: () => rZ,
+       n: () => yZ
```

#### 2. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L8-L32` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L15-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/192.js#L15-L22) · [Before (L8-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/192.js#L8-L32)

```diff
-     var kt = Bt(1989),
-       St = Bt(13),
-       Nt = Bt(7393),
-       gt = Bt(69),
-       Lt = Bt(1895);
-     var Yt = Bt(2571),
-       Dt = Bt(1977),
-       dt = Bt(1781),
-       xt = Bt(1452),
-       nt = Bt(13351),
-       Ut = Bt(13353),
-       Mt = Bt(13358),
-       it = Bt(3063),
-       Wt = Bt(459),
-       ft = Bt(1375),
-       Kt = Bt(1446),
- ... (9 more removed lines; see GitHub link above)
+     var aZ = QZ(1509),
+       sZ = QZ(10764),
+       GZ = QZ(1395);
+     const pZ = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       yZ = "https://openai.com/policies/terms-of-use/",
+       rZ = "https://openai.com/policies/privacy-policy/",
+       NZ = "https://openai.com/enterprise-privacy/",
+       gZ = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 3. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L80-L101` → after: `L27-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L27-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/192.js#L27-L35) · [Before (L80-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/192.js#L80-L101)

```diff
-       } = (0, xt.B)();
-       return It(), (0, vt.jsx)(ot.k, {
-         icon: "download",
-         title: "customTexturePack:downloadTitle",
-         subtitle: (0, vt.jsxs)("div", {
-           className: "CustomTexturePackDownloaderSubtitleText",
-           children: [kt("customTexturePack:downloadPrompt"), (0, vt.jsx)("div", {
-             className: "CustomTexturePackDownloaderWarningText",
-             children: kt("customTexturePack:authorWarning")
-           }), (0, vt.jsx)("div", {
-             className: "CustomTexturePackDownloaderSecondaryText",
-             children: kt("customTexturePack:existingPackSaved")
-           })]
-         }),
-         confirm: {
-           text: "general:apply",
- ... (6 more removed lines; see GitHub link above)
+       } = (0, aZ.J)();
+       return (0, GZ.jsxs)(GZ.Fragment, {
+         children: [ZZ("aiHelperSafetyCheck:notice"), " ", (0, GZ.jsx)(sZ.d, {
+           href: NZ,
+           children: ZZ("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, GZ.jsx)(sZ.d, {
+           href: gZ,
+           children: ZZ("aiHelperSafetyCheck:privacyPolicy")
+         })]
```

#### 4. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L317-L607` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/192.js#L42) · [Before (L317-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/192.js#L317-L607)

```diff
-       } = (0, xt.B)(), rt = (0, Dt.useNavigatePreserveSearch)(), Bt = (0, kt.q)(), it = (0, kt.x)(), Kt = (0, gt.useRef)({
-         t: tt,
-         navigate: rt
-       });
-       Kt.current = {
-         t: tt,
-         navigate: rt
-       };
-       const ct = (0, gt.useRef)("");
-       ct.current = Bt.pathname + Bt.search;
-       const {
-         gameState: Vt,
-         clientEscMenuOptions: Jt
-       } = (0, St.j)(["gameState", "clientEscMenuOptions"]), qt = (0, gt.useRef)(null), lt = (0, gt.useRef)(!1), ot = (0, gt.useRef)(!1), [It, Gt] = (0, gt.useState)(0);
-       (0, Lt.e)(fr.e, (() => {
-         ot.current = !0, Gt((tt => tt + 1))
- ... (275 more removed lines; see GitHub link above)
+       } = (0, aZ.J)();
```

#### 5. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L609-L611` → after: `L44-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L44-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/192.js#L44-L47) · [Before (L609-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/192.js#L609-L611)

```diff
-         children: [(0, St.h)(Vt) && void 0 !== Et && (0, vt.jsx)(Et, {}), Rt.mounted && (0, vt.jsx)(Nt.InGameUi, {
-           shown: Rt.shown
-         }, Rt.key)]
+         children: [ZZ("superBotXd:deepSeekNotice"), " ", (0, GZ.jsx)(sZ.d, {
+           href: pZ,
+           children: ZZ("superBotXd:deepSeekPrivacyPolicy")
+         })]
```

#### 6. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L675-L699` → after: `L52-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L52-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/192.js#L52-L62) · [Before (L675-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/192.js#L675-L699)

```diff
-       return (0, Nt.u)(Yt.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function Zt(tt, rt, Bt, kt, St) {
-       !0 === await xt.NotificationProvider.showPromptPopup({
-         icon: rt,
-         title: Bt,
-         confirmText: kt,
-         cancelText: tt("general:cancel")
-       }).getResult() && (0, Mt.navigatePreserveSearch)((0, it.p)((0, gt.e)(St), "manage"))
-     }
-     async function Xt(tt) {
-       try {
-         return await dt.e.getGame(await nt.userContextManager.getCurrentUserContext(), tt, !0)
-       } catch (rt) {
-         return (0, dt.i)(rt) || console.error(`Failed to get game ${tt}`, rt), null
-       }
- ... (9 more removed lines; see GitHub link above)
+       const {
+         t: ZZ
+       } = (0, aZ.J)();
+       return (0, GZ.jsxs)(GZ.Fragment, {
+         children: [ZZ("aiHelperChatGpt:notice"), " ", (0, GZ.jsx)(sZ.d, {
+           href: yZ,
+           children: ZZ("aiHelperChatGpt:terms")
+         }), " ", (0, GZ.jsx)(sZ.d, {
+           href: rZ,
+           children: ZZ("aiHelperChatGpt:privacyPolicy")
+         })]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/193.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/193.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2)

#### 1. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [193, 194];
+ export const ids = [192, 193, 708];
```

#### 2. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/193.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/193.js#L4)

```diff
-   10539: (tt, rt, Bt) => {
+   10764: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/193.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/193.js#L8)

```diff
-     var kt = Bt(1338);
+     var aZ = QZ(1395);
```

#### 4. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/193.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/193.js#L27)

```diff
-   10534: (tt, rt, Bt) => {
+   10757: (ZZ, fZ, QZ) => {
```

#### 5. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/193.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/193.js#L32)

```diff
-       e: () => gt,
+       b: () => pZ,
```

#### 6. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/193.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/193.js#L34)

```diff
-       h: () => Dt,
+       g: () => NZ,
```

#### 7. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/193.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/193.js#L36)

```diff
-       k: () => Lt
+       n: () => yZ
```

#### 8. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L38-L40` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/193.js#L38-L40) · [Before (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/193.js#L38-L40)

```diff
-     var kt = Bt(1452),
-       St = Bt(10539),
-       Nt = Bt(1338);
+     var aZ = QZ(1509),
+       sZ = QZ(10764),
+       GZ = QZ(1395);
```

#### 9. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/193.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/193.js#L50)

```diff
-       } = (0, kt.B)();
+       } = (0, aZ.J)();
```

#### 10. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/193.js#L65) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/193.js#L65)

```diff
-       } = (0, kt.B)();
+       } = (0, aZ.J)();
```

#### 11. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/193.js#L77) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/193.js#L77)

```diff
-       } = (0, kt.B)();
+       } = (0, aZ.J)();
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/194.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/194.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27)

#### 1. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L13` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/194.js#L4-L6) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/194.js#L4-L13)

```diff
-   10534: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       WorldCodeAiChatGptNotice: () => Ut,
-       WorldCodeAiDeepSeekNotice: () => nt,
-       WorldCodeAiMistralNotice: () => xt,
-       e: () => gt,
-       f: () => dt,
-       h: () => Dt,
-       j: () => Yt,
-       k: () => Lt
+   10769: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       default: () => GZ
```

#### 2. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L15-L22` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/194.js#L8-L9) · [Before (L15-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/194.js#L15-L22)

```diff
-     var kt = Bt(1452),
-       St = Bt(10539),
-       Nt = Bt(1338);
-     const gt = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       Lt = "https://openai.com/policies/terms-of-use/",
-       Yt = "https://openai.com/policies/privacy-policy/",
-       Dt = "https://openai.com/enterprise-privacy/",
-       dt = "https://legal.mistral.ai/terms/privacy-policy";
+     var aZ = QZ(1509),
+       sZ = QZ(1395);
```

#### 3. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L27-L61` → after: `L14-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L14-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/194.js#L14-L244) · [Before (L27-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/194.js#L27-L61)

```diff
-       } = (0, kt.B)();
-       return (0, Nt.jsxs)(Nt.Fragment, {
-         children: [tt("aiHelperSafetyCheck:notice"), " ", (0, Nt.jsx)(St.d, {
-           href: Dt,
-           children: tt("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, Nt.jsx)(St.d, {
-           href: dt,
-           children: tt("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
-     }
- 
-     function nt() {
-       const {
-         t: tt
-       } = (0, kt.B)();
- ... (19 more removed lines; see GitHub link above)
+       } = (0, aZ.J)();
+       return (0, sZ.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, sZ.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: ZZ("homePage:termsOfService")
+         }), (0, sZ.jsx)("p", {
+           children: (0, sZ.jsx)("em", {
+             children: "Last updated: December 22, 2026"
+           })
+         }), (0, sZ.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, sZ.jsx)("h3", {
+           children: "1. General Information"
+         }), (0, sZ.jsx)("p", {
+           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
+ ... (215 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 1. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/195.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/195.js#L2)

```diff
- export const ids = [194, 195, 708];
+ export const ids = [195];
```

#### 2. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/195.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/195.js#L4-L6)

```diff
-   10539: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => St
+   10778: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       default: () => NZ
```

#### 3. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L8-L45` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/195.js#L8-L13) · [Before (L8-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/195.js#L8-L45)

```diff
-     var kt = Bt(1338);
- 
-     function St(tt) {
-       let {
-         href: rt,
-         children: Bt
-       } = tt;
-       return (0, kt.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: rt,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [Bt, " ", (0, kt.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
- ... (22 more removed lines; see GitHub link above)
+     var aZ = QZ(1923),
+       sZ = QZ(74),
+       GZ = QZ(128),
+       pZ = QZ(1979),
+       yZ = QZ(2478),
+       rZ = QZ(1395);
```

#### 4. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L48-L85` → after: `L16-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L16-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/195.js#L16-L36) · [Before (L48-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/195.js#L48-L85)

```diff
-       const {
-         t: tt
-       } = (0, kt.B)();
-       return (0, Nt.jsxs)(Nt.Fragment, {
-         children: [tt("aiHelperSafetyCheck:notice"), " ", (0, Nt.jsx)(St.d, {
-           href: Dt,
-           children: tt("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, Nt.jsx)(St.d, {
-           href: dt,
-           children: tt("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
-     }
- 
-     function nt() {
-       const {
- ... (22 more removed lines; see GitHub link above)
+       const ZZ = (0, pZ.H)();
+       return (0, sZ.useEffect)((() => {
+         const fZ = GZ.currentUrl.getSearchParam("code");
+         GZ.currentUrl.removeSearchParam("code"), null === fZ && (console.error("No authorization code found in the URL"), window.close());
+         const QZ = {
+           type: `oauth_authentication_${ZZ.providerName}`,
+           code: fZ
+         };
+         for (const ZZ of (0, yZ.f)(window.location.origin)) {
+           var aZ;
+           null === (aZ = window.opener) || void 0 === aZ || aZ.postMessage(QZ, ZZ)
+         }
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+       }), [ZZ.providerName]), (0, rZ.jsx)("div", {
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 1. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/196.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/196.js#L4)

```diff
-   10546: (tt, rt, Bt) => {
+   10780: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L8-L11` → after: `L8-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L8-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/196.js#L8-L114) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/196.js#L8-L11)

```diff
-     var kt = Bt(1452),
-       St = Bt(1338);
- 
-     function Nt() {
+     var aZ = QZ(7695),
+       sZ = QZ(74),
+       GZ = QZ(1979),
+       pZ = QZ(1360),
+       yZ = QZ.n(pZ),
+       rZ = QZ(10789),
+       NZ = QZ(1829),
+       gZ = QZ(1970),
+       IZ = QZ(7489),
+       CZ = QZ(1909),
+       KZ = QZ(5697),
+       vZ = QZ(7498),
+       uZ = QZ(2253),
+       qZ = QZ(7483),
+       zZ = QZ(1422),
+       hZ = QZ(1957),
+ ... (91 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L14` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/196.js#L117) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/196.js#L14)

```diff
-       } = (0, kt.B)();
+       } = (0, JZ.J)(), NZ = (0, MZ.j)(), gZ = Date.now(), IZ = null === fZ ? 0 : "owned" === fZ.kind ? fZ.packs.length : fZ.page.results.length;
```

#### 4. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L16-L22` → after: `L119-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L119-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/196.js#L119-L198) · [Before (L16-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/196.js#L16-L22)

```diff
-         className: "LegalText",
-         children: [(0, St.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: tt("homePage:termsOfService")
-         }), (0, St.jsx)("p", {
-           children: (0, St.jsx)("em", {
-             children: "Last updated: December 22, 2026"
+         className: yZ()("ShaderPackBrowseResults", {
+           Loading: QZ && null !== fZ
+         }),
+         children: [QZ && null === fZ && (0, LZ.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: (0, LZ.jsx)(cZ.d, {})
+         }), aZ && (0, LZ.jsxs)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: [rZ("shaderPackListing:loadFailed"), (0, LZ.jsx)(CZ.d, {
+             onClick: sZ,
+             children: rZ("general:tryAgain")
+           })]
+         }), "listing" === (null === fZ || void 0 === fZ ? void 0 : fZ.kind) && IZ > 0 && (0, LZ.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+           children: fZ.page.results.map((ZZ => (0, LZ.jsx)(eZ, {
+             pack: {
+ ... (64 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L24-L45` → after: `L200-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L200-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/196.js#L200-L338) · [Before (L24-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/196.js#L24-L45)

```diff
-         }), (0, St.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, St.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, St.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
-         }), (0, St.jsx)("h3", {
-           children: "2. Definitions"
-         }), (0, St.jsx)("p", {
-           children: (0, St.jsxs)("ul", {
-             children: [(0, St.jsx)("li", {
-               children: '"Account" means the account you create to access the Services.'
-             }), (0, St.jsx)("li", {
-               children: '"Company" refers to Bloxd LTD and its affiliates, subsidiaries, and associated entities.'
-             }), (0, St.jsx)("li", {
-               children: '"Services" includes the Bloxd.io website, our iOS and Android apps, games, content, and related services provided by us.'
- ... (6 more removed lines; see GitHub link above)
+         }))
+       }
+ 
+       function rf() {
+         const ZZ = FZ.trim() || null;
+         yf({
+           searchQuery: ZZ,
+           ...null !== ZZ && !VZ.current && (0, AZ.p)(OZ) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
+       }(0, qZ.c)(pf), (0, sZ.useEffect)((() => {
+         if (eZ) return;
+         const ZZ = ++af.current,
+           fZ = JSON.parse(sf);
+ ... (123 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L47-L97` → after: `L340-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L340-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/196.js#L340-L396) · [Before (L47-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/196.js#L47-L97)

```diff
-           })
-         }), (0, St.jsx)("h3", {
-           children: "3. Age Requirements"
-         }), (0, St.jsx)("p", {
-           children: "To use Bloxd.io, you must be at least 13 years old. If you are under 13, you need permission from a parent or guardian. By using our Services, you confirm that you meet this age or permission requirement."
-         }), (0, St.jsx)("h3", {
-           children: "4. Account Creation and Security"
-         }), (0, St.jsx)("p", {
-           children: (0, St.jsxs)("ul", {
-             children: [(0, St.jsx)("li", {
-               children: "Account Information: You agree to provide accurate and complete information when creating your account. You are responsible for keeping your account information secure and confidential."
-             }), (0, St.jsx)("li", {
-               children: "Account Security: Notify us immediately if you suspect unauthorized access to your account. We are not liable for any loss or damage arising from your failure to secure your account."
-             })]
-           })
-         }), (0, St.jsx)("h3", {
- ... (35 more removed lines; see GitHub link above)
+           }), !Cf && UZ && (0, LZ.jsxs)("div", {
+             className: "ShaderPackBrowseFeatures",
+             children: [AZ.z.map((ZZ => {
+               const fZ = (0, AZ.m)(OZ, ZZ),
+                 QZ = cZ(AZ.I[ZZ]);
+               return (0, LZ.jsx)(CZ.U, {
+                 className: yZ()("ShaderPackBrowseFeature", {
+                   Without: "without" === fZ
+                 }),
+                 active: "with" === fZ,
+                 pressed: null !== fZ,
+                 onClick: () => {
+                   VZ.current = !0, yf((0, AZ.ab)(OZ, ZZ))
+                 },
+                 children: (0, LZ.jsxs)("span", {
+                   className: "ShaderPackBrowseFeatureLabel",
+ ... (41 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L100-L159` → after: `L399-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L399-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/196.js#L399-L404) · [Before (L100-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/196.js#L100-L159)

```diff
-         }), (0, St.jsx)("h4", {
-           children: "Cheating and Unfair Play"
-         }), (0, St.jsxs)("p", {
-           children: ["You may not make, use, share, or promote any cheats, hacks, bots, scripts, or other tools that change how the game works or give players an unfair advantage.", (0, St.jsxs)("ul", {
-             children: [(0, St.jsx)("li", {
-               children: "This includes trying to bypass any form of security - including, but not limited to, protections related to client integrity or gameplay action security."
-             }), (0, St.jsx)("li", {
-               children: "It also includes trying to reverse engineer our game's code in any way, or trying to gain unauthorised access to our systems."
-             }), (0, St.jsx)("li", {
-               children: "If you do any of these things, we may suspend or ban your account, and we reserve the right to take civil and/or criminal legal action for your actions harming our game, our players, and our business."
-             }), (0, St.jsx)("li", {
-               children: "If you break these rules - like hacking, cheating, or trying to mess with our game or servers - you agree to pay us \xa325,000 for each violation. This is because it's hard to measure exactly how much damage those actions cause, and this amount is a fair  … [truncated]
-             }), (0, St.jsx)("li", {
-               children: "These rules apply to everyone, whether or not you have a game account, and even if you used a bot or other automated tool to do it."
-             })]
-           })]
- ... (44 more removed lines; see GitHub link above)
+         }), (!Cf || null !== Nf) && (0, LZ.jsx)("div", {
+           className: "ShaderPackBrowseScenes",
+           children: (0, LZ.jsx)(tZ.e, {
+             selected: dZ,
+             onSelect: PZ,
+             imageUrl: ZZ => null === Nf ? null : (0, rZ.q)(oZ.clientSideServerUrls.s3Url, Nf, ZZ, "thumb")
```

#### 8. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L161-L244` → after: `L406-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L406-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/196.js#L406-L429) · [Before (L161-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/196.js#L161-L244)

```diff
-         }), (0, St.jsx)("h3", {
-           children: "8. Modifications and Updates"
-         }), (0, St.jsx)("p", {
-           children: (0, St.jsxs)("ul", {
-             children: [(0, St.jsx)("li", {
-               children: "Service Changes: We may update or modify the Services at any time without prior notice. We are not liable for any changes, suspensions, or discontinuations of the Services."
-             }), (0, St.jsx)("li", {
-               children: "Terms Updates: These Terms may be updated periodically. We will notify you of significant changes, and your continued use of the Services constitutes your acceptance of the new Terms."
-             })]
-           })
-         }), (0, St.jsx)("h3", {
-           children: "9. Termination"
-         }), (0, St.jsx)("p", {
-           children: (0, St.jsxs)("ul", {
-             children: [(0, St.jsx)("li", {
-               children: "Termination by You: You can terminate your account at any time by contacting us."
- ... (68 more removed lines; see GitHub link above)
+         }), (0, LZ.jsx)(XZ, {
+           results: lZ,
+           loading: wZ,
+           failed: BZ,
+           onRetry: () => {
+             Qf((ZZ => ZZ + 1))
+           },
+           view: OZ,
+           previewView: dZ
+         }), "listing" === (null === lZ || void 0 === lZ ? void 0 : lZ.kind) && (0, LZ.jsx)(vZ.c, {
+           className: "ShaderPackBrowsePagination",
+           page: lZ.page.pageNumber,
+           totalPages: lZ.page.totalPages,
+           onSetPage: ZZ => {
+             YZ((fZ => {
+               (0, IZ.l)(fZ, ZZ)
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/197.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/197.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b)

#### 1. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L4-L18` → after: `L4-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L4-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/197.js#L4-L88) · [Before (L4-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/197.js#L4-L18)

```diff
-   10554: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       default: () => Mt
-     });
-     var kt = Bt(1912),
-       St = Bt(69),
-       Nt = Bt(122),
-       gt = Bt(1989),
-       Lt = Bt(782),
-       Yt = Bt(471),
-       Dt = Bt(2421);
-     const dt = new URL(Lt.o[Yt.b.PRODUCTION]),
-       xt = dt.origin,
-       nt = [Dt.e, ...[dt.hostname, ...Yt.B].flatMap((tt => "bloxd.dev" === tt ? [tt] : [tt, `www.${tt}`]))].map((tt => `https://${tt}`));
-     var Ut = Bt(1338);
+   10797: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => yZ
+     });
+     var aZ = QZ(1360),
+       sZ = QZ.n(aZ),
+       GZ = QZ(1509),
+       pZ = QZ(1395);
+ 
+     function yZ(ZZ) {
+       let {
+         item: fZ,
+         className: QZ
+       } = ZZ;
+       const {
+         t: aZ
+ ... (69 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L21` → after: `L91-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L91-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/197.js#L91-L111) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/197.js#L21)

```diff
-       const tt = (0, gt.x)();
+       var ZZ;
+       const [fZ, QZ] = (0, pZ.d)(rZ, sZ.I[0]);
+       return [null !== (ZZ = sZ.I.find((ZZ => ZZ === fZ))) && void 0 !== ZZ ? ZZ : sZ.I[0], QZ]
+     }
+ 
+     function IZ() {
+       return (0, pZ.d)(NZ, !1)
+     }
+ 
+     function CZ() {
+       const {
+         userContext: ZZ,
+         isUserContextUpdating: fZ
+       } = (0, yZ.d)(), [QZ, sZ] = (0, aZ.useState)(null), pZ = (0, aZ.useRef)(new Set);
+ 
+       function rZ(ZZ, fZ) {
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L23-L31` → after: `L113-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L113-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/197.js#L113-L120) · [Before (L23-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/197.js#L23-L31)

```diff
-         const rt = Nt.currentUrl.getSearchParam("code");
-         Nt.currentUrl.removeSearchParam("code"), null === rt && (console.error("No authorization code found in the URL"), window.close());
-         const Bt = {
-           type: `oauth_authentication_${tt.providerName}`,
-           code: rt
-         };
-         for (const tt of (St = window.location.origin) === xt ? nt : [St]) {
-           var kt;
-           null === (kt = window.opener) || void 0 === kt || kt.postMessage(Bt, tt)
+         if (fZ) return;
+         let QZ = !1;
+         return GZ.c.getFavouriteShaderPacks(ZZ).then((ZZ => {
+           QZ || sZ(new Set(ZZ))
+         })).catch((ZZ => {
+           console.error("Failed to get favourite shader packs", ZZ), QZ || sZ(new Set)
+         })), () => {
+           QZ = !0
```

#### 4. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L33-L41` → after: `L122-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L122-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/197.js#L122-L308) · [Before (L33-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/197.js#L33-L41)

```diff
-         var St;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       })), (0, Ut.jsx)("div", {
-         className: "AuthCallback",
-         children: (0, Ut.jsx)(kt.c, {
-           showFace: !0,
-           loading: !0
+       }), [ZZ, fZ]), {
+         isFavourite: ZZ => null === QZ ? null : QZ.has(ZZ),
+         toggle: function(fZ) {
+           if (null === QZ || pZ.current.has(fZ)) return;
+           pZ.current.add(fZ);
+           const aZ = !QZ.has(fZ);
+           rZ(fZ, aZ), (aZ ? GZ.c.favouriteShaderPack(ZZ, fZ) : GZ.c.unfavouriteShaderPack(ZZ, fZ)).catch((ZZ => {
+             console.error("Failed to change a favourite shader pack", ZZ), rZ(fZ, !aZ)
+           })).finally((() => {
+             pZ.current.delete(fZ)
+           }))
+         }
+       }
+     }
+   },
+   10787: (ZZ, fZ, QZ) => {
+ ... (171 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L43` → after: `L310-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L310-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/197.js#L310-L428) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/197.js#L43)

```diff
-       })
+       }
+       return ZZ.listed || GZ.push({
+         tone: "info",
+         text: sZ("shaderPackListing:ownerUnlisted"),
+         detail: null
+       }), GZ
+     }
+ 
+     function iZ(ZZ) {
+       return Math.max(1, Math.round(ZZ / 1024))
+     }
+ 
+     function HZ(ZZ, fZ, QZ) {
+       return ZZ instanceof sZ.e && ZZ.errorMessageForUser ? ZZ.errorMessageForUser : fZ(QZ)
+     }
+   },
+ ... (103 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/198.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/198.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31)

#### 1. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L2)

```diff
- export const ids = [198];
+ export const ids = [198, 205];
```

#### 2. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L4)

```diff
-   10560: (tt, rt, Bt) => {
+   45135: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L6)

```diff
-       default: () => Tt
+       ShaderPackCategory: () => If
```

#### 4. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L8-L33` → after: `L8-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L8-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L8-L70) · [Before (L8-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L8-L33)

```diff
-     var kt = Bt(69),
-       St = Bt(1989),
-       Nt = Bt(1313),
-       gt = Bt.n(Nt),
-       Lt = Bt(471),
-       Yt = Bt(8179),
-       Dt = Bt(1815),
-       dt = Bt(1977),
-       xt = Bt(7181),
-       nt = Bt(1902),
-       Ut = Bt(5453),
-       Mt = Bt(7186),
-       it = Bt(2241),
-       Wt = Bt(7174),
-       ft = Bt(1366),
-       Kt = Bt(1316),
- ... (10 more removed lines; see GitHub link above)
+     var aZ = QZ(74),
+       sZ = QZ(1909),
+       GZ = QZ(1509),
+       pZ = QZ(116),
+       yZ = QZ(10843),
+       rZ = QZ(1018),
+       NZ = QZ(6251),
+       gZ = QZ(10893),
+       IZ = QZ(10875),
+       CZ = QZ(10897),
+       KZ = QZ(10884),
+       vZ = QZ(6233),
+       uZ = QZ(6261),
+       qZ = QZ(7761),
+       zZ = QZ(10899),
+       hZ = QZ(10927),
+ ... (47 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L37-L40` → after: `L74-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L74-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L74-L81) · [Before (L37-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L37-L40)

```diff
-         pack: rt,
-         view: Bt,
-         favourite: kt,
-         notice: St
+         value: fZ,
+         onChange: QZ,
+         busy: aZ,
+         presetsDisabled: sZ,
+         lowOffered: GZ = !1,
+         onlyNone: pZ,
+         ownPackName: yZ,
+         t: rZ
```

#### 6. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L43-L46` → after: `L129-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L129-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L129-L165) · [Before (L43-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L43-L46)

```diff
-         width: Nt,
-         height: Lt
-       } = Yt.w.thumb, {
-         live: xt
+         pathname: ZZ,
+         search: fZ
+       } = (0, EZ.y)();
+       return function() {
+         let {
+           returnPath: QZ = `${ZZ}${fZ}`,
+           leavesGame: aZ = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         (0, qZ.b)(QZ, !aZ && (0, kZ.o)(UZ.f.stack())), (0, PZ.g)()
+       }
+     }
+ 
+     function FZ(ZZ) {
+       const fZ = OZ(),
+         QZ = (0, tZ.useNavigatePreserveSearch)(),
+         sZ = (0, aZ.useRef)(!1);
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L48-L102` → after: `L167-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L167-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L167-L189) · [Before (L48-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L48-L102)

```diff
-       return (0, bt.jsx)("div", {
-         className: "ShaderPackCard",
-         children: (0, bt.jsx)(ct.d, {
-           level: 3,
-           size: "medium",
-           interactive: !0,
-           surface: "raised",
-           className: "ShaderPackCardTile",
-           children: (0, bt.jsxs)("div", {
-             className: "ShaderPackCardClip",
-             children: [(0, bt.jsxs)(dt.LinkPreserveSearch, {
-               to: (0, jt._)(rt.packId),
-               className: "ShaderPackCardLink",
-               children: [xt && (0, bt.jsx)("img", {
-                 className: "ShaderPackCardImage",
-                 src: (0, Yt.z)(Xt.clientSideServerUrls.s3Url, xt, Bt, "thumb"),
- ... (39 more removed lines; see GitHub link above)
+       const sZ = YZ(),
+         GZ = OZ(),
+         pZ = FZ(sZ);
+       return "leaveGame" === sZ ? (0, eZ.jsx)("a", {
+         className: QZ,
+         role: "link",
+         tabIndex: 0,
+         "data-pad-focusable": !0,
+         onClick: () => {
+           pZ(fZ)
+         },
+         onKeyDown: ZZ => {
+           "Enter" === ZZ.key && ZZ.target === ZZ.currentTarget && (ZZ.preventDefault(), pZ(fZ))
+         },
+         children: aZ
+       }) : (0, eZ.jsx)(tZ.LinkPreserveSearch, {
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L105` → after: `L192-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L192-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L192-L219) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L105)

```diff
-     var yt = Bt(10569);
+     var RZ = QZ(1360),
+       mZ = QZ.n(RZ),
+       lZ = QZ(8598),
+       xZ = QZ(1829),
+       wZ = QZ(10828);
+     const jZ = {
+         ready: "shaderPack:statusReady",
+         readyAfterReload: "shaderPack:statusReadyAfterReload",
+         noWebGpu: "shaderPack:statusNoWebGpu",
+         offNoWebGpu: "shaderPack:statusOffNoWebGpu",
+         failed: "shaderPack:statusFailed",
+         failedRecheck: "shaderPack:statusFailedRecheck",
+         wrongApiVersion: "shaderPack:statusWrongApiVersion",
+         checking: "shaderPack:statusChecking",
+         unchecked: "shaderPack:statusUnchecked",
+         noCompiler: "shaderPack:statusNoCompiler"
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L109-L114` → after: `L224-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L224-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L224-L229) · [Before (L109-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L109-L114)

```diff
-         results: rt,
-         loading: Bt,
-         failed: kt,
-         onRetry: St,
-         view: Nt,
-         previewView: Lt
+         stored: aZ,
+         checking: sZ,
+         webGpuUsable: GZ,
+         changePending: pZ,
+         compiler: yZ,
+         t: rZ
```

#### 10. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L116` → after: `L231-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L231-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L231-L276) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L116)

```diff
-       const {
+       const NZ = function(ZZ, fZ, QZ, aZ, sZ) {
+           const GZ = (0, gZ.storedPackOutcome)(ZZ, sZ);
+           return "none" === GZ.kind ? "noCompiler" === GZ.reason ? fZ ? "checking" : "noCompiler" : "presetOff" === GZ.reason ? (0, gZ.shaderPackNeedsCheck)(ZZ, sZ) ? SZ(fZ, QZ) : "failedRecheck" : "otherApiVersion" === GZ.reason ? "wrongApiVersion" : "failed" : (0, JZ.q)() ? "ha … [truncated]
+         }(aZ, sZ, GZ, pZ, yZ),
+         CZ = "failed" === NZ || "failedRecheck" === NZ,
+         KZ = CZ || "wrongApiVersion" === NZ || "noCompiler" === NZ,
+         vZ = "ready" === NZ || "readyAfterReload" === NZ,
+         uZ = vZ ? aZ.validation.offInStrict : [],
+         qZ = CZ ? (0, IZ.d)(aZ.validation) : null,
+         zZ = null !== (fZ = null === qZ || void 0 === qZ ? void 0 : qZ.warnings) && void 0 !== fZ ? fZ : vZ && null !== (QZ = aZ.validation.warnings) && void 0 !== QZ ? QZ : [];
+       return (0, eZ.jsxs)(eZ.Fragment, {
+         children: [(0, eZ.jsxs)("div", {
+           className: mZ()("ShaderPackStatus", {
+             Ready: "ready" === NZ,
+             Failed: KZ
+           }),
+ ... (30 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L118` → after: `L278-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L278-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L278-L282) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L118)

```diff
-       } = (0, wt.B)(), Dt = (0, yt.h)(), dt = Date.now(), xt = null === rt ? 0 : "owned" === rt.kind ? rt.packs.length : rt.page.results.length;
+       } = ZZ;
+       const sZ = function(ZZ) {
+         let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return !1 !== ZZ || cZ.d ? fZ ? "readyAfterReload" : "ready" : "offNoWebGpu"
+       }(fZ, QZ);
```

#### 12. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L120-L121` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L284-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L284-L285) · [Before (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L120-L121)

```diff
-         className: gt()("ShaderPackBrowseResults", {
-           Loading: Bt && null !== rt
+         className: mZ()("ShaderPackStatus", {
+           Ready: "ready" === sZ
```

#### 13. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L123-L128` → after: `L287-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L287-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L287-L338) · [Before (L123-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L123-L128)

```diff
-         children: [Bt && null === rt && (0, bt.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, bt.jsx)(ht.c, {})
-         }), kt && (0, bt.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [Yt("shaderPackListing:loadFailed"), (0, bt.jsx)(nt.g, {
+         children: ["ready" === sZ && (0, eZ.jsx)(xZ.d, {
+           name: "circle-check"
+         }), aZ(jZ[sZ])]
+       })
+     }
+     var af = QZ(1937),
+       sf = QZ(1084),
+       Gf = QZ(10787);
+ 
+     function pf(ZZ) {
+       let {
+         pack: fZ,
+         keptAside: QZ,
+         removeDisabled: aZ,
+         Zk: GZ,
+         paused: pZ,
+ ... (36 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L130` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L340) · [Before (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L130)

```diff
-             children: Yt("general:tryAgain")
+             children: yZ("shaderPack:removePack")
```

#### 15. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L132-L160` → after: `L342-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L342-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L342-L345) · [Before (L132-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L132-L160)

```diff
-         }), "listing" === (null === rt || void 0 === rt ? void 0 : rt.kind) && xt > 0 && (0, bt.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: rt.page.results.map((tt => (0, bt.jsx)(mt, {
-             pack: {
-               packId: tt.packId,
-               name: tt.name,
-               live: tt
-             },
-             view: Lt,
-             favourite: {
-               isFavourite: Dt.isFavourite(tt.packId),
-               onToggle: () => {
-                 Dt.toggle(tt.packId)
-               }
-             }
-           }, tt.packId)))
- ... (13 more removed lines; see GitHub link above)
+         }), !QZ && !pZ && (0, eZ.jsx)(ff, {
+           stored: fZ,
+           t: yZ,
+           ...rZ
```

#### 16. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L166` → after: `L359-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L359-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L359-L365) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L166)

```diff
-       return "mine" === tt.section ? "shaderPackListing:noOwnPacks" : (0, jt.s)(tt) ? "general:noResults" : "favourites" === tt.section ? "shaderPackListing:noFavourites" : "general:noResults"
+       const [fZ, QZ] = (0, aZ.useState)(ZZ);
+       return (0, aZ.useEffect)((() => {
+         function fZ() {
+           QZ(ZZ())
+         }
+         return fZ(), (0, uZ.subscribeShaderPackPresetV2)(fZ)
+       }), [ZZ]), fZ
```

#### 17. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L175-L176` → after: `L368-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L368-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L368-L376) · [Before (L175-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L175-L176)

```diff
-     function Tt() {
-       var tt, rt, Bt, Nt;
+     function gf(ZZ) {
+       return null !== ZZ && void 0 === ZZ.preset ? ZZ : null
+     }
+ 
+     function If(ZZ) {
+       var fZ;
+       let {
+         setApplySettingsCallback: QZ
+       } = ZZ;
```

#### 18. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L179-L184` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L379) · [Before (L179-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L179-L184)

```diff
-       } = (0, wt.B)(), Ot = (0, dt.useNavigatePreserveSearch)(), Pt = (0, St.q)(), {
-         userContext: ct,
-         isUserContextUpdating: mt
-       } = (0, ft.e)(), [pt, Tt] = (0, yt.e)(), [ut, Jt] = (0, yt.d)(), At = (0, kt.useRef)(!1), [qt, zt] = (0, xt.o)(), lt = (0, jt.C)(qt), [ot, et] = (0, kt.useState)(null !== (tt = lt.searchQuery) && void 0 !== tt ? tt : ""), Ht = (0, kt.useRef)(null), {
-         searchQuery: vt
-       } = lt;
+       } = (0, GZ.J)(), nZ = FZ(YZ()), [JZ, cZ] = (0, aZ.useState)(null), bZ = Nf(uZ.shaderPackPresetV2ShowsLow) && null === JZ, SZ = Nf(uZ.shaderPackPresetV2OffersLow), MZ = (0, aZ.useRef)(!1);
```

#### 19. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L186` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L381) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L186)

```diff
-         et(null !== vt && void 0 !== vt ? vt : ""), Ht.current && (Ht.current.value = null !== vt && void 0 !== vt ? vt : "")
+         bZ && (MZ.current = !0)
```

#### 20. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L188-L194` → after: `L383-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L383-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L383-L394) · [Before (L188-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L188-L194)

```diff
-       const [It, Gt] = (0, kt.useState)(null), [Rt, Et] = (0, kt.useState)(!1), [tr, rr] = (0, kt.useState)(!1), [Br, kr] = (0, kt.useState)(0), Sr = (0, kt.useRef)(0), Nr = JSON.stringify(lt), gr = (0, jt.m)();
- 
-       function Lr() {
-         null !== gr ? (Ot(gr.path), gr.onPauseMenu && Kt.g.openEscMenu(), Kt.g.openPage(Lt.j.SETTINGS, {
-           openSettingsCategory: "jU"
-         })) : Ot("/")
-       }
+       const [EZ, tZ] = (0, aZ.useState)(null), [iZ, HZ] = (0, aZ.useState)(null), [PZ, UZ] = (0, aZ.useState)(null), [kZ] = (0, aZ.useState)(rZ.k), [VZ, DZ] = (0, aZ.useState)(!1), [OZ, RZ] = (0, aZ.useState)(!0), [mZ, lZ] = (0, aZ.useState)(!1), xZ = (0, sf.b)(), [wZ, jZ] = (0,  … [truncated]
+         loading: BZ,
+         error: Zf,
+         setError: Gf,
+         onFiles: If
+       } = (0, dZ.e)((async ZZ => {
+         const fZ = await (0, yZ.loadPageShaderPackCompiler)();
+         if (!fZ) return void Gf(oZ("shaderPack:compilerUnavailable"));
+         HZ(fZ);
+         const QZ = (0, gZ.toStoredShaderPack)(ZZ, await (0, IZ.i)(fZ, ZZ.files));
+         await (0, gZ.saveShaderPack)(QZ, fZ) ? (tZ(null), cZ(QZ), Cf(JZ, QZ, fZ)) : Gf(oZ("shaderPack:saveFailed"))
+       }));
```

#### 21. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L196-L203` → after: `L396-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L396-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L396-L400) · [Before (L196-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L196-L203)

```diff
-       function Yr(tt) {
-         zt((rt => {
-           (0, jt.nb)(rt, {
-             ...lt,
-             pageNumber: 1,
-             ...tt
-           })
-         }))
+       function Cf(ZZ, fZ, aZ) {
+         (0, uZ.noteShaderPackPresetV2Changed)(),
+         function(ZZ, fZ, QZ, aZ) {
+           return QZ || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || LZ(ZZ, aZ) || LZ(fZ, aZ)
+         }(ZZ, fZ, (0, NZ.e)(), aZ, MZ.current) && ((0, NZ.g)(), QZ(hZ.i))
```

#### 22. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L205-L243` → after: `L402-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L402-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L402-L431) · [Before (L205-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L205-L243)

```diff
- 
-       function Dr() {
-         const tt = ot.trim() || null;
-         Yr({
-           searchQuery: tt,
-           ...null !== tt && !At.current && (0, jt.n)(lt) && {
-             withFeatures: [],
-             withoutFeatures: []
-           }
-         })
-       }(0, Wt.e)(Lr), (0, yt.b)(), (0, kt.useEffect)((() => {
-         if (mt) return;
-         const tt = ++Sr.current,
-           rt = JSON.parse(Nr);
-         Et(!0), rr(!1), async function(tt) {
-           if ("mine" === tt.section) return {
- ... (23 more removed lines; see GitHub link above)
+       async function Kf(ZZ, fZ) {
+         RZ(!0), jZ(ZZ), Gf(null);
+         try {
+           await fZ()
+         } catch (QZ) {
+           console.error("Failed to change the shader pack", QZ), Gf(oZ("shaderPack:unexpectedError"))
+         } finally {
+           RZ(!1), jZ(null)
+         }
+       }(0, aZ.useEffect)((() => {
+         let ZZ = !1;
+         return async function() {
+           const fZ = (0, pZ.hasUsableWebGpuAdapter)(),
+             [QZ, aZ] = await Promise.all([(0, CZ.c)(), (0, gZ.loadOwnShaderPack)()]);
+           if (ZZ) return;
+           cZ(QZ), tZ(aZ), lZ(!0), RZ(!1);
+ ... (14 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L245-L257` → after: `L433-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L433-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L433-L446) · [Before (L245-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L245-L257)

```diff
-           Sr.current === tt && Et(!1)
-         }))
-       }), [Nr, ct, mt, Br]);
-       const [dr, xr] = (0, kt.useState)(null), nr = null !== (Bt = null === (Nt = ("listing" === (null === It || void 0 === It ? void 0 : It.kind) ? It.page.results : (null !== (rt = null === It || void 0 === It ? void 0 : It.packs) && void 0 !== rt ? rt : []).flatMap((tt => tt.l … [truncated]
-       (0, kt.useEffect)((() => {
-         null !== nr && xr(nr)
-       }), [nr]);
-       const Ur = "mine" === lt.section,
-         Mr = (0, jt.o)(ct),
-         ir = tt => {
-           "explore" !== lt.section && (tt.stopPropagation(), tt.preventDefault(), Yr({
-             section: "explore"
-           }))
+           ZZ || (RZ(!1), lZ(!1))
+         })), () => {
+           ZZ = !0
+         }
+       }), []);
+       const vf = null !== wZ && void 0 !== wZ ? wZ : OZ ? null : AZ(JZ, bZ),
+         uf = gf(JZ),
+         qf = null !== uf && void 0 !== uf ? uf : EZ,
+         zf = {
+           checking: mZ,
+           webGpuUsable: PZ,
+           changePending: (0, NZ.e)(),
+           compiler: iZ,
+           t: oZ
```

#### 24. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L260-L383` → after: `L449-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L449-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L449-L492) · [Before (L260-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L260-L383)

```diff
-         className: "ShaderPackBrowse AnimFadeIn",
-         children: [(0, bt.jsx)(nt.e, {
-           onClick: Lr,
-           children: ht(null === gr ? "homePage:backToGames" : "shaderPackListing:backToSettings")
-         }), (0, bt.jsxs)("div", {
-           className: "ShaderPackBrowseHeader",
-           children: [(0, bt.jsxs)("div", {
-             className: "ShaderPackBrowseHeaderRow",
-             children: [(0, bt.jsx)("h1", {
-               className: "VisuallyHidden",
-               children: ht("shaderPackListing:title")
-             }), (0, bt.jsxs)("div", {
-               className: "ShaderPackBrowseTabs",
-               children: [(0, bt.jsx)("div", {
-                 className: gt()("ShaderPackBrowseSort", {
-                   Active: "explore" === lt.section
- ... (108 more removed lines; see GitHub link above)
+         className: "ShaderPackCategory SettingsMenuRightInner",
+         children: [(0, eZ.jsx)("div", {
+           className: "ShaderPackIntro",
+           children: oZ("shaderPack:intro")
+         }), (0, eZ.jsx)(XZ, {
+           value: vf,
+           onChange: function(ZZ) {
+             const fZ = AZ(JZ, bZ);
+             ZZ !== fZ && ("custom" === ZZ && null === EZ || (0, af.reportAnalyticsClick)({
+               id: rf[ZZ],
+               value: fZ
+             }), "custom" !== ZZ ? function(ZZ) {
+               if ("low" === ZZ && SZ) return Kf("low", (async () => {
+                 if (!await (0, gZ.switchShaderPack)(null, iZ)) return void Gf(oZ("shaderPack:saveFailed"));
+                 (0, uZ.noteShaderPackPresetV2BackToArm)();
+                 const ZZ = gf(JZ);
+ ... (28 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L385-L407` → after: `L494-L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L494-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L494-L524) · [Before (L385-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L385-L407)

```diff
-                 })
-               },
-               children: (0, bt.jsxs)("span", {
-                 className: "ShaderPackBrowseFeatureLabel",
-                 children: [(0, bt.jsxs)("span", {
-                   className: "ShaderPackBrowseFeatureReserve",
-                   children: [(0, bt.jsx)(Dt.b, {
-                     name: "check"
-                   }), " BANNED"]
-                 }), (0, bt.jsxs)("span", {
-                   children: [null !== lt.banned && (0, bt.jsx)(Dt.b, {
-                     name: "with" === lt.banned ? "check" : "xmark"
-                   }), " BANNED"]
-                 })]
-               })
-             })]
- ... (7 more removed lines; see GitHub link above)
+                 }
+               } else Gf(oZ("shaderPack:saveFailed"))
+             })) : nZ(qZ.f))
+           },
+           busy: OZ || BZ,
+           presetsDisabled: mZ || !0 !== PZ,
+           lowOffered: SZ,
+           onlyNone: xZ,
+           ownPackName: null !== (fZ = null === qf || void 0 === qf ? void 0 : qf.manifest.name) && void 0 !== fZ ? fZ : null,
+           t: oZ
+         }), xZ ? (0, eZ.jsx)("div", {
+           className: "SettingsBoxWarning",
+           children: oZ(null !== JZ ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
+         }) : !1 === PZ && !WZ(vf, JZ, SZ) && (0, eZ.jsx)("div", {
+           className: "SettingsBoxWarning",
+           children: oZ(kZ ? "shaderPack:needsWebGpuDisabledUntilRestart" : VZ ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
+ ... (15 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L410-L424` → after: `L527-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L527-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L527-L540) · [Before (L410-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L410-L424)

```diff
-           results: It,
-           loading: Rt,
-           failed: tr,
-           onRetry: () => {
-             kr((tt => tt + 1))
-           },
-           view: lt,
-           previewView: pt
-         }), "listing" === (null === It || void 0 === It ? void 0 : It.kind) && (0, bt.jsx)(Mt.b, {
-           className: "ShaderPackBrowsePagination",
-           page: It.page.pageNumber,
-           totalPages: It.page.totalPages,
-           onSetPage: tt => {
-             zt((rt => {
-               (0, xt.m)(rt, tt)
+           to: qZ.f,
+           className: "ShaderPackBrowseLink",
+           children: (0, eZ.jsx)(sZ.k, {
+             className: "ShaderPackBrowseButton",
+             children: oZ("shaderPackListing:browse")
+           })
+         }), qf && (0, eZ.jsx)(pf, {
+           pack: qf,
+           keptAside: null === uf,
+           removeDisabled: OZ || BZ,
+           Zk: function() {
+             return Kf(null, (async () => {
+               if (null === gf(JZ)) return await (0, gZ.forgetOwnShaderPack)(), void tZ(null);
+               await (0, gZ.removeShaderPack)(), cZ(null), Cf(xZ ? null : JZ, null, iZ)
```

#### 27. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L427-L432` → after: `L543-L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L543-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L543-L551) · [Before (L427-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L427-L432)

```diff
-           getPageHref: function(tt) {
-             const rt = new URLSearchParams(qt);
-             (0, xt.m)(rt, tt);
-             const Bt = rt.toString();
-             return Bt ? `${Pt.pathname}?${Bt}` : Pt.pathname
-           }
+           paused: xZ,
+           ...zf
+         }), (0, eZ.jsx)(dZ.d, {
+           busy: OZ || BZ || mZ,
+           disabled: OZ || BZ || mZ || !0 !== PZ || xZ,
+           onFiles: If,
+           footer: pZ.featureFlags.isOwnTopLevelSite && (0, eZ.jsx)(zZ.b, {
+             className: "ShaderPackCategoryHelp"
+           })
```

#### 28. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L437` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L556) · [Before (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L437)

```diff
-   10562: (tt, rt, Bt) => {
+   10828: (ZZ, fZ, QZ) => {
```

#### 29. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L439` → after: `L558-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L558-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L558-L559) · [Before (L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L439)

```diff
-       d: () => Lt
+       d: () => yZ,
+       g: () => rZ
```

#### 30. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L441-L444` → after: `L561-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L561-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L561-L571) · [Before (L441-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L441-L444)

```diff
-     var kt = Bt(1313),
-       St = Bt.n(kt),
-       Nt = Bt(1452),
-       gt = Bt(1338);
+     var aZ = QZ(1829),
+       sZ = QZ(8596),
+       GZ = QZ(1395);
+     const pZ = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
```

#### 31. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L448-L449` → after: `L575-L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L575-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L575-L577) · [Before (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L448-L449)

```diff
-         item: rt,
-         className: Bt
+         diagnostics: fZ,
+         more: QZ = 0,
+         t: aZ
```

#### 32. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L451` → after: `L579-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L579-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L579-L611) · [Before (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L451)

```diff
-       const {
+       return (0, GZ.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [fZ.map(((ZZ, fZ) => {
+           const QZ = (0, sZ.e)(ZZ),
+             yZ = function(ZZ, fZ) {
+               const QZ = (0, sZ.c)(null !== ZZ && void 0 !== ZZ ? ZZ : []);
+               if (0 === QZ.length) return null;
+               return QZ.map((ZZ => ZZ.map((ZZ => fZ(pZ[ZZ]))).join(", "))).join("; ")
+             }(ZZ.variants, aZ);
+           return (0, GZ.jsxs)("li", {
+             children: [QZ && (0, GZ.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: QZ
+             }), ZZ.message, yZ && (0, GZ.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+               children: aZ("shaderPack:onlyIn", {
+ ... (17 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L453-L459` → after: `L613-L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L613-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L613-L624) · [Before (L453-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L453-L459)

```diff
-       } = (0, Nt.B)();
-       return null === rt.renderId || rt.previewsOutdated ? (0, gt.jsx)("div", {
-         className: St()("ShaderPackPreviewsNotice", Bt),
-         children: (0, gt.jsx)("span", {
-           children: kt(null === rt.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       } = ZZ;
+       return 0 === sZ.length ? null : (0, GZ.jsxs)(GZ.Fragment, {
+         children: [(0, GZ.jsxs)("div", {
+           className: fZ,
+           children: [(0, GZ.jsx)(aZ.d, {
+             name: "triangle-exclamation"
+           }), " ", pZ(QZ)]
+         }), (0, GZ.jsx)(yZ, {
+           diagnostics: sZ,
+           t: pZ
+         })]
+       })
```

#### 34. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L462` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L627) · [Before (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L462)

```diff
-   10581: (tt, rt, Bt) => {
+   10831: (ZZ, fZ, QZ) => {
```

#### 35. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L466` → after: `L632-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L632-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L632-L633) · [Before (L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L466)

```diff
-     var kt = Bt(1313),
+     var aZ = QZ(74),
+       sZ = QZ(1360),
```

#### 36. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L468-L471` → after: `L635-L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L635-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L635-L643) · [Before (L468-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L468-L471)

```diff
-       Nt = Bt(8179),
-       gt = Bt(1452),
-       Lt = Bt(8176),
-       Yt = Bt(1338);
+       pZ = QZ(8552),
+       yZ = QZ(1923),
+       rZ = QZ(1829),
+       NZ = QZ(1509),
+       gZ = QZ(10837),
+       IZ = QZ(6574),
+       CZ = QZ(8596),
+       KZ = QZ(8610),
+       vZ = QZ(1395);
```

#### 37. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L475-L477` → after: `L647-L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L647-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L647-L650) · [Before (L475-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L475-L477)

```diff
-         selected: rt,
-         onSelect: Bt,
-         imageUrl: kt
+         busy: fZ,
+         disabled: QZ,
+         onFiles: aZ,
+         footer: sZ
```

#### 38. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L481-L502` → after: `L654-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L654-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L654-L691) · [Before (L481-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L481-L502)

```diff
-       } = (0, gt.B)();
-       return (0, Yt.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: Nt.M.map((tt => {
-           const Nt = kt(tt);
-           return (0, Yt.jsxs)("button", {
-             type: "button",
-             "aria-pressed": tt === rt,
-             className: St()("ShaderPackViewOption", {
-               Selected: tt === rt
-             }),
-             onClick: () => {
-               Bt(tt)
-             },
-             children: [null !== Nt && (0, Yt.jsx)("img", {
-               src: Nt,
- ... (6 more removed lines; see GitHub link above)
+       } = (0, NZ.J)(), {
+         getRootProps: IZ,
+         getInputProps: CZ,
+         isDragActive: uZ,
+         open: qZ
+       } = (0, pZ.c)({
+         onDrop: aZ,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: QZ
+       });
+       return (0, vZ.jsxs)("div", {
+         ...IZ({
+           className: GZ()("ShaderPackDropZone", {
+             ActiveDrag: uZ,
+ ... (22 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L504-L505` → after: `L693-L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L693-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/198.js#L693-L700) · [Before (L504-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/198.js#L504-L505)

```diff
-           }, tt)
-         }))
+           })]
+         }), sZ && (0, vZ.jsx)("div", {
+           className: "ShaderPackDropZoneFooter",
+           onDrop: ZZ => {
+             ZZ.preventDefault()
+           },
+           children: sZ
+         })]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/199.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/199.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93)

#### 1. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L4)

```diff
-   10678: (tt, rt, Bt) => {
+   44397: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L7-L9` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L7) · [Before (L7-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L7-L9)

```diff
-       e: () => ht,
-       i: () => Kt,
-       m: () => wt
+       installListedShaderPack: () => CZ
```

#### 3. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L11-L70` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L9-L28) · [Before (L11-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L11-L70)

```diff
-     var kt = Bt(69),
-       St = Bt(10683),
-       Nt = Bt(6920),
-       gt = Bt(1787),
-       Lt = Bt(5200),
-       Yt = Bt(1313),
-       Dt = Bt.n(Yt),
-       dt = Bt(13),
-       xt = Bt(2127),
-       nt = Bt(1781),
-       Ut = Bt(2320),
-       Mt = Bt(10676),
-       it = Bt(10700),
-       Wt = Bt(1338);
- 
-     function ft(tt) {
- ... (44 more removed lines; see GitHub link above)
+     var aZ = QZ(10789),
+       sZ = QZ(8604),
+       GZ = QZ(1514),
+       pZ = QZ(10843),
+       yZ = QZ(8598),
+       rZ = QZ(6251),
+       NZ = QZ(6261),
+       gZ = QZ(10893),
+       IZ = QZ(10875);
+     async function CZ(ZZ) {
+       const fZ = await (0, pZ.loadPageShaderPackCompiler)();
+       if (null === fZ) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const QZ = await KZ(ZZ, fZ);
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L72-L92` → after: `L30-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L30-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L30-L55) · [Before (L72-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L72-L92)

```diff
- 
-     function Kt(tt) {
-       let {
-         name: rt,
-         onChange: Bt,
-         min: St,
-         max: Nt,
-         step: Lt,
-         initValue: Yt,
-         circleInfoText: dt,
-         format: xt,
-         formatLabel: nt = xt,
-         className: Ut,
-         padStep: Mt,
-         disabled: it = !1,
-         selectableMax: ft,
- ... (5 more removed lines; see GitHub link above)
+     async function KZ(ZZ, fZ) {
+       const QZ = await async function(ZZ) {
+         let {
+           packId: fZ,
+           sourceHash: QZ
+         } = ZZ;
+         try {
+           const ZZ = await fetch(`${GZ.clientSideServerUrls.s3Url}/${(0,aZ.P)(fZ,QZ)}`, {
+             headers: {
+               Accept: "application/json"
+             }
+           });
+           if (!ZZ.ok) return console.error(`Failed to download shader pack ${fZ} (${ZZ.status})`), null;
+           const sZ = await ZZ.json();
+           return "object" !== typeof sZ || null === sZ ? (console.error(`Shader pack ${fZ}'s source isn't an object`), null) : sZ
+         } catch (sZ) {
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L94-L116` → after: `L57-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L57-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L57-L74) · [Before (L94-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L94-L116)

```diff
-       const [Ot, jt] = (0, kt.useState)(Yt), Pt = (0, kt.useRef)(Yt), [ct, bt] = (0, kt.useState)(!1);
-       (0, kt.useEffect)((() => {
-         Yt !== Pt.current && bt(!1), Pt.current = Yt, jt(Yt)
-       }), [Yt]), (0, kt.useEffect)((() => {
-         bt(!1)
-       }), [ft]);
-       const mt = void 0 !== ft && ft < Nt,
-         yt = mt ? {
-           "--slider-selectable": (ft - St) / (Nt - St)
-         } : void 0,
-         Ft = mt && Kt && (!Zt || ct) ? Kt : Xt,
-         pt = (0, Wt.jsxs)("div", {
-           className: "SliderText",
-           children: [`${rt}: ${nt?nt(Ot):Ot}`, dt && (0, Wt.jsx)(gt.e, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: dt
- ... (7 more removed lines; see GitHub link above)
+       if (!(0, yZ.k)(pZ)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const NZ = (0, sZ.v)(QZ.files);
+       if ("string" === typeof NZ) return console.error(`A listed shader pack breaks the pack rules: ${NZ}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const CZ = await (0, IZ.i)(fZ, NZ);
+       if (!1 === (null === CZ || void 0 === CZ ? void 0 : CZ.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const KZ = {
+         manifest: (0, aZ.m)(ZZ, {
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L118-L151` → after: `L76-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L76-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L76-L84) · [Before (L118-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L118-L151)

```diff
-         style: yt,
-         children: [void 0 === ht && pt, void 0 !== ht && (0, Wt.jsxs)("div", {
-           className: "SliderHeader",
-           children: [pt, ht]
-         }), (0, Wt.jsx)("div", {
-           className: "SliderDiv",
-           children: (0, Wt.jsx)(Qt, {
-             value: Ot,
-             min: St,
-             max: Nt,
-             step: Lt,
-             onChange: tt => {
-               if (mt && tt > ft && bt(!0), mt && tt >= ft && Ot === ft) return;
-               const rt = mt ? Math.min(tt, ft) : tt;
-               mt && rt < ft && bt(!1), Pt.current = rt, jt(rt), Bt(rt)
-             },
- ... (18 more removed lines; see GitHub link above)
+         files: NZ
+       };
+       return {
+         kind: "loaded",
+         stored: (0, gZ.toStoredShaderPack)(KZ, CZ, {
+           packId: ZZ.packId,
+           sourceHash: ZZ.sourceHash
+         })
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L153-L194` → after: `L86-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L86-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L86-L105) · [Before (L153-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L153-L194)

```diff
- 
-     function Qt(tt) {
-       let {
-         value: rt,
-         min: Bt,
-         max: Nt,
-         step: gt,
-         onChange: Lt,
-         orientation: Yt,
-         reverse: Dt,
-         setIsChanging: dt,
-         tooltip: xt,
-         labels: nt,
-         handleLabel: Ut,
-         format: ft,
-         onChangeStart: Kt,
- ... (26 more removed lines; see GitHub link above)
+   },
+   55050: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       followListingUpdates: () => vZ
+     });
+     var aZ = QZ(155),
+       sZ = QZ(20),
+       GZ = QZ(1957),
+       pZ = QZ(1428),
+       yZ = QZ(10843),
+       rZ = QZ(8598),
+       NZ = QZ(6251),
+       gZ = QZ(44397),
+       IZ = QZ(10893),
+       CZ = QZ(10897);
+     const KZ = ["apiVersion", "invalid", "errors"];
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L196-L220` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L107-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L107-L108) · [Before (L196-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L196-L220)

```diff
-           Zt.has(tt.key) && (null === (rt = bt.current) || void 0 === rt || rt.call(bt))
-         };
-         return tt.addEventListener("keyup", rt), () => {
-           tt.removeEventListener("keyup", rt)
-         }
-       }), []);
-       const mt = (0, kt.useRef)(null),
-         yt = (0, kt.useRef)((() => {}));
-       yt.current = () => {
-         null === dt || void 0 === dt || dt(!1), null === Qt || void 0 === Qt || Qt()
-       }, (0, kt.useLayoutEffect)((() => {
-         const tt = mt.current,
-           rt = Ot.current;
-         let Bt = !1;
-         const kt = () => {
-             tt.state.active && tt.handleEnd()
- ... (9 more removed lines; see GitHub link above)
+           if (void 0 === QZ || "unlisted" === QZ.status) return {
+             kind: "none"
```

#### 9. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L222-L271` → after: `L110-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L110-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L110-L134) · [Before (L222-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L222-L271)

```diff
-         return rt.addEventListener("touchstart", St, !0), rt.addEventListener("touchend", St, !0), rt.addEventListener("touchcancel", St, !0), window.addEventListener("blur", Nt), document.addEventListener("mousedown", gt, !0), () => {
-           rt.removeEventListener("touchstart", St, !0), rt.removeEventListener("touchend", St, !0), rt.removeEventListener("touchcancel", St, !0), window.removeEventListener("blur", Nt), document.removeEventListener("mousedown", gt, !0), document.removeEventListener("mousemove",  … [truncated]
-         }
-       }), []);
-       const Ft = (0, kt.useRef)(!1);
-       return (0, Mt.f)(jt, {
-         adjust: tt => {
-           if (ht) return;
-           const kt = null !== wt && void 0 !== wt ? wt : Math.max(gt, Math.round((Nt - Bt) / 20 / gt) * gt),
-             St = ct(rt + tt * kt * (Dt ? -1 : 1));
-           St !== rt && (null === Kt || void 0 === Kt || Kt(), Lt(St), null === Qt || void 0 === Qt || Qt())
-         },
-         setFraction: tt => {
-           if (ht) return;
-           const kt = ct(Bt + (Dt ? 1 - tt : tt) * (Nt - Bt));
-           kt !== rt && (Ft.current || (Ft.current = !0, null === Kt || void 0 === Kt || Kt()), Lt(kt))
- ... (34 more removed lines; see GitHub link above)
+           if ("banned" === QZ.status) return {
+             kind: "remove"
+           };
+           if (!(0, rZ.k)(QZ.apiVersion)) return {
+             kind: "none"
+           };
+           const {
+             sourceHash: sZ,
+             name: GZ,
+             ownerName: pZ,
+             description: yZ
+           } = QZ;
+           return sZ !== fZ.sourceHash && sZ !== fZ.rejectedSourceHash ? {
+             kind: "update",
+             sourceHash: sZ,
+             name: GZ,
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L273-L316` → after: `L136-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L136-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L136-L182) · [Before (L273-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L273-L316)

```diff
-         })
-       })
-     }
-     async function wt() {
-       const tt = nt.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: "",
-         unlockPointerKey: "reloadToApplyPopup",
-         padStartsOn: "inGame" !== dt.e.get("gameState") || (0, xt.s)() ? "confirm" : "cancel"
-       });
-       !0 === await tt.getResult() && (0, Ut.reloadBloxd)()
-     }
- ... (28 more removed lines; see GitHub link above)
+         }(ZZ, fZ, (0, aZ.e)(vZ, fZ.packId));
+       if ("update" === uZ.kind && "landingPage" !== sZ.e.get("gameState")) return !1;
+       const qZ = "update" === uZ.kind || "rename" === uZ.kind,
+         zZ = qZ ? await (0, yZ.loadPageShaderPackCompiler)() : null;
+       if (qZ && null === zZ) return console.warn(`Didn't follow shader pack ${fZ.packId}'s listing: the shader pack compiler couldn't load`), !0;
+       const hZ = await async function(ZZ, fZ, QZ, aZ) {
+         switch (QZ.kind) {
+           case "none":
+             return;
+           case "remove":
+             return null;
+           case "rename":
+             return {
+               ...ZZ, manifest: {
+                 ...ZZ.manifest,
+                 name: QZ.name,
+ ... (31 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L319-L321` → after: `L185-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L185-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L185-L189) · [Before (L319-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L319-L321)

```diff
-   10664: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       default: () => tr
+   10875: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => gZ,
+       e: () => KZ,
+       i: () => IZ
```

#### 12. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L323-L350` → after: `L191-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L191-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L191-L197) · [Before (L323-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L323-L350)

```diff
-     var kt = Bt(69),
-       St = Bt(1989),
-       Nt = Bt(8179),
-       gt = Bt(778),
-       Lt = Bt(155),
-       Yt = Bt(2005),
-       Dt = Bt(1912),
-       dt = Bt(1977),
-       xt = Bt(1902),
-       nt = Bt(1787),
-       Ut = Bt(2088),
-       Mt = Bt(5068),
-       it = Bt(5763),
-       Wt = Bt(7174),
-       ft = Bt(1366),
-       Kt = Bt(1960),
- ... (12 more removed lines; see GitHub link above)
+     var aZ = QZ(6268),
+       sZ = QZ(10884),
+       GZ = QZ(10893),
+       pZ = QZ(10859),
+       yZ = QZ(781);
+     const rZ = 100,
+       NZ = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 13. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L353-L377` → after: `L200-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L200-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L200-L210) · [Before (L353-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L353-L377)

```diff
-       let {
-         details: rt,
-         owner: Bt,
-         onChanged: St
-       } = tt;
-       const {
-         t: gt
-       } = (0, Xt.B)(), Lt = (0, dt.useNavigatePreserveSearch)(), {
-         userContext: Yt
-       } = (0, ft.e)(), [nt, Ut] = (0, kt.useState)(!1), [Mt, it] = (0, kt.useState)(null), [Wt, Zt] = (0, kt.useState)(!1), {
-         packId: Qt,
-         name: wt,
-         description: mt,
-         live: yt
-       } = rt;
-       async function Ft(tt) {
- ... (9 more removed lines; see GitHub link above)
+       var fZ;
+       const QZ = null !== (fZ = ZZ.warnings) && void 0 !== fZ ? fZ : [],
+         aZ = ZZ.errors.length > 0 && 0 === ZZ.moreErrors && ZZ.errors.every((ZZ => null !== ZZ.file && NZ.some((fZ => ZZ.message.includes(fZ))) && QZ.some((fZ => fZ.file === ZZ.file && fZ.line === ZZ.line))));
+       return aZ ? {
+         forWarnings: aZ,
+         errors: QZ,
+         warnings: []
+       } : {
+         forWarnings: aZ,
+         errors: ZZ.errors,
+         warnings: QZ
```

#### 14. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L525-L602` → after: `L214-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L214-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L214-L216) · [Before (L525-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L525-L602)

```diff
-     function At(tt) {
-       let {
-         item: rt
-       } = tt;
-       const {
-         t: Bt
-       } = (0, Xt.B)(), [St] = (0, Vt.e)(), [gt, Lt] = (0, kt.useState)(St), [Yt, Dt] = (0, kt.useState)(!1), [dt, xt] = (0, kt.useState)(!1), {
-         s3Url: nt
-       } = Ct.clientSideServerUrls, {
-         width: Ut,
-         height: Mt
-       } = Nt.w.large, it = (0, Nt.z)(nt, rt, gt, "large"), {
-         renderVersion: Wt
-       } = rt;
-       return (0, ct.jsxs)("div", {
-         className: "ShaderPackPreviews",
- ... (62 more removed lines; see GitHub link above)
+     function IZ(ZZ, fZ, QZ) {
+       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yZ.B)();
+       return CZ(ZZ, ZZ.bY(fZ, (0, pZ.shaderPackTextures)()), QZ, aZ)
```

#### 15. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L604-L618` → after: `L218-L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L218-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L218-L230) · [Before (L604-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L604-L618)

```diff
- 
-     function qt(tt) {
-       let {
-         fullUrl: rt,
-         largeUrl: Bt,
-         alt: St,
-         onClose: Nt
-       } = tt;
-       const gt = (0, kt.useRef)(null);
-       return (0, pt.z)("popup", gt, Nt), (0, kt.useEffect)((() => {
-         function tt(tt) {
-           "Escape" === tt.key && (tt.stopPropagation(), Nt())
-         }
-         return window.addEventListener("keydown", tt, !0), () => {
-           window.removeEventListener("keydown", tt, !0)
+     async function CZ(ZZ, fZ, QZ, sZ) {
+       if (fZ.errors.length > 0) return vZ(ZZ, fZ.errors, fZ);
+       const GZ = await
+       function(ZZ) {
+         return (0, yZ.b)(ZZ, "validate the shader pack")
+       }(sZ);
+       if (!GZ) return null;
+       if (void 0 !== QZ && (0, aZ.p)(QZ)) return vZ(ZZ, [], fZ);
+       const pZ = await async function(ZZ) {
+         try {
+           return await ZZ.requestDevice()
+         } catch (fZ) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", fZ), null
```

#### 16. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L620-L659` → after: `L232-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L232-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L232-L262) · [Before (L620-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L620-L659)

```diff
-       }), [Nt]), (0, yt.createPortal)((0, ct.jsxs)("div", {
-         ref: gt,
-         className: "ShaderPackFullSize",
-         onClick: Nt,
-         children: [(0, ct.jsx)("img", {
-           className: "ShaderPackFullSizeImage",
-           src: rt,
-           alt: St,
-           draggable: !1,
-           style: {
-             backgroundImage: `url(${Bt})`
-           }
-         }), (0, ct.jsx)(xt.k, {
-           className: "ShaderPackFullSizeClose",
-           onClick: Nt
-         })]
- ... (24 more removed lines; see GitHub link above)
+       }(GZ);
+       if (!pZ) return null;
+       let rZ = !1;
+       pZ.lost.then((() => {
+         rZ = !0
+       }));
+       try {
+         const QZ = await Promise.all(fZ.validationModules.map((fZ => async function(ZZ, fZ, QZ) {
+           fZ.pushErrorScope("validation");
+           const aZ = fZ.createShaderModule({
+               code: QZ.code
+             }),
+             sZ = fZ.popErrorScope(),
+             {
+               messages: GZ
+             } = await aZ.getCompilationInfo(),
+ ... (15 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L661-L709` → after: `L264-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L264-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L264-L276) · [Before (L661-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L661-L709)

```diff
-       return (0, st.f)(dt, {
-         adjust: tt => {
-           Ut(tt * zt)
-         },
-         setFraction: tt => {
-           Yt(100 * tt)
-         },
-         endDrag: () => {}
-       }), (0, ct.jsxs)(Jt.d, {
-         level: 3,
-         surface: "raised",
-         ref: dt,
-         className: "ShaderPackCompare",
-         "data-pad-slider": "",
-         "data-pad-focusable": "",
-         role: "slider",
- ... (33 more removed lines; see GitHub link above)
+     }
+     async function KZ(ZZ, fZ) {
+       var QZ, aZ;
+       let rZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => fZ.bY((0, GZ.storedShaderPackFiles)(ZZ), (0, pZ.shaderPackTextures)());
+       if (!(0, GZ.shaderPackNeedsCheck)(ZZ, fZ) || (0, GZ.isOtherApiVersion)(ZZ) || null !== (QZ = ZZ.validation) && void 0 !== QZ && QZ.failedInGame) return ZZ;
+       const NZ = await CZ(fZ, rZ(), (0, sZ.shippedPresetOf)(ZZ), (0, yZ.B)());
+       if (!NZ) return ZZ;
+       const gZ = !1 === (null === (aZ = ZZ.validation) || void 0 === aZ ? void 0 : aZ.ok) && !ZZ.validation.fromRecheck,
+         IZ = {
+           ...ZZ,
+           validation: gZ ? NZ : {
+             ...NZ,
+             fromRecheck: !0
```

#### 18. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L711-L724` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L278-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L278-L279) · [Before (L711-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L711-L724)

```diff
-         }), (0, ct.jsx)("div", {
-           className: "ShaderPackCompareLine"
-         }), (0, ct.jsx)("img", {
-           className: "ShaderPackComparePack",
-           src: Bt,
-           width: xt,
-           height: nt,
-           alt: "",
-           draggable: !1
-         }), (0, ct.jsx)(Tt.d, {
-           item: rt,
-           className: "ShaderPackCompareNotice"
-         })]
-       })
+         };
+       return await (0, GZ.replaceShaderPack)(ZZ, IZ, fZ) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IZ
```

#### 19. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L727-L741` → after: `L282-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L282-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L282-L290) · [Before (L727-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L727-L741)

```diff
-     function ot(tt) {
-       let {
-         side: rt,
-         onClick: Bt,
-         children: kt
-       } = tt;
-       return (0, ct.jsx)("button", {
-         type: "button",
-         className: `ShaderPackStageButton ${rt}`,
-         onClick: Bt,
-         children: (0, ct.jsx)("span", {
-           className: "ShaderPackStageButtonFace SmallTextBold",
-           children: kt
-         })
-       })
+     function vZ(ZZ, fZ, QZ) {
+       return {
+         headerVersion: (0, GZ.pageShaderPackValidationVersion)(ZZ),
+         ok: 0 === fZ.length,
+         errors: fZ.slice(0, rZ),
+         moreErrors: Math.max(0, fZ.length - rZ),
+         offInStrict: QZ.offInStrict,
+         warnings: QZ.warnings
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L743-L746` → after: `L292-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L292-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L292-L315) · [Before (L743-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L743-L746)

```diff
-     var et = Bt(10678),
-       Ht = Bt(1003),
-       vt = Bt(1064),
-       It = Bt(10657);
+   },
+   10789: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       D: () => yZ,
+       F: () => pZ,
+       I: () => aZ,
+       J: () => CZ,
+       L: () => gZ,
+       P: () => JZ,
+       T: () => IZ,
+       X: () => NZ,
+       b: () => uZ,
+       f: () => zZ,
+       h: () => qZ,
+       j: () => KZ,
+       l: () => nZ,
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L748-L799` → after: `L317-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L317-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L317-L327) · [Before (L748-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L748-L799)

```diff
-       compiler: "shaderPack:compilerUnavailable",
-       download: "shaderPackListing:useDownloadFailed",
-       apiVersion: "shaderPackListing:useOtherApiVersion",
-       invalid: "shaderPackListing:useInvalid",
-       errors: "shaderPackListing:useFailsHere",
-       save: "shaderPack:saveFailed"
-     };
- 
-     function Rt(tt) {
-       const {
-         userContext: rt
-       } = (0, ft.e)(), [St, Nt] = (0, kt.useState)(null), [gt, Lt] = (0, kt.useState)(!1), [Yt, Dt] = (0, kt.useState)(!1), [dt, xt] = (0, kt.useState)(null), nt = null === tt || void 0 === tt ? void 0 : tt.packId, Ut = null === tt || void 0 === tt ? void 0 : tt.sourceHash;
-       return (0, kt.useEffect)((() => {
-         if (Lt(!1), xt(null), void 0 === nt) return;
-         let tt = !1;
-         return Promise.all([(0, Zt.hasUsableWebGpuAdapter)(), (0, It.g)()]).then((rt => {
- ... (36 more removed lines; see GitHub link above)
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
```

#### 22. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L801-L848` → after: `L329-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L329-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L329-L333) · [Before (L801-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L801-L848)

```diff
-       }
-     }
- 
-     function Et(tt) {
-       let {
-         packUse: rt
-       } = tt;
-       const {
-         t: Bt
-       } = (0, Xt.B)(), {
-         webGpuUsable: kt,
-         inUse: St,
-         busy: Nt,
-         errorKey: gt,
-         use: Lt
-       } = rt, Yt = (0, vt.d)(), Dt = St && !Yt;
- ... (32 more removed lines; see GitHub link above)
+       },
+       GZ = ["popular", "updated", "newest"],
+       pZ = 3,
+       yZ = 32,
+       rZ = 300;
```

#### 23. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L850-L912` → after: `L335-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L335-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L335-L336) · [Before (L850-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L850-L912)

```diff
-       function Ot() {
-         var tt;
-         null !== (tt = (0, dt.getPreviousLocation)()) && void 0 !== tt && tt.startsWith(Pt.V) ? Bt(-1) : Bt(Pt.V)
-       }(0, Wt.e)(Ot), (0, Vt.b)(), (0, kt.useEffect)((() => {
-         if (Lt || void 0 === Nt) return;
-         const tt = ++ht.current;
-         Zt(null), Kt.e.getShaderPack(gt, Nt).then((rt => {
-           ht.current === tt && Mt(rt)
-         })).catch((rt => {
-           ht.current === tt && (console.error("Failed to get the shader pack", rt), Mt(null), Zt({
-             error: rt
-           }))
-         }))
-       }), [Nt, gt, Lt, Qt]);
-       const jt = () => {
-           wt((tt => tt + 1))
- ... (47 more removed lines; see GitHub link above)
+     function NZ(ZZ, fZ) {
+       return ZZ.slice(0, fZ).replace(/[\uD800-\uDBFF]$/, "")
```

#### 24. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L916-L934` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L343-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L343-L345) · [Before (L916-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L916-L934)

```diff
-       let {
-         item: rt,
-         favourites: Bt,
-         packUse: kt
-       } = tt;
-       const St = Bt.isFavourite(rt.packId);
-       return (0, ct.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [Zt.featureFlags.settings.canUseShaderPacks && (0, ct.jsx)(Et, {
-           packUse: kt
-         }), (0, ct.jsx)(xt.x, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             Bt.toggle(rt.packId)
-           },
-           isLiked: !0 === St,
- ... (3 more removed lines; see GitHub link above)
+       const fZ = ZZ,
+         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.files;
+       return "number" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.apiVersion) && "string" === typeof fZ.name && (null === fZ.author || "string" === typeof fZ.author) && (void 0 === fZ.keepCircleShadows || "boolean" === typeof fZ.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 25. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L937-L1026` → after: `L348-L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L348-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L348-L355) · [Before (L937-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L937-L1026)

```diff
-     function Br(tt) {
-       let {
-         item: rt,
-         ownerPreview: Bt,
-         bloxdhubSlug: kt,
-         actions: St
-       } = tt;
-       const {
-         t: Lt
-       } = (0, Xt.B)(), Yt = (0, it.o)(), Dt = null === kt ? null : (0, Nt.e)(kt);
-       return (0, ct.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [rt.description && (0, ct.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: rt.description
-         }), (0, ct.jsxs)("div", {
- ... (74 more removed lines; see GitHub link above)
+     function vZ(ZZ, fZ) {
+       return {
+         apiVersion: fZ.apiVersion,
+         name: ZZ.name,
+         author: ZZ.ownerName,
+         description: ZZ.description || null,
+         keepCircleShadows: !0 === fZ.keepCircleShadows
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L1030-L1055` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L361) · [Before (L1030-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L1030-L1055)

```diff
-       let {
-         label: rt,
-         time: Bt,
-         now: kt
-       } = tt;
-       const {
-         t: St,
-         selectedLanguage: Nt
-       } = (0, Xt.B)(), gt = new Date(Bt);
-       let Yt = gt.toLocaleDateString();
-       if (kt - Bt <= 30 * Lt.d) {
-         const tt = (0, Xt.m)(Nt.code, "shaderPackListing:timeAgo");
-         Yt = St("shaderPackListing:timeAgo", {
-           time: (0, Lt.O)(tt, Bt, kt)
-         })
-       }
- ... (10 more removed lines; see GitHub link above)
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
```

#### 27. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L1057-L1065` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L363-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L363-L364) · [Before (L1057-L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L1057-L1065)

```diff
-   },
-   10562: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => Lt
-     });
-     var kt = Bt(1313),
-       St = Bt.n(kt),
-       Nt = Bt(1452),
-       gt = Bt(1338);
+     const hZ = "Screenshot generation failed.",
+       oZ = "Its screenshots couldn't be generated:";
```

#### 28. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L1068-L1080` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L367-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L367-L368) · [Before (L1068-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L1068-L1080)

```diff
-       let {
-         item: rt,
-         className: Bt
-       } = tt;
-       const {
-         t: kt
-       } = (0, Nt.B)();
-       return null === rt.renderId || rt.previewsOutdated ? (0, gt.jsx)("div", {
-         className: St()("ShaderPackPreviewsNotice", Bt),
-         children: (0, gt.jsx)("span", {
-           children: kt(null === rt.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       var fZ;
+       return ZZ === hZ || null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.startsWith(oZ)) && void 0 !== fZ && fZ
```

#### 29. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L1094-L1127` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L371-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L371-L372) · [Before (L1094-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L1094-L1127)

```diff
-     function Dt(tt) {
-       let {
-         selected: rt,
-         onSelect: Bt,
-         imageUrl: kt
-       } = tt;
-       const {
-         t: Dt
-       } = (0, gt.B)();
-       return (0, Yt.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: Nt.M.map((tt => {
-           const Nt = kt(tt);
-           return (0, Yt.jsxs)("button", {
-             type: "button",
-             "aria-pressed": tt === rt,
- ... (18 more removed lines; see GitHub link above)
+     function JZ(ZZ, fZ) {
+       return `shaderPacks/${ZZ}/${fZ}.json`
```

#### 30. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L1146-L1188` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L375-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L375-L376) · [Before (L1146-L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L1146-L1188)

```diff
-     function xt(tt, rt, Bt) {
-       const St = (0, kt.useRef)(Bt);
-       St.current = Bt, (0, kt.useEffect)((() => {
-         const Bt = tt.current;
-         if (!rt || null === Bt) return;
-         let kt = null;
-         const Nt = tt => {
-             kt = null;
-             const rt = tt.touches[0];
-             1 !== tt.touches.length || !(tt.target instanceof Element) || rt.clientX < Dt || rt.clientX > window.innerWidth - Dt || null !== tt.target.closest(dt) || (kt = {
-               x: rt.clientX,
-               y: rt.clientY,
-               time: tt.timeStamp,
-               target: tt.target
-             })
-           },
- ... (27 more removed lines; see GitHub link above)
+     function cZ(ZZ, fZ, QZ, aZ) {
+       return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
```

#### 31. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L1190-L1232` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/199.js#L378-L380) · [Before (L1190-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/199.js#L1190-L1232)

```diff
-   },
-   10676: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => Nt,
-       f: () => gt
-     });
-     var kt = Bt(69);
-     const St = new WeakMap,
-       Nt = tt => {
-         var rt;
-         const Bt = tt.closest("[data-pad-slider]");
-         return Bt && null !== (rt = St.get(Bt)) && void 0 !== rt ? rt : null
-       },
-       gt = (tt, rt) => {
-         const Bt = (0, kt.useRef)(rt);
-         Bt.current = rt, (0, kt.useEffect)((() => {
- ... (27 more removed lines; see GitHub link above)
+ 
+     function bZ(ZZ, fZ, QZ, aZ) {
+       return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/200.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/200.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f)

#### 1. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/200.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/200.js#L2)

```diff
- export const ids = [200, 209];
+ export const ids = [200];
```

#### 2. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/200.js#L4-L6) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/200.js#L4-L12)

```diff
-   10649: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       SHADER_PACK_PRESETS: () => Yt,
-       isShaderPackPreset: () => Dt,
-       loadShaderPackPreset: () => xt,
-       shippedPresetOf: () => dt,
-       toStoredPreset: () => nt,
-       turnOffFailedPreset: () => Mt,
-       withCurrentPreset: () => Ut
+   55044: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       startHarnessShaderPack: () => IZ
```

#### 3. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L14-L28` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/200.js#L8-L16) · [Before (L14-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/200.js#L14-L28)

```diff
-     var kt = Bt(10610),
-       St = Bt(10652),
-       Nt = Bt(10657),
-       gt = Bt(1203),
-       Lt = Bt(6035);
-     const Yt = ["low", "high", "ultra"];
- 
-     function Dt(tt) {
-       return Yt.includes(tt)
-     }
- 
-     function dt(tt) {
-       return Dt(tt.preset) ? tt.preset : void 0
-     }
-     async function xt(tt) {
+     var aZ = QZ(10789),
+       sZ = QZ(8604),
+       GZ = QZ(6282),
+       pZ = QZ(10843),
+       yZ = QZ(8598),
+       rZ = QZ(42725),
+       NZ = QZ(10859),
+       gZ = QZ(10875);
+     async function IZ(ZZ, fZ) {
```

#### 4. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L30-L32` → after: `L18-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L18-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/200.js#L18-L184) · [Before (L30-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/200.js#L30-L32)

```diff
-         PRESET_SOURCES: rt
-       } = await Bt.e(338).then((() => Bt(43902)));
-       return (0, kt.h)(rt[tt])
+         stored: QZ,
+         info: IZ
+       } = await async function(ZZ, fZ) {
+         const QZ = await async function(ZZ) {
+           const fZ = await fetch(ZZ);
+           if (!fZ.ok) throw new Error(`Couldn't fetch the shader pack at ${ZZ}: HTTP ${fZ.status}`);
+           const QZ = await fZ.json();
+           if (!(0, aZ.j)(QZ)) throw new Error(`The shader pack at ${ZZ} isn't a shader pack listing source`);
+           return QZ
+         }(ZZ);
+         if (!(0, yZ.k)(QZ.apiVersion)) throw new Error(`The pack is for shader pack API version ${QZ.apiVersion}; this build runs version ${yZ.e}`);
+         const rZ = {
+             manifest: {
+               apiVersion: QZ.apiVersion,
+               name: QZ.name,
+               author: QZ.author,
+ ... (151 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L37-L73` → after: `L189-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L189-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/200.js#L189-L238) · [Before (L37-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/200.js#L37-L73)

```diff
-         ...(0, St.toStoredShaderPack)(tt, rt),
-         preset: Bt
-       }
-     }
-     async function Ut(tt, rt) {
-       if (!Dt(tt.preset)) return tt;
-       const Bt = await it(tt.preset);
-       return null === Bt || Wt(tt, Bt) && !(0, Lt.w)(tt.validation) ? tt : await (0, St.replaceShaderPack)(tt, Bt, rt) ? Bt : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), tt)
-     }
-     async function Mt(tt) {
-       var rt, Bt;
-       if (!Dt(tt.preset)) return;
-       const kt = null !== (0, Lt.q)(tt),
-         Yt = kt ? await it(tt.preset) : null,
-         dt = await (0, Nt.g)(!0);
-       if ((null === dt || void 0 === dt ? void 0 : dt.preset) !== tt.preset) return;
- ... (21 more removed lines; see GitHub link above)
+         headerVersion: (0, GZ.pageShaderPackValidationVersion)(ZZ),
+         ok: 0 === fZ.length,
+         errors: fZ.slice(0, rZ),
+         moreErrors: Math.max(0, fZ.length - rZ),
+         offInStrict: QZ.offInStrict,
+         warnings: QZ.warnings
+       }
+     }
+   },
+   10789: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       D: () => yZ,
+       F: () => pZ,
+       I: () => aZ,
+       J: () => CZ,
+       L: () => gZ,
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L76-L197` → after: `L241-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L241-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/200.js#L241-L253) · [Before (L76-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/200.js#L76-L197)

```diff
-       const Bt = Object.keys(tt.files);
-       return JSON.stringify(tt.manifest) === JSON.stringify(rt.manifest) && Bt.length === Object.keys(rt.files).length && Bt.every((Bt => Object.hasOwn(rt.files, Bt) && tt.files[Bt] === rt.files[Bt]))
-     }
-   },
-   10610: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => Dt,
-       h: () => dt
-     });
-     var kt = Bt(8334),
-       St = Bt(8330),
-       Nt = Bt(6309);
-     const gt = 33554432,
-       Lt = 1024,
-       Yt = 65536;
-     async function Dt(tt) {
- ... (106 more removed lines; see GitHub link above)
+       return ZZ.slice(0, fZ).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const gZ = 64,
+       IZ = 512,
+       CZ = 18e5;
+ 
+     function KZ(ZZ) {
+       const fZ = ZZ,
+         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.files;
+       return "number" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.apiVersion) && "string" === typeof fZ.name && (null === fZ.author || "string" === typeof fZ.author) && (void 0 === fZ.keepCircleShadows || "boolean" === typeof fZ.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function vZ(ZZ, fZ) {
```

#### 7. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L199-L201` → after: `L255-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L255-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/200.js#L255-L273) · [Before (L199-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/200.js#L199-L201)

```diff
-         manifest: Dt,
-         files: Ut
-       }
+         apiVersion: fZ.apiVersion,
+         name: ZZ.name,
+         author: ZZ.ownerName,
+         description: ZZ.description || null,
+         keepCircleShadows: !0 === fZ.keepCircleShadows
+       }
+     }
+     const uZ = "Bloxdhub",
+       qZ = "https://bloxdhub.com/shaders";
+ 
+     function zZ(ZZ) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
+     }
+     const hZ = "Screenshot generation failed.",
+       oZ = "Its screenshots couldn't be generated:";
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L205-L391` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L277-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/200.js#L277-L285) · [Before (L205-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/200.js#L205-L391)

```diff
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(tt)
-       } catch (Bt) {
-         throw new Nt.e("shaderPack:loadNotUtf8", {
-           path: rt
-         }, {
-           cause: Bt
-         })
-       }
-     }
-   },
-   10652: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       forgetOwnShaderPack: () => Qt,
- ... (171 more removed lines; see GitHub link above)
+       return `shaderPacks/${ZZ}/${fZ}.json`
+     }
+ 
+     function cZ(ZZ, fZ, QZ, aZ) {
+       return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
+     }
+ 
+     function bZ(ZZ, fZ, QZ, aZ) {
+       return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/201.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/201.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9)

#### 1. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/201.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/201.js#L2)

```diff
- export const ids = [201];
+ export const ids = [201, 209];
```

#### 2. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/201.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/201.js#L4)

```diff
-   10617: (tt, rt, Bt) => {
+   10884: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/201.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/201.js#L6)

```diff
-       loadPageShaderPackCompiler: () => ir
+       SHADER_PACK_PRESETS: () => rZ,
+       isShaderPackPreset: () => NZ,
+       loadShaderPackPreset: () => IZ,
+       shippedPresetOf: () => gZ,
+       toStoredPreset: () => CZ,
+       turnOffFailedPreset: () => vZ,
+       withCurrentPreset: () => KZ
```

#### 4. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L8` → after: `L14-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L14-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/201.js#L14-L218) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/201.js#L8)

```diff
-     var kt = {};
+     var aZ = QZ(10837),
+       sZ = QZ(10893),
+       GZ = QZ(10897),
+       pZ = QZ(1247),
+       yZ = QZ(6268);
+     const rZ = ["low", "high", "ultra"];
+ 
+     function NZ(ZZ) {
+       return rZ.includes(ZZ)
+     }
+ 
+     function gZ(ZZ) {
+       return NZ(ZZ.preset) ? ZZ.preset : void 0
+     }
+     async function IZ(ZZ) {
+       const {
+ ... (189 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L10-L23` → after: `L220-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L220-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/201.js#L220-L236) · [Before (L10-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/201.js#L10-L23)

```diff
-       G9: () => St,
-       RJ: () => Nt,
-       default: () => et,
-       mrt: () => gt,
-       yrt: () => Lt,
-       initSync: () => ot,
-       It: () => Yt,
-       Yq: () => Dt,
-       Frt: () => dt,
-       prt: () => xt,
-       mC: () => nt,
-       srt: () => Ut,
-       YV: () => Mt,
-       Crt: () => it
+       forgetOwnShaderPack: () => JZ,
+       forgetShaderPackActiveHint: () => tZ,
+       isOtherApiVersion: () => MZ,
+       isShaderPackActive: () => LZ,
+       loadOwnShaderPack: () => nZ,
+       pageShaderPackValidationVersion: () => XZ,
+       reconcileStoredShaderPackHint: () => EZ,
+       removeShaderPack: () => WZ,
+       removeShaderPackIf: () => SZ,
+       replaceShaderPack: () => cZ,
+       restoreOwnShaderPack: () => oZ,
+       saveShaderPack: () => zZ,
+       shaderPackNeedsCheck: () => dZ,
+       storedPackOutcome: () => eZ,
+       storedShaderPackFiles: () => vZ,
+       switchShaderPack: () => hZ,
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L25-L44` → after: `L238-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L238-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/201.js#L238-L255) · [Before (L25-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/201.js#L25-L44)

```diff
-     class St {
-       static __wrap(tt) {
-         const rt = Object.create(St.prototype);
-         return rt.__wbg_ptr = tt, ft.register(rt, rt.__wbg_ptr, rt), rt
-       }
-       __destroy_into_raw() {
-         const tt = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, ft.unregister(this), tt
-       }
-       free() {
-         const tt = this.__destroy_into_raw();
-         qt.MJx2(tt, 0)
-       }
-       get Vrt() {
-         let tt, rt;
-         try {
- ... (4 more removed lines; see GitHub link above)
+     var aZ = QZ(8604),
+       sZ = QZ(8598),
+       GZ = QZ(34),
+       pZ = QZ(6268),
+       yZ = QZ(1093),
+       rZ = QZ(6233),
+       NZ = QZ(10897),
+       gZ = QZ(10859);
+     const IZ = "shaderPackOwn";
+     let CZ = null;
+ 
+     function KZ(ZZ, fZ, QZ) {
+       return {
+         manifest: ZZ.manifest,
+         files: (0, aZ.y)(ZZ.files),
+         validation: fZ,
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L47-L131` → after: `L258-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L258-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/201.js#L258-L296) · [Before (L47-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/201.js#L47-L131)

```diff
-       get features() {
-         const tt = qt.oq6K(this.__wbg_ptr);
-         var rt = Zt(tt[0], tt[1]);
-         return qt.xD59(tt[0], 4 * tt[1], 4), rt
-       }
-       get hooks() {
-         const tt = qt.MI4u(this.__wbg_ptr);
-         var rt = Xt(tt[0], tt[1]).slice();
-         return qt.xD59(tt[0], 1 * tt[1], 1), rt
-       }
-       mapValidationMessage(tt, rt, Bt, kt, St) {
-         let Nt, gt;
-         try {
-           const Dt = qt.lWxU(this.__wbg_ptr, tt, rt, Bt, Kt(kt), Kt(St));
-           var Lt = Dt[0],
-             Yt = Dt[1];
- ... (69 more removed lines; see GitHub link above)
+     }
+ 
+     function vZ(ZZ) {
+       return Object.keys(ZZ.files).map((fZ => ({
+         path: fZ,
+         source: ZZ.files[fZ]
+       })))
+     }
+     let uZ = Promise.resolve();
+ 
+     function qZ(ZZ) {
+       const fZ = uZ.then(ZZ);
+       return uZ = fZ.catch((() => {})), fZ
+     }
+ 
+     function zZ(ZZ, fZ) {
+ ... (23 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L135-L137` → after: `L300-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L300-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/201.js#L300-L313) · [Before (L135-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/201.js#L135-L137)

```diff
-       const tt = qt.znU6();
-       var rt = Zt(tt[0], tt[1]);
-       return qt.xD59(tt[0], 4 * tt[1], 4), rt
+       return qZ((async () => {
+         await GZ.g.removeItem(IZ)
+       }))
+     }
+ 
+     function cZ(ZZ, fZ, QZ) {
+       return qZ((async () => JSON.stringify(await (0, NZ.c)()) === JSON.stringify(ZZ) && (null === fZ ? (await AZ(), !0) : bZ(fZ, QZ))))
+     }
+     async function bZ(ZZ, fZ) {
+       const QZ = await GZ.g.setItem(NZ.b, ZZ);
+       return QZ && iZ(ZZ, fZ), QZ
+     }
+     async function AZ() {
+       await GZ.g.removeItem(NZ.b), (0, yZ.h)(null)
```

#### 9. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L141-L143` → after: `L317-L381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L317-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/201.js#L317-L381) · [Before (L141-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/201.js#L141-L143)

```diff
-       const tt = qt.l4Z9();
-       var rt = Zt(tt[0], tt[1]);
-       return qt.xD59(tt[0], 4 * tt[1], 4), rt
+       return qZ(AZ)
+     }
+ 
+     function SZ(ZZ) {
+       return qZ((async () => {
+         const fZ = await (0, NZ.c)(!0);
+         return !(null === fZ || !ZZ(fZ)) && (await AZ(), !0)
+       }))
+     }
+ 
+     function LZ(ZZ, fZ) {
+       return "active" === eZ(ZZ, fZ).kind
+     }
+ 
+     function eZ(ZZ, fZ) {
+       var QZ;
+ ... (49 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L147-L766` → after: `L385-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L385-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/201.js#L385-L391) · [Before (L147-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/201.js#L147-L766)

```diff
-       qt.zcBC()
-     }
- 
-     function Dt(tt, rt, Bt, kt, St) {
-       let Nt, gt;
-       try {
-         const Dt = pt(tt, qt.z5Kb),
-           dt = zt,
-           xt = Ft(rt, qt.z5Kb),
-           nt = zt,
-           Ut = pt(Bt, qt.z5Kb),
-           Mt = zt,
-           it = Ft(kt, qt.z5Kb),
-           Wt = zt,
-           ft = function(tt, rt) {
-             const Bt = rt(1 * tt.length, 1) >>> 0;
- ... (604 more removed lines; see GitHub link above)
+       return qZ((async () => {
+         (0, yZ.h)(null)
+       }))
+     }
+ 
+     function iZ(ZZ, fZ) {
+       null !== ZZ && LZ(ZZ, fZ) && !(0, rZ.shaderPackPresetTestStopsForcing)(ZZ) ? (0, yZ.h)(null !== (0, pZ.k)(ZZ) ? "builtIn" : "active") : (0, yZ.h)(null)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/202.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/202.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9)

#### 1. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L2)

```diff
- export const ids = [202, 301];
+ export const ids = [202];
```

#### 2. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L4)

```diff
-   41603: (tt, rt, Bt) => {
+   10843: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => Nt,
-       reportCappedWasmFailure: () => Yt,
-       reportUncappedWasmFailure: () => Lt,
-       reportWasmCrash: () => St,
-       reportWasmFailure: () => gt
+       loadPageShaderPackCompiler: () => vf
```

#### 4. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L12-L15` → after: `L8-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L8-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L8-L111) · [Before (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L12-L15)

```diff
-     var kt = Bt(2362);
- 
-     function St(tt) {
-       (0, kt.reportClientError)("wasm_load", tt.message, tt.code)
+     var aZ = {};
+     QZ.r(aZ), QZ.d(aZ, {
+       i_: () => sZ,
+       bY: () => GZ,
+       default: () => TZ,
+       gfZ: () => pZ,
+       IfZ: () => yZ,
+       initSync: () => FZ,
+       XQ: () => rZ,
+       EY: () => NZ,
+       CfZ: () => gZ,
+       KfZ: () => IZ,
+       Lk: () => CZ,
+       vfZ: () => KZ,
+       GV: () => vZ,
+       ufZ: () => uZ
+ ... (88 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L19-L22` → after: `L114-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L114-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L114-L131) · [Before (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L19-L22)

```diff
-     function gt(tt, rt, Bt, St) {
-       (0, kt.reportClientError)(tt, rt, Bt, !1, kt.MAX_ERRORS_PER_VISIT, {
-         context: St
-       })
+     function GZ(ZZ, fZ, QZ, aZ, GZ, pZ, yZ) {
+       const rZ = EZ(ZZ, DZ.hd2T),
+         NZ = YZ,
+         gZ = EZ(fZ, DZ.hd2T),
+         IZ = YZ,
+         CZ = EZ(QZ, DZ.hd2T),
+         KZ = YZ,
+         vZ = dZ(aZ, DZ.hd2T),
+         uZ = YZ,
+         qZ = EZ(GZ, DZ.hd2T),
+         zZ = YZ,
+         hZ = EZ(pZ, DZ.hd2T),
+         oZ = YZ,
+         nZ = EZ(yZ, DZ.hd2T),
+         JZ = YZ,
+         cZ = DZ.vghp(rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ);
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L25-L28` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L134-L137) · [Before (L25-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L25-L28)

```diff
-     function Lt(tt, rt, Bt, St) {
-       (0, kt.reportClientError)(tt, rt, Bt, !1, 1 / 0, {
-         context: St
-       })
+     function pZ() {
+       const ZZ = DZ.g4kc();
+       var fZ = oZ(ZZ[0], ZZ[1]);
+       return DZ.NNxW(ZZ[0], 4 * ZZ[1], 4), fZ
```

#### 7. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L31-L34` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L140-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L140-L143) · [Before (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L31-L34)

```diff
-     function Yt(tt, rt, Bt, St) {
-       (0, kt.reportClientError)(tt, rt, Bt, !1, Nt, {
-         context: St
-       })
+     function yZ() {
+       const ZZ = DZ.wi9s();
+       var fZ = oZ(ZZ[0], ZZ[1]);
+       return DZ.NNxW(ZZ[0], 4 * ZZ[1], 4), fZ
```

#### 8. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L47` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L147) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L47)

```diff
-       return gt()('(()=>{var tt={d:(rt,Bt)=>{for(var kt in Bt)tt.o(Bt,kt)&&!tt.o(rt,kt)&&Object.defineProperty(rt,kt,{enumerable:!0,get:Bt[kt]})},o:(tt,rt)=>Object.prototype.hasOwnProperty.call(tt,rt),r:tt=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t … [truncated]
+       DZ.yawk()
```

#### 9. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L54-L61` → after: `L150-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L150-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L150-L173) · [Before (L54-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L54-L61)

```diff
-     function nt() {
-       return xt ??= (async () => (0, Dt.e)((() => (0, Yt.F)(new URL(new URL(new Bt.U(Bt(41624)).href, globalThis.location?.href).href), (0, dt.c)("bloxd_wasm_textures", "optional")))))().catch((tt => {
-         throw function(tt, rt) {
-           return new Error(`${tt}: ${rt instanceof Error?`${rt.name}: ${rt.message}`:String(rt)}`, {
-             cause: rt
-           })
-         }((0, Yt.K)(tt), tt)
-       })), xt
+     function NZ(ZZ, fZ, QZ, aZ, sZ) {
+       let GZ, pZ;
+       try {
+         const NZ = EZ(ZZ, DZ.hd2T),
+           gZ = YZ,
+           IZ = dZ(fZ, DZ.hd2T),
+           CZ = YZ,
+           KZ = EZ(QZ, DZ.hd2T),
+           vZ = YZ,
+           uZ = dZ(aZ, DZ.hd2T),
+           qZ = YZ,
+           zZ = function(ZZ, fZ) {
+             const QZ = fZ(1 * ZZ.length, 1) >>> 0;
+             return LZ().set(ZZ, QZ / 1), YZ = ZZ.length, QZ
+           }(sZ, DZ.hd2T),
+           hZ = YZ,
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L69` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L177-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L177-L183) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L69)

```diff
-       return "undefined" === typeof WebAssembly
+       let ZZ, fZ;
+       try {
+         const QZ = DZ.SMQH();
+         return ZZ = QZ[0], fZ = QZ[1], bZ(QZ[0], QZ[1])
+       } finally {
+         DZ.NNxW(ZZ, fZ, 1)
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L76` → after: `L187-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L187-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L187-L196) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L76)

```diff
-       return "" === tt ? [] : tt.split("\0")
+       let fZ, QZ;
+       try {
+         const GZ = DZ.sd7Y(ZZ);
+         var aZ = GZ[0],
+           sZ = GZ[1];
+         if (GZ[3]) throw aZ = 0, sZ = 0, tZ(GZ[2]);
+         return fZ = aZ, QZ = sZ, bZ(aZ, sZ)
+       } finally {
+         DZ.NNxW(fZ, QZ, 1)
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L79-L81` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L199-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L199-L200) · [Before (L79-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L79-L81)

```diff
-     function Xt(tt) {
-       if ("" !== tt)
-         for (const rt of tt.split("\n")) console.error(rt)
+     function CZ() {
+       return DZ.nEFH() >>> 0
```

#### 13. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L84-L129` → after: `L203-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L203-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L203-L210) · [Before (L84-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L84-L129)

```diff
-     function Qt(tt, rt) {
-       return async function(tt, rt) {
-         const Bt = Object.keys(tt),
-           kt = [],
-           St = new Map,
-           Nt = new Uint32Array(Bt.length);
-         for (const [gt, Lt] of Bt.entries()) {
-           const {
-             url: rt
-           } = tt[Lt];
-           St.has(rt) || (St.set(rt, kt.length), kt.push(rt)), Nt[gt] = St.get(rt)
-         }
-         return {
-           sources: await rt(kt),
-           names: Bt.join("\0"),
-           sourceOfName: Nt
- ... (30 more removed lines; see GitHub link above)
+     function KZ() {
+       let ZZ, fZ;
+       try {
+         const QZ = DZ.vU6e();
+         return ZZ = QZ[0], fZ = QZ[1], bZ(QZ[0], QZ[1])
+       } finally {
+         DZ.NNxW(ZZ, fZ, 1)
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L133-L134` → after: `L214-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L214-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L214-L227) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L133-L134)

```diff
-       const Bt = Wt.l.from(tt, rt ? Wt.k.Optional : Wt.k.Error);
-       return Bt.code !== Wt.k.Fetch && Bt.code !== Wt.k.Error && (0, Mt.g)(Bt.message), Bt
+       let QZ, aZ;
+       try {
+         const pZ = EZ(ZZ, DZ.hd2T),
+           yZ = YZ,
+           rZ = dZ(fZ, DZ.hd2T),
+           NZ = YZ,
+           gZ = DZ.Pw3l(pZ, yZ, rZ, NZ);
+         var sZ = gZ[0],
+           GZ = gZ[1];
+         if (gZ[3]) throw sZ = 0, GZ = 0, tZ(gZ[2]);
+         return QZ = sZ, aZ = GZ, bZ(sZ, GZ)
+       } finally {
+         DZ.NNxW(QZ, aZ, 1)
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L138-L144` → after: `L231-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L231-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L231-L239) · [Before (L138-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L138-L144)

```diff
-       return tt.message ? new Error(`the texture worker failed: ${tt.message}`) : new Wt.l(Wt.k.Load, "the texture worker failed to start")
-     }
-     class Ot {
-       constructor(tt) {
-         this.worker = tt, this.failure = void 0, this.abandonStep = null, tt.addEventListener("error", (tt => {
-           tt.preventDefault(), this.failure ??= ht(tt)
-         }))
+       let fZ, QZ;
+       try {
+         const GZ = DZ.BPAW(hZ(ZZ));
+         var aZ = GZ[0],
+           sZ = GZ[1];
+         if (GZ[3]) throw aZ = 0, sZ = 0, tZ(GZ[2]);
+         return fZ = aZ, QZ = sZ, bZ(aZ, sZ)
+       } finally {
+         DZ.NNxW(fZ, QZ, 1)
```

#### 16. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L146-L185` → after: `L241-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L241-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L241-L268) · [Before (L146-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L146-L185)

```diff
-       static async generateRequired(tt, rt, Bt, Nt) {
-         let gt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Wt.e,
-           Yt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const Dt = function() {
-           if (it()) return "this browser has no WebAssembly";
-           const tt = (0, Ut.n)();
-           return "compile" === tt || "instantiate" === tt ? `the core wasm didn't load here (${(0,Ut.h)()})` : null
-         }();
-         if (null !== Dt) throw wt(new Wt.l(Wt.k.Load, Dt), !1);
-         let dt;
-         const xt = new AbortController;
-         try {
-           dt = new Ot(function() {
-             try {
-               return new Lt
-             } catch (tt) {
- ... (24 more removed lines; see GitHub link above)
+     }
+ 
+     function qZ() {
+       return {
+         __proto__: null,
+         knYh: {
+           __proto__: null,
+           DQIe: function(ZZ, fZ) {
+             return hZ(Error(bZ(ZZ, fZ)))
+           },
+           m6Yu: function(ZZ) {
+             return null === eZ(ZZ)
+           },
+           yQgP: function(ZZ) {
+             return "string" === typeof eZ(ZZ)
+           },
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L187-L204` → after: `L270-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L270-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L270-L273) · [Before (L187-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L187-L204)

```diff
-                 for (const Ut in tt) {
-                   const rt = tt[Ut];
-                   gt.push(Nt(Ut));
-                   const Bt = (rt.transTex ? 1 : 0) | (rt.Mn ? 2 : 0) | (rt.particlesIgnoreBlack ? 4 : 0),
-                     kt = "string" === typeof rt.itemTexture ? Nt(rt.itemTexture) : 4294967295,
-                     St = `${Bt},${kt}`,
-                     xt = rt.textureInfo,
-                     nt = Yt.get(xt);
-                   if ((null === nt || void 0 === nt ? void 0 : nt.fields) !== St)
-                     if (Yt.set(xt, {
-                         entry: dt++,
-                         fields: St
-                       }), gt.push(1, Bt, kt), "string" === typeof xt) gt.push(1, Nt(xt));
-                     else if (Array.isArray(xt)) {
-                     gt.push(3, xt.length);
-                     for (const tt of xt) "string" === typeof tt ? gt.push(0, Nt(tt)) : "number" === typeof tt ? (gt.push(2, Lt.length), Lt.push(tt)) : (gt.push(1), Dt(tt, Ut))
- ... (2 more removed lines; see GitHub link above)
+                 for (; pZ < aZ; pZ++) {
+                   const fZ = ZZ.charCodeAt(pZ);
+                   if (fZ > 127) break;
+                   GZ[sZ + pZ] = fZ
```

#### 18. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L206-L214` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L275-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L275-L278) · [Before (L206-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L206-L214)

```diff
-                 const xt = [];
-                 for (const Ut in rt) xt.push(Nt(Ut), rt[Ut]);
-                 const nt = new Uint32Array(Bt.map(Nt));
-                 return {
-                   strings: kt.join("\0"),
-                   blocks: new Uint32Array(gt),
-                   numbers: new Float64Array(Lt),
-                   index: new Uint32Array(xt),
-                   armour: nt
+                 if (pZ !== aZ) {
+                   0 !== pZ && (ZZ = ZZ.slice(pZ)), sZ = QZ(sZ, aZ, aZ = pZ + 3 * ZZ.length, 1) >>> 0;
+                   const fZ = LZ().subarray(sZ + pZ, sZ + aZ);
+                   pZ += UZ.encodeInto(ZZ, fZ).written, sZ = QZ(sZ, aZ, pZ, 1) >>> 0
```

#### 19. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L216-L255` → after: `L280-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L280-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L280-L301) · [Before (L216-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L216-L255)

```diff
-               }(tt, rt, kt.e.map(St.e));
-               return {
-                 inputs: Nt,
-                 sources: await Qt(Bt, xt.signal)
-               }
-             })(),
-             [Mt, {
-               inputs: it,
-               sources: Kt
-             }] = await Promise.all([Dt, Ut]),
-             Zt = [it.blocks.buffer, it.numbers.buffer, it.index.buffer, it.armour.buffer, Kt.sourceOfName.buffer];
-           for (const tt of Kt.sources) Zt.push(tt.buffer);
-           const wt = [],
-             {
-               assets: ht,
-               layerCap: jt,
- ... (24 more removed lines; see GitHub link above)
+                 return YZ = pZ, sZ
+               }(aZ, DZ.hd2T, DZ.iDBc),
+               pZ = YZ;
+             cZ().setInt32(ZZ + 4, pZ, !0), cZ().setInt32(ZZ + 0, GZ, !0)
+           },
+           N6b4: function(ZZ, fZ) {
+             throw new Error(bZ(ZZ, fZ))
+           },
+           we9L: function(ZZ, fZ) {
+             return eZ(ZZ).charCodeAt(fZ >>> 0)
+           },
+           nPl8: function(ZZ, fZ) {
+             console.error(bZ(ZZ, fZ))
+           },
+           t0bK: function(ZZ) {
+             return eZ(ZZ).length
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L262-L336` → after: `L305-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L305-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L305-L315) · [Before (L262-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L262-L336)

```diff
-       async generateOptional() {
-         let tt;
-         try {
-           tt = await this.request({
-             type: "optional"
-           }, [])
-         } catch (rt) {
-           throw wt(rt, !0)
-         } finally {
-           this.terminate()
-         }
-         return Xt(tt.warnings),
-           function(tt) {
-             let {
-               blocks: rt,
-               counts: Bt,
- ... (59 more removed lines; see GitHub link above)
+     }
+     Symbol.dispose && (sZ.prototype[Symbol.dispose] = sZ.prototype.free);
+     const zZ = "undefined" === typeof FinalizationRegistry ? {
+       register: () => {},
+       unregister: () => {}
+     } : new FinalizationRegistry((ZZ => DZ.jXxS(ZZ, 1)));
+ 
+     function hZ(ZZ) {
+       XZ === MZ.length && MZ.push(MZ.length + 1);
+       const fZ = XZ;
+       return XZ = MZ[fZ], MZ[fZ] = ZZ, fZ
```

#### 21. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L340` → after: `L319-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L319-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L319-L323) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L340)

```diff
-       return rt > 0 ? `${tt}, its module's memory ${Math.round(rt/2**20)} MiB` : tt
+       ZZ >>>= 0;
+       const QZ = cZ(),
+         aZ = [];
+       for (let sZ = ZZ; sZ < ZZ + 4 * fZ; sZ += 4) aZ.push(tZ(QZ.getUint32(sZ, !0)));
+       return aZ
```

#### 22. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L352-L353` → after: `L326-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L326-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L326-L349) · [Before (L352-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L352-L353)

```diff
-     function Nt(tt) {
-       return (tt / St).toFixed(1)
+     function nZ(ZZ, fZ) {
+       return ZZ >>>= 0, LZ().subarray(ZZ / 1, ZZ / 1 + fZ)
+     }
+     let JZ = null;
+ 
+     function cZ() {
+       return null !== JZ && JZ.buffer === DZ.memory.buffer || (JZ = new DataView(DZ.memory.buffer)), JZ
+     }
+ 
+     function bZ(ZZ, fZ) {
+       return function(ZZ, fZ) {
+         PZ += fZ, PZ >= HZ && (iZ = new TextDecoder("utf-8", {
+           ignoreBOM: !0,
+           fatal: !0
+         }), iZ.decode(), PZ = fZ);
+         return iZ.decode(LZ().subarray(ZZ, ZZ + fZ))
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L366-L368` → after: `L353-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L353-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L353-L368) · [Before (L366-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L366-L368)

```diff
-       if (tt instanceof WebAssembly.RuntimeError) return !0;
-       const rt = tt instanceof Error ? tt.stack : void 0;
-       return "string" === typeof rt && St.test(rt)
+       return MZ[ZZ]
+     }
+     let MZ = new Array(1024).fill(void 0);
+     MZ.push(void 0, null, !0, !1);
+     let XZ = MZ.length;
+ 
+     function dZ(ZZ, fZ) {
+       const QZ = fZ(4 * ZZ.length, 4) >>> 0;
+       return (null !== WZ && 0 !== WZ.byteLength || (WZ = new Uint32Array(DZ.memory.buffer)), WZ).set(ZZ, QZ / 4), YZ = ZZ.length, QZ
+     }
+ 
+     function EZ(ZZ, fZ) {
+       const QZ = fZ(4 * ZZ.length, 4) >>> 0,
+         aZ = cZ();
+       for (let sZ = 0; sZ < ZZ.length; sZ++) aZ.setUint32(QZ + 4 * sZ, hZ(ZZ[sZ]), !0);
+       return YZ = ZZ.length, QZ
```

#### 24. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L373-L380` → after: `L372-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L372-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L372-L389) · [Before (L373-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L373-L380)

```diff
-       var rt;
-       let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(tt instanceof Error) || !gt.test(tt.message)) return {};
-       if (!("detached" in Bt)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, kt.Y)(null === (rt = (0, kt.S)(Bt, "detached")) || void 0 === rt ? void 0 : rt.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       const fZ = eZ(ZZ);
+       return function(ZZ) {
+         ZZ < 1028 || (MZ[ZZ] = XZ, XZ = ZZ)
+       }(ZZ), fZ
+     }
+     let iZ = new TextDecoder("utf-8", {
+       ignoreBOM: !0,
+       fatal: !0
+     });
+     iZ.decode();
+     const HZ = 2146435072;
+     let PZ = 0;
+     const UZ = new TextEncoder;
+     "encodeInto" in UZ || (UZ.encodeInto = function(ZZ, fZ) {
+       const QZ = UZ.encode(ZZ);
+       return fZ.set(QZ), {
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L386-L396` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L399-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L399-L405) · [Before (L386-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L386-L396)

```diff
-       let rt = "[object Object]";
-       try {
-         rt = String(tt)
-       } catch {}
-       if ("[object Object]" !== rt) return rt;
-       try {
-         var Bt, kt;
-         return null !== (Bt = null === (kt = JSON.stringify(tt)) || void 0 === kt ? void 0 : kt.slice(0, Yt)) && void 0 !== Bt ? Bt : rt
-       } catch {
-         return rt
-       }
+       if (void 0 !== DZ) return DZ;
+       void 0 !== ZZ && (Object.getPrototypeOf(ZZ) === Object.prototype ? ({
+         module: ZZ
+       } = ZZ) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const fZ = qZ();
+       ZZ instanceof WebAssembly.Module || (ZZ = new WebAssembly.Module(ZZ));
+       return OZ(new WebAssembly.Instance(ZZ, fZ), ZZ)
```

#### 26. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L398-L406` → after: `L407-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L407-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L407-L421) · [Before (L398-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L398-L406)

```diff
-   },
-   41596: tt => {
-     tt.exports = function(tt, rt, Bt, kt) {
-       var St = self || window;
-       try {
-         try {
-           var Nt;
-           try {
-             Nt = new St.Blob([tt])
+     async function TZ(ZZ) {
+       if (void 0 !== DZ) return DZ;
+       void 0 !== ZZ && (Object.getPrototypeOf(ZZ) === Object.prototype ? ({
+         module_or_path: ZZ
+       } = ZZ) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
+       const fZ = qZ();
+       ("string" === typeof ZZ || "function" === typeof Request && ZZ instanceof Request || "function" === typeof URL && ZZ instanceof URL) && (ZZ = fetch(ZZ));
+       const {
+         instance: QZ,
+         module: aZ
+       } = await async function(ZZ, fZ) {
+         if ("function" === typeof Response && ZZ instanceof Response) {
+           if (!ZZ.ok) throw new Error(`failed to fetch Wasm: ${ZZ.status} ${ZZ.statusText} fetching '${ZZ.url}'`);
+           if ("function" === typeof WebAssembly.instantiateStreaming) try {
+             return await WebAssembly.instantiateStreaming(ZZ, fZ)
```

#### 27. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L408` → after: `L423-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L423-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L423-L432) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L408)

```diff
-             (Nt = new(St.BlobBuilder || St.WebKitBlobBuilder || St.MozBlobBuilder || St.MSBlobBuilder)).append(tt), Nt = Nt.getBlob()
+             if (! function(ZZ) {
+                 switch (ZZ) {
+                   case "basic":
+                   case "cors":
+                   case "default":
+                     return !0
+                 }
+                 return !1
+               }(ZZ.type) || "application/wasm" === ZZ.headers.get("Content-Type")) throw QZ;
+             console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", QZ)
```

#### 28. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L410-L415` → after: `L434-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L434-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L434-L441) · [Before (L410-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L410-L415)

```diff
-           var gt = St.URL || St.webkitURL,
-             Lt = gt.createObjectURL(Nt),
-             Yt = new St[rt](Lt, Bt);
-           return gt.revokeObjectURL(Lt), Yt
-         } catch (Dt) {
-           return new St[rt]("data:application/javascript,".concat(encodeURIComponent(tt)), Bt)
+           const aZ = await ZZ.arrayBuffer();
+           return await WebAssembly.instantiate(aZ, fZ)
+         } {
+           const QZ = await WebAssembly.instantiate(ZZ, fZ);
+           return QZ instanceof WebAssembly.Instance ? {
+             instance: QZ,
+             module: ZZ
+           } : QZ
```

#### 29. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L417-L419` → after: `L443-L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L443-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L443-L453) · [Before (L417-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L417-L419)

```diff
-       } catch (Dt) {
-         if (!kt) throw Error("Inline worker is not supported");
-         return new St[rt](kt, Bt)
+       }(await ZZ, fZ);
+       return OZ(QZ, aZ)
+     }
+     var RZ = QZ(3420),
+       mZ = QZ(10848);
+     class lZ extends Error {
+       stage;
+       constructor(ZZ, fZ) {
+         super((0, RZ.r)(ZZ, fZ), {
+           cause: fZ
+         }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ZZ
```

#### 30. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L422-L434` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L456-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L456-L457) · [Before (L422-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L422-L434)

```diff
-   },
-   41624: (tt, rt, Bt) => {
-     tt.exports = Bt.p + "static/media/bloxd_wasm_textures_bg.24e5a039cad9c7228c04.wasm"
-   },
-   41616: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => Yt,
-       i: () => Dt,
-       m: () => dt,
-       o: () => Nt
-     });
-     var kt = Bt(3318);
-     let St = null;
+     let xZ = null,
+       wZ = null;
```

#### 31. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L437-L443` → after: `L460-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L460-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L460-L465) · [Before (L437-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L437-L443)

```diff
-       if (null === St) {
-         const tt = (0, kt.h)((tt => {
-           tt()
-         }));
-         St = {
-           core: tt,
-           optional: tt
+       return xZ ? Promise.resolve(xZ) : (wZ || (wZ = async function() {
+         let ZZ;
+         try {
+           ZZ = await (0, RZ.u)(new QZ.U(QZ(10853)), (0, mZ.e)("bloxd_wasm_shader_pack", "optional"))
+         } catch (fZ) {
+           throw new lZ((0, RZ.w)(fZ), fZ)
```

#### 32. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L445` → after: `L467-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L467-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L467-L477) · [Before (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L445)

```diff
-       }
+         try {
+           await TZ({
+             module_or_path: ZZ
+           })
+         } catch (fZ) {
+           throw new lZ("instantiate", fZ)
+         }
+         return xZ = aZ, xZ
+       }(), wZ.then(void 0, (() => {
+         wZ = null
+       }))), wZ)
```

#### 33. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L449-L454` → after: `L482-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L482-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L482-L492) · [Before (L449-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L449-L454)

```diff
-       return (0, kt.h)((rt => {
-         const Bt = () => {
-           rt()
-         };
-         (0, kt.q)(tt, Bt, Bt)
-       }))
+       let [fZ, QZ, aZ, sZ] = ZZ;
+       const GZ = {
+         file: fZ,
+         line: QZ,
+         message: aZ
+       };
+       return sZ && (GZ.variants = sZ.map(BZ.g)), GZ
+     }
+ 
+     function ff(ZZ) {
+       return JSON.parse(ZZ).map(Zf)
```

#### 34. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L458-L468` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L496-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L496-L497) · [Before (L458-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L458-L468)

```diff
-       return (0, kt.h)(((Bt, St) => {
-         const Nt = () => {
-           let tt;
-           try {
-             tt = rt()
-           } catch (Nt) {
-             return void St(Nt)
-           }(0, kt.q)(tt, Bt, St)
-         };
-         (0, kt.q)(tt, Nt, Nt)
-       }))
+       if (!Number.isInteger(ZZ) || ZZ < 0 || ZZ > 4294967295) throw new Error(`${fZ} ${ZZ} is not a whole number from 0 to 4294967295`);
+       return ZZ
```

#### 35. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L472-L474` → after: `L501-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L501-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L501-L513) · [Before (L472-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L472-L474)

```diff
-       if (null === St) return tt();
-       const rt = Lt(St.core, tt);
-       return St.core = gt(rt), rt
+       return [ZZ.named.map((ZZ => ZZ.name)), Uint32Array.from(ZZ.named, (ZZ => Qf(ZZ.id, "Texture ID")))]
+     }
+     const sf = new WeakMap;
+     const Gf = new WeakMap,
+       pf = new WeakSet;
+ 
+     function yf(ZZ, fZ) {
+       if (pf.has(ZZ)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+       try {
+         return fZ()
+       } catch (QZ) {
+         throw QZ instanceof WebAssembly.RuntimeError && pf.add(ZZ), QZ
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L478-L492` → after: `L517-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L517-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L517-L536) · [Before (L478-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L478-L492)

```diff
-       if (null === St) return tt();
-       const rt = St.optional,
-         Bt = Lt((0, kt.h)((tt => {
-           const Bt = () => {
-               tt()
-             },
-             Nt = () => {
-               (0, kt.q)((0, kt.h)((tt => {
-                 const rt = () => {
-                   const Bt = St?.core;
-                   if (void 0 === Bt) return void tt();
-                   const Nt = () => {
-                     St?.core === Bt ? tt() : rt()
-                   };
-                   (0, kt.q)(Bt, Nt, Nt)
+       let fZ = Gf.get(ZZ);
+       if (!fZ) {
+         let QZ, aZ;
+         fZ = {
+           bY: (fZ, QZ) => yf(ZZ, (() => function(ZZ, fZ, QZ) {
+             const aZ = ZZ.bY(fZ.map((ZZ => ZZ.path)), fZ.map((ZZ => ZZ.source)), ...af(QZ), QZ.aliases.map((ZZ => ZZ.name)), QZ.aliases.map((ZZ => ZZ.texture)), QZ.aliases.map((ZZ => ZZ.kind)));
+             let sZ = !1;
+             try {
+               const ZZ = aZ.validationModuleCodes,
+                 fZ = Array.from(aZ.validationModuleKeys, ((fZ, QZ) => ({
+                   key: (0, BZ.g)(fZ),
+                   code: ZZ[QZ]
+                 }))),
+                 QZ = {
+                   errors: ff(aZ.qfZ),
+                   offInStrict: ff(aZ.zfZ),
+ ... (4 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L494-L499` → after: `L538-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L538-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L538-L579) · [Before (L494-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L494-L499)

```diff
-                 rt()
-               })), Bt, Bt)
-             };
-           (0, kt.q)(rt, Nt, Nt)
-         })), tt);
-       return St.optional = gt(Bt), Bt
+               return fZ.forEach(((ZZ, fZ) => {
+                 sf.set(ZZ, {
+                   pack: aZ,
+                   index: fZ
+                 })
+               })), sZ = fZ.length > 0, QZ
+             } finally {
+               sZ || aZ.free()
+             }
+           }(ZZ, fZ, QZ))),
+           mapValidationMessage: (fZ, QZ) => {
+             const aZ = sf.get(fZ);
+             if (!aZ) throw new Error("mapValidationMessage takes a validation module this compiler made");
+             return Zf(JSON.parse(yf(ZZ, (() => aZ.pack.mapValidationMessage(aZ.index, QZ.lineNum, QZ.linePos, QZ.message, QZ.type)))))
+           },
+           EY: fZ => yf(ZZ, (() => function(ZZ, fZ) {
+ ... (26 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L503` → after: `L588-L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L588-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L588-L606) · [Before (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L503)

```diff
-       return null !== St
+       return Kf ??= async function() {
+         if ("undefined" === typeof WebAssembly) return uf("unsupported", "This browser has no WebAssembly"), null;
+         const ZZ = (0, If.e)().then((() => !0), (ZZ => (console.error("Could not load the shader pack textures, so shader packs can't run", ZZ), !1)));
+         try {
+           await (0, gf.m)();
+           const fZ = await async function() {
+             let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jZ;
+             return rf(await ZZ())
+           }();
+           return await ZZ ? fZ : null
+         } catch (fZ) {
+           const ZZ = fZ instanceof Error ? fZ.message : String(fZ);
+           return uf(Nf.d[fZ instanceof lZ ? fZ.stage : "instantiate"], ZZ), null
+         }
+       }(), Kf
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L506` → after: `L609-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L609-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L609-L612) · [Before (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L506)

```diff
-   10625: (tt, rt, Bt) => {
+   10853: (ZZ, fZ, QZ) => {
+     ZZ.exports = QZ.p + "static/media/bloxd_wasm_shader_pack_bg.97a2626a597458b2ece6.wasm"
+   },
+   10848: (ZZ, fZ, QZ) => {
```

#### 40. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L508` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L614) · [Before (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L508)

```diff
-       c: () => gt
+       e: () => pZ
```

#### 41. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L510` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L616) · [Before (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L510)

```diff
-     var kt = Bt(3304);
+     var aZ = QZ(3420);
```

#### 42. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L512-L523` → after: `L618-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L618-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L618-L629) · [Before (L512-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L512-L523)

```diff
-       bloxd_wasm: () => "5f7389f643962d30e875121f9d26d13dc41ab75955bbdc9c9d83d76cda7fa151",
-       bloxd_wasm_client: () => "990ebe5a5d70b6b140df244d39bf2a36d87317efc80687fde6fce4d7b4b2c60b",
-       bloxd_wasm_workers: () => "c79f956ada8c073baa8b706d63f7e27f754d249d68bf6c77046487f7f185f69e",
-       bloxd_wasm_models: () => "0d2b29a44b7a68a5cbc5f27bc9f4f943589a92489cf76c409699f33c466f1482",
-       bloxd_wasm_webgpu: () => "328bc911e6c7b61e1ba346d71950fc655bbf4f32cc37f3687a603d9347f66086",
-       bloxd_wasm_webgl: () => "4e99985893ec8e3b0d720390c6f9bdb4493d945d989a027bed82a3ee3c81ea56",
-       bloxd_wasm_webgl1: () => "9163bf7230ad525ce190bba4907a800f735e5a1516499727037531045ff6d020",
-       bloxd_wasm_replay: () => "b3bf9661bddf195ab704d231fc26b010701258615c5fe16bf90b9618ca6abb5b",
-       bloxd_wasm_recorder: () => "0eb91aeae1cacde729fd4c5ee43dd3df8326a3a80cf5303c5ee977ee01355214",
-       bloxd_wasm_anim: () => "28a0c4feaa7d2beb551d2cca0e97647691cdaf5c0ebe9e36d5e86eab0d5f1817",
-       bloxd_wasm_textures: () => "06e4393b0098acbc8fbae8d661d0569cf71d862a61ad7de0957663e882848793",
-       bloxd_wasm_shader_pack: () => "9afb7c672cf3e7b4c63b97df1c3e79ec7209fc784e1e701257c7533ca37d955c"
+       bloxd_wasm: () => "caa608396c8713548fbee8c29eca1e89d158f93c91387b98316a0e3bd5e622f7",
+       bloxd_wasm_client: () => "227b6033f90ad701e7716d760b9899e39e169ea43d59169be86b702d5f6f6fa1",
+       bloxd_wasm_workers: () => "13d1b5bd74498a4f4658b13f1b15cd24229c4c121a65725b967801f2c222a35f",
+       bloxd_wasm_models: () => "f7bdd875d7da1ffc88bffad5ab9bf1739a92fa2f4c41b4eccce212df5421fa3f",
+       bloxd_wasm_webgpu: () => "4b5bef39f1af9abd9e4474b48e532ae9079dd9eb1229f2d00c7c9f5a8af35e93",
+       bloxd_wasm_webgl: () => "7cf8853d09e725cf5cdca0347af4ea7f9acd42044f665d3ed7ba89e2d266279d",
+       bloxd_wasm_webgl1: () => "f4adeeb98fa60142263662f49db9e949d5ecf80c7391d0668c03d87c773bf35a",
+       bloxd_wasm_replay: () => "de6678c325b6ad1335c5fd78d00fa910ddca668b800c09525a00cb58c1ed141a",
+       bloxd_wasm_recorder: () => "fe24e1d9a8376a4aceb2be117f2a693e4097d1c8244ec248d1a59bc71014051a",
+       bloxd_wasm_anim: () => "6496e2359def597aa67f0598f7cff6c46d4d24974702936dac36bfab25870b34",
+       bloxd_wasm_textures: () => "be9c33776a389a8ba8ce19aa39e46af820ace291db1215d79d6fee9a8669fd61",
+       bloxd_wasm_shader_pack: () => "1e290de9bd3b6b98b58140f12feb69bcbbe4db3d3b3ab968e9f56555e5c54009"
```

#### 43. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L525` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L631) · [Before (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L525)

```diff
-     var Nt = Bt(7806);
+     var GZ = QZ(8099);
```

#### 44. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L532` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L638) · [Before (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L532)

```diff
-           (0, Nt.o)(tt, rt)
+           (0, GZ.p)(ZZ, fZ)
```

#### 45. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L535` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L641) · [Before (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L535)

```diff
-           (0, Nt.o)(tt, "reload")
+           (0, GZ.p)(ZZ, "reload")
```

#### 46. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L538` → after: `L644-L766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L644-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/202.js#L644-L766) · [Before (L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/202.js#L538)

```diff
-       throw new kt.j(`${tt} has no release digest, so this build refuses it`)
+       throw new aZ.h(`${ZZ} has no release digest, so this build refuses it`)
+     }
+   },
+   10866: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => LZ,
+       d: () => eZ,
+       e: () => AZ,
+       g: () => bZ
+     });
+     var aZ = QZ(6282);
+     const sZ = 8,
+       GZ = 3,
+       pZ = 1,
+       yZ = 2,
+       rZ = 4,
+ ... (107 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/203.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/203.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd)

#### 1. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L2)

```diff
- export const ids = [203];
+ export const ids = [203, 302];
```

#### 2. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4-L7` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L4-L10) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L4-L7)

```diff
-   44089: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => Lt,
-       c: () => Yt
+   42041: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       CAPPED_COUNTS_VISIT_CAP: () => GZ,
+       reportCappedWasmFailure: () => rZ,
+       reportUncappedWasmFailure: () => yZ,
+       reportWasmCrash: () => sZ,
+       reportWasmFailure: () => pZ
```

#### 3. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L9-L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L12) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L9-L12)

```diff
-     var kt = Bt(41616),
-       St = Bt(44092),
-       Nt = Bt(6108),
-       gt = Bt(3097);
+     var aZ = QZ(2379);
```

#### 4. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L14-L15) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L14-L15)

```diff
-     function Lt() {
-       (0, gt.e)() && (0, kt.o)()
+     function sZ(ZZ) {
+       (0, aZ.reportClientError)("wasm_load", ZZ.message, ZZ.code)
```

#### 5. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L18-L19` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L19-L22) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L18-L19)

```diff
-     function Yt() {
-       (0, Nt.h)() && (0, St.l)()
+     function pZ(ZZ, fZ, QZ, sZ) {
+       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, aZ.MAX_ERRORS_PER_VISIT, {
+         context: sZ
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L21-L36` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L24-L27) · [Before (L21-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L21-L36)

```diff
-   },
-   44113: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => Dt,
-       f: () => dt
-     });
-     var kt = Bt(44115),
-       St = Bt(44076),
-       Nt = Bt(6977),
-       gt = Bt(992),
-       Lt = Bt(41861),
-       Yt = Bt(44089);
-     async function Dt(tt, rt) {
-       return await Promise.all([(0, Nt.h)(void 0, !0), (0, gt.k)()]), (0, Yt.b)(), (0, Yt.c)(), (0, kt.s)(tt, St.g, {
-         ...rt,
-         memoryMaximumBytes: (0, Lt.k)()
+ 
+     function yZ(ZZ, fZ, QZ, sZ) {
+       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, 1 / 0, {
+         context: sZ
```

#### 7. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L39-L40` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L30-L34) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L39-L40)

```diff
-     async function dt() {
-       return await (0, Nt.h)(void 0, !0), (0, kt.v)((0, Lt.k)())
+ 
+     function rZ(ZZ, fZ, QZ, sZ) {
+       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, GZ, {
+         context: sZ
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L43-L58` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L37-L39) · [Before (L43-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L43-L58)

```diff
-   44084: (tt, rt, Bt) => {
-     tt.exports = Bt.p + "static/media/bloxd_wasm_models_bg.ccb0fdbdd3561bdc1f19.wasm"
-   },
-   44078: (tt, rt, Bt) => {
-     tt.exports = Bt.p + "static/media/bloxd_wasm_workers_bg.6a140e62cc64ffae6b06.wasm"
-   },
-   44115: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => ft,
-       f: () => Qt,
-       j: () => jt,
-       n: () => it,
-       p: () => ht,
-       s: () => Wt,
-       u: () => Kt,
-       v: () => Xt
+   42024: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       WasmTextureWorker: () => AZ
```

#### 9. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L60-L76` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L41-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L41-L44) · [Before (L60-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L60-L76)

```diff
-     var kt = Bt(3299),
-       St = Bt(3318),
-       Nt = Bt(41616),
-       gt = Bt(10625),
-       Lt = Bt(7806),
-       Yt = Bt(44092);
-     let Dt = null,
-       dt = !1;
-     const xt = new Map,
-       nt = new Map;
-     let Ut = null;
- 
-     function Mt(tt) {
-       const rt = rt => tt.filter((tt => xt.get(tt)?.state === rt)).length,
-         Bt = rt("compiled");
-       return Bt > 0 && Bt === tt.length ? "compiled" : Bt + rt("compiling") > 0 ? "compiling" : "none"
- ... (1 more removed lines; see GitHub link above)
+     var aZ = QZ(461),
+       sZ = QZ(6602),
+       GZ = QZ(42033),
+       pZ = QZ.n(GZ);
```

#### 10. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L79-L87` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L47) · [Before (L79-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L79-L87)

```diff
-       return Ut ?? Mt([...xt.keys()])
-     }
- 
-     function Wt(tt, rt, Bt) {
-       if (null === Dt) Dt = wt(tt, rt, Bt?.memoryMaximumBytes);
-       else if (function(tt, rt, Bt) {
-           rt !== tt.build ? console.warn(`Bloxd wasm: ${rt.name} was asked for after ${tt.build.name} started loading, which this thread keeps`) : Bt.name !== tt.workers.name && console.warn(`Bloxd wasm: ${Bt.name} was asked for workers after ${tt.workers.name}, which this thread … [truncated]
-         }(Dt, tt, rt), Dt.recycled && null !== Dt.Vx.compiled) return Dt = Zt(Dt.build, Dt.workers, Dt.Vx.compiled, Bt?.memoryMaximumBytes ?? Dt.memoryMaximumBytes), Dt.loaded;
-       return Bt?.reloadFailedDownload && !dt && (0, kt.T)() && (dt = !0, Dt = wt(Dt.build, Dt.workers, Dt.memoryMaximumBytes)), Dt.loaded
+       return pZ()('(()=>{var ZZ={d:(fZ,QZ)=>{for(var aZ in QZ)ZZ.o(QZ,aZ)&&!ZZ.o(fZ,aZ)&&Object.defineProperty(fZ,aZ,{enumerable:!0,get:QZ[aZ]})},o:(ZZ,fZ)=>Object.prototype.hasOwnProperty.call(ZZ,fZ),r:ZZ=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(Z … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L91` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L55-L61) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L91)

```diff
-       return null !== Dt && !Dt.recycled && null !== Dt.Vx.compiled && "ready" === (0, kt.v)() && (0, kt.k)() === Dt.build && "function" === typeof Dt.build.bindings.PU
+       return IZ ??= (async () => (0, NZ.d)((() => (0, rZ.u)(new URL(new URL(new QZ.U(QZ(42068)).href, globalThis.location?.href).href), (0, gZ.e)("bloxd_wasm_textures", "optional")))))().catch((ZZ => {
+         throw function(ZZ, fZ) {
+           return new Error(`${ZZ}: ${fZ instanceof Error?`${fZ.name}: ${fZ.message}`:String(fZ)}`, {
+             cause: fZ
+           })
+         }((0, rZ.w)(ZZ), ZZ)
+       })), IZ
```

#### 12. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L95-L101` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L69) · [Before (L95-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L95-L101)

```diff
-       return !(null === Dt || !ft()) && (Dt.build.bindings.PU(), (0, kt.V)(), nt.clear(), Dt = {
-         ...Dt,
-         loaded: (0, St.h)((tt => {
-           tt(!1)
-         })),
-         recycled: !0
-       }, !0)
+       return "undefined" === typeof WebAssembly
```

#### 13. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L104-L121` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L75-L76) · [Before (L104-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L104-L121)

```diff
-     function Zt(tt, rt, Bt, St) {
-       const Nt = (0, kt.B)((() => ((0, Lt.p)(), nt.clear(), nt.set(tt.name, {
-         path: "Vx",
-         ms: 0
-       }), nt.set(rt.name, {
-         path: "Vx",
-         ms: 0
-       }), Promise.resolve(Bt))), tt, St);
-       return {
-         build: tt,
-         workers: rt,
-         memoryMaximumBytes: St,
-         loaded: Nt,
-         Vx: {
-           compiled: Bt
-         },
- ... (2 more removed lines; see GitHub link above)
+     function oZ(ZZ) {
+       return "" === ZZ ? [] : ZZ.split("\0")
```

#### 14. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L125-L136` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L80-L81) · [Before (L125-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L125-L136)

```diff
-       if (null === Dt) return (0, St.h)((tt => {
-         tt(!1)
-       }));
-       if (!Dt.recycled && (0, kt.R)()) {
-         const {
-           build: rt,
-           workers: Bt,
-           Vx: kt
-         } = Dt, St = tt ?? Dt.memoryMaximumBytes;
-         Dt = null === kt.compiled ? wt(rt, Bt, St) : Zt(rt, Bt, kt.compiled, St)
-       }
-       return Dt.loaded
+       if ("" !== ZZ)
+         for (const fZ of ZZ.split("\n")) console.error(fZ)
```

#### 15. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L139-L156` → after: `L84-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L84-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L84-L117) · [Before (L139-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L139-L156)

```diff
-     function Qt(tt, rt, Bt) {
-       if (null !== Dt) return (0, St.f)([]);
-       const kt = tt.filter((tt => !xt.has(tt.name))).map((tt => {
-         const kt = new AbortController,
-           Lt = () => {
-             dt.downloaded = !1, null !== Dt && kt.abort()
-           },
-           dt = {
-             compiled: (0, Nt.e)((() => (0, Yt.d)(tt, (0, gt.c)(tt.name, "ahead"), {
-               priority: rt,
-               PB: kt.signal,
-               onProgress: Bt,
-               onDownloaded: () => {
-                 dt.downloaded = !0
-               },
-               onRefetch: Lt,
- ... (2 more removed lines; see GitHub link above)
+     function JZ(ZZ, fZ) {
+       return async function(ZZ, fZ) {
+         const QZ = Object.keys(ZZ),
+           aZ = [],
+           sZ = new Map,
+           GZ = new Uint32Array(QZ.length);
+         for (const [pZ, yZ] of QZ.entries()) {
+           const {
+             url: fZ
+           } = ZZ[yZ];
+           sZ.has(fZ) || (sZ.set(fZ, aZ.length), aZ.push(fZ)), GZ[pZ] = sZ.get(fZ)
+         }
+         return {
+           sources: await fZ(aZ),
+           names: QZ.join("\0"),
+           sourceOfName: GZ
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L158-L171` → after: `L119-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L119-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L119-L129) · [Before (L158-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L158-L171)

```diff
-             }))),
-             cancel: kt,
-             downloaded: !1,
-             state: "compiling"
-           };
-         return xt.set(tt.name, dt), (0, St.h)((rt => {
-           (0, St.q)(dt.compiled, (() => {
-             dt.downloaded = !0, dt.state = "compiled", rt()
-           }), (Bt => {
-             dt.state = "failed", kt.signal.aborted || console.warn(`Bloxd wasm: ${tt.name}'s compile ahead of the load failed: the load compiles it afresh`, Bt), rt()
-           }))
-         }))
-       }));
-       return (0, St.f)(kt)
+             })));
+             return new Map(fZ)
+           } finally {
+             fZ.removeEventListener("abort", aZ)
+           }
+         }(ZZ.filter((ZZ => !ZZ.startsWith("data:"))), fZ);
+         return Promise.all(ZZ.map((ZZ => {
+           var fZ;
+           return (0, hZ.h)(null !== (fZ = QZ.get(ZZ)) && void 0 !== fZ ? fZ : ZZ)
+         })))
+       }))
```

#### 17. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L174-L202` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L132-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L132-L134) · [Before (L174-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L174-L202)

```diff
-     function wt(tt, rt, Bt) {
-       Ut ??= Mt(rt.name === tt.name ? [tt.name] : [tt.name, rt.name]);
-       const Nt = {
-           compiled: null
-         },
-         gt = (0, kt.B)((async () => {
-           (0, Lt.p)(), nt.clear();
-           const Bt = Ot(tt),
-             kt = rt.name === tt.name ? Bt : Ot(rt);
-           for (const {
-               cancel: tt
-             }
-             of xt.values()) tt.abort();
-           xt.clear(), await (0, St.f)([Bt, kt]);
-           const gt = await Bt,
-             Yt = await kt;
- ... (13 more removed lines; see GitHub link above)
+     function cZ(ZZ, fZ) {
+       const QZ = qZ.k.from(ZZ, fZ ? qZ.g.Optional : qZ.g.Error);
+       return QZ.code !== qZ.g.Fetch && QZ.code !== qZ.g.Error && (0, vZ.g)(QZ.message), QZ
```

#### 18. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L206` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L138) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L206)

```diff
-       return nt.get(tt)
+       return ZZ.message ? new Error(`the texture worker failed: ${ZZ.message}`) : new qZ.k(qZ.g.Load, "the texture worker failed to start")
```

#### 19. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L208-L224` → after: `L140-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L140-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L140-L312) · [Before (L208-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L208-L224)

```diff
- 
-     function Ot(tt) {
-       let rt = performance.now();
-       const Bt = xt.get(tt.name);
-       xt.delete(tt.name);
-       const kt = !0 === Bt?.downloaded ? Bt : void 0;
-       return void 0 !== Bt && void 0 === kt && Bt.cancel.abort(), (0, St.h)(((Bt, gt) => {
-         const Lt = (kt, St) => {
-             nt.set(tt.name, {
-               path: St,
-               ms: performance.now() - rt
-             }), Bt(kt)
-           },
-           Yt = () => {
-             (0, St.q)(Pt(tt, "load", {}, (() => {
-               (0, Nt.m)() && (rt = performance.now())
- ... (1 more removed lines; see GitHub link above)
+     class AZ {
+       constructor(ZZ) {
+         this.worker = ZZ, this.failure = void 0, this.abandonStep = null, ZZ.addEventListener("error", (ZZ => {
+           ZZ.preventDefault(), this.failure ??= bZ(ZZ)
+         }))
+       }
+       static async generateRequired(ZZ, fZ, QZ, GZ) {
+         let pZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qZ.c,
+           rZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const NZ = function() {
+           if (uZ()) return "this browser has no WebAssembly";
+           const ZZ = (0, KZ.n)();
+           return "compile" === ZZ || "instantiate" === ZZ ? `the core wasm didn't load here (${(0,KZ.f)()})` : null
+         }();
+         if (null !== NZ) throw cZ(new qZ.k(qZ.g.Load, NZ), !1);
+         let gZ;
+ ... (157 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L226-L227` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L314-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L314-L315) · [Before (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L226-L227)

```diff
-                 module: rt,
-                 path: Bt
+                 reason: QZ,
+                 stack: aZ
```

#### 21. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L229-L230` → after: `L317-L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L317-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L317-L324) · [Before (L229-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L229-L230)

```diff
-               Lt(rt, Bt)
-             }), gt)
+               const sZ = new Error(WZ(QZ, fZ));
+               void 0 !== aZ && (sZ.stack = aZ);
+               return sZ
+             }(NZ, pZ)) : NZ.type !== ZZ.type ? sZ(new Error(`the texture worker answered ${NZ.type} to ${ZZ.type}`)) : aZ(NZ))
+           }, this.worker.onerror = ZZ => {
+             rZ(), sZ(bZ(ZZ))
+           }, this.worker.onmessageerror = () => {
+             rZ(), sZ(new Error("the texture worker's answer couldn't be read"))
```

#### 22. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L232-L235` → after: `L326-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L326-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L326-L336) · [Before (L232-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L232-L235)

```diff
-         void 0 === kt ? Yt() : (0, St.q)(kt.compiled, (tt => {
-           Lt(tt, "ahead")
-         }), Yt)
-       }))
+           try {
+             this.worker.postMessage(ZZ, fZ), yZ = (0, qZ.r)((() => {
+               rZ();
+               const fZ = new qZ.k("required" === ZZ.type ? `${qZ.g.Stalled}${GZ}` : qZ.g.Optional, WZ("the texture worker stopped responding", pZ));
+               sZ(fZ)
+             }))
+           } catch (NZ) {
+             rZ(), sZ(NZ)
+           }
+         }))
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L237-L243` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L338-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L338-L340) · [Before (L237-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L237-L243)

```diff
-     async function jt(tt, rt) {
-       const {
-         module: Bt
-       } = await Pt(tt, "optional", {
-         retries: rt
-       });
-       return Bt
+ 
+     function WZ(ZZ, fZ) {
+       return fZ > 0 ? `${ZZ}, its module's memory ${Math.round(fZ/2**20)} MiB` : ZZ
```

#### 24. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L245-L249` → after: `L342-L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L342-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L342-L353) · [Before (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L245-L249)

```diff
-     async function Pt(tt, rt) {
-       let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         kt = arguments.length > 3 ? arguments[3] : void 0;
-       const St = () => (kt?.(), (0, Yt.g)(tt, (0, gt.c)(tt.name, rt), Bt));
-       return await ("optional" === rt ? (0, Nt.i)(St) : (0, Nt.e)(St))
+   },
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
```

#### 25. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L252` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L356) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L252)

```diff
-   44076: (tt, rt, Bt) => {
+   42053: (ZZ, fZ, QZ) => {
```

#### 26. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L254` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L358-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L358-L359) · [Before (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L254)

```diff
-       c: () => St,
+       d: () => yZ,
+       e: () => GZ,
```

#### 27. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L257-L260` → after: `L362-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L362-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L362-L380) · [Before (L257-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L257-L260)

```diff
-     const kt = {
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new Bt.U(Bt(44078))
+     var aZ = QZ(9);
+     const sZ = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+     function GZ(ZZ) {
+       if (ZZ instanceof WebAssembly.RuntimeError) return !0;
+       const fZ = ZZ instanceof Error ? ZZ.stack : void 0;
+       return "string" === typeof fZ && sZ.test(fZ)
+     }
+     const pZ = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+ 
+     function yZ(ZZ) {
+       var fZ;
+       let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(ZZ instanceof Error) || !pZ.test(ZZ.message)) return {};
+       if (!("detached" in QZ)) return {
+         arrayBufferDetached: "absent"
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L262-L266` → after: `L382-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L382-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L382-L419) · [Before (L262-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L262-L266)

```diff
-     };
-     const St = {
-       name: "bloxd_wasm_models",
-       url: function() {
-         return new Bt.U(Bt(44084))
+     }
+     const rZ = 500;
+ 
+     function NZ(ZZ) {
+       let fZ = "[object Object]";
+       try {
+         fZ = String(ZZ)
+       } catch {}
+       if ("[object Object]" !== fZ) return fZ;
+       try {
+         var QZ, aZ;
+         return null !== (QZ = null === (aZ = JSON.stringify(ZZ)) || void 0 === aZ ? void 0 : aZ.slice(0, rZ)) && void 0 !== QZ ? QZ : fZ
+       } catch {
+         return fZ
+       }
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L270` → after: `L423-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L423-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L423-L426) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L270)

```diff
-   41616: (tt, rt, Bt) => {
+   42068: (ZZ, fZ, QZ) => {
+     ZZ.exports = QZ.p + "static/media/bloxd_wasm_textures_bg.1aff270cd19257971095.wasm"
+   },
+   42060: (ZZ, fZ, QZ) => {
```

#### 30. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L272` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L428-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L428-L429) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L272)

```diff
-       e: () => Yt,
+       d: () => rZ,
+       h: () => NZ,
```

#### 31. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L274-L275` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L431) · [Before (L274-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L274-L275)

```diff
-       m: () => dt,
-       o: () => Nt
+       l: () => GZ
```

#### 32. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L277` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L433) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L277)

```diff
-     var kt = Bt(3318);
+     var aZ = QZ(3432);
```

#### 33. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L282` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L438) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L282)

```diff
-         const tt = (0, kt.h)((tt => {
+         const ZZ = (0, aZ.i)((ZZ => {
```

#### 34. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L293` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L449) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L293)

```diff
-       return (0, kt.h)((rt => {
+       return (0, aZ.i)((fZ => {
```

#### 35. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L302` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L458) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L302)

```diff
-       return (0, kt.h)(((Bt, St) => {
+       return (0, aZ.i)(((QZ, sZ) => {
```

#### 36. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L324` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L480) · [Before (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L324)

```diff
-         Bt = Lt((0, kt.h)((tt => {
+         QZ = yZ((0, aZ.i)((ZZ => {
```

#### 37. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L329` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L485) · [Before (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L329)

```diff
-               (0, kt.q)((0, kt.h)((tt => {
+               (0, aZ.q)((0, aZ.i)((ZZ => {
```

#### 38. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L350` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L506) · [Before (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L350)

```diff
-   10625: (tt, rt, Bt) => {
+   10848: (ZZ, fZ, QZ) => {
```

#### 39. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L352` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L508) · [Before (L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L352)

```diff
-       c: () => gt
+       e: () => pZ
```

#### 40. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L354` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L510) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L354)

```diff
-     var kt = Bt(3304);
+     var aZ = QZ(3420);
```

#### 41. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L356-L367` → after: `L512-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L512-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L512-L523) · [Before (L356-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L356-L367)

```diff
-       bloxd_wasm: () => "5f7389f643962d30e875121f9d26d13dc41ab75955bbdc9c9d83d76cda7fa151",
-       bloxd_wasm_client: () => "990ebe5a5d70b6b140df244d39bf2a36d87317efc80687fde6fce4d7b4b2c60b",
-       bloxd_wasm_workers: () => "c79f956ada8c073baa8b706d63f7e27f754d249d68bf6c77046487f7f185f69e",
-       bloxd_wasm_models: () => "0d2b29a44b7a68a5cbc5f27bc9f4f943589a92489cf76c409699f33c466f1482",
-       bloxd_wasm_webgpu: () => "328bc911e6c7b61e1ba346d71950fc655bbf4f32cc37f3687a603d9347f66086",
-       bloxd_wasm_webgl: () => "4e99985893ec8e3b0d720390c6f9bdb4493d945d989a027bed82a3ee3c81ea56",
-       bloxd_wasm_webgl1: () => "9163bf7230ad525ce190bba4907a800f735e5a1516499727037531045ff6d020",
-       bloxd_wasm_replay: () => "b3bf9661bddf195ab704d231fc26b010701258615c5fe16bf90b9618ca6abb5b",
-       bloxd_wasm_recorder: () => "0eb91aeae1cacde729fd4c5ee43dd3df8326a3a80cf5303c5ee977ee01355214",
-       bloxd_wasm_anim: () => "28a0c4feaa7d2beb551d2cca0e97647691cdaf5c0ebe9e36d5e86eab0d5f1817",
-       bloxd_wasm_textures: () => "06e4393b0098acbc8fbae8d661d0569cf71d862a61ad7de0957663e882848793",
-       bloxd_wasm_shader_pack: () => "9afb7c672cf3e7b4c63b97df1c3e79ec7209fc784e1e701257c7533ca37d955c"
+       bloxd_wasm: () => "caa608396c8713548fbee8c29eca1e89d158f93c91387b98316a0e3bd5e622f7",
+       bloxd_wasm_client: () => "227b6033f90ad701e7716d760b9899e39e169ea43d59169be86b702d5f6f6fa1",
+       bloxd_wasm_workers: () => "13d1b5bd74498a4f4658b13f1b15cd24229c4c121a65725b967801f2c222a35f",
+       bloxd_wasm_models: () => "f7bdd875d7da1ffc88bffad5ab9bf1739a92fa2f4c41b4eccce212df5421fa3f",
+       bloxd_wasm_webgpu: () => "4b5bef39f1af9abd9e4474b48e532ae9079dd9eb1229f2d00c7c9f5a8af35e93",
+       bloxd_wasm_webgl: () => "7cf8853d09e725cf5cdca0347af4ea7f9acd42044f665d3ed7ba89e2d266279d",
+       bloxd_wasm_webgl1: () => "f4adeeb98fa60142263662f49db9e949d5ecf80c7391d0668c03d87c773bf35a",
+       bloxd_wasm_replay: () => "de6678c325b6ad1335c5fd78d00fa910ddca668b800c09525a00cb58c1ed141a",
+       bloxd_wasm_recorder: () => "fe24e1d9a8376a4aceb2be117f2a693e4097d1c8244ec248d1a59bc71014051a",
+       bloxd_wasm_anim: () => "6496e2359def597aa67f0598f7cff6c46d4d24974702936dac36bfab25870b34",
+       bloxd_wasm_textures: () => "be9c33776a389a8ba8ce19aa39e46af820ace291db1215d79d6fee9a8669fd61",
+       bloxd_wasm_shader_pack: () => "1e290de9bd3b6b98b58140f12feb69bcbbe4db3d3b3ab968e9f56555e5c54009"
```

#### 42. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L369` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L525) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L369)

```diff
-     var Nt = Bt(7806);
+     var GZ = QZ(8099);
```

#### 43. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L376` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L532) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L376)

```diff
-           (0, Nt.o)(tt, rt)
+           (0, GZ.p)(ZZ, fZ)
```

#### 44. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L379-L568` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L535) · [Before (L379-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L379-L568)

```diff
-           (0, Nt.o)(tt, "reload")
-         }
-       };
-       throw new kt.j(`${tt} has no release digest, so this build refuses it`)
-     }
-   },
-   44100: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => dt,
-       h: () => xt,
-       j: () => Dt,
-       n: () => Yt
-     });
-     var kt = Bt(3313),
-       St = Bt(3304),
-       Nt = Bt(44105);
- ... (174 more removed lines; see GitHub link above)
+           (0, GZ.p)(ZZ, "reload")
```

#### 45. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L733-L922` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/203.js#L538) · [Before (L733-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/203.js#L733-L922)

```diff
-       let bt = !1;
-       Bt.addEventListener("abort", (() => {
-         bt && Zt.markWorkerFailed(), ct(new Error(`${tt} stalled`))
-       }), {
-         once: !0
-       }), (0, Nt.q)(nt, (() => {}), ct);
-       try {
-         let Yt;
-         try {
-           Yt = await fetch(tt, {
-             signal: Bt
-           })
-         } catch (Ft) {
-           throw new Error(`Fetching ${tt} failed: ${(0,kt.c)(Ft)}`)
-         }
-         const {
- ... (174 more removed lines; see GitHub link above)
+       throw new aZ.h(`${ZZ} has no release digest, so this build refuses it`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/204.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/204.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1)

#### 1. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/204.js#L4-L252) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/204.js#L4)

```diff
-   10638: (tt, rt, Bt) => {
+   44566: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => yZ,
+       e: () => rZ
+     });
+     var aZ = QZ(42060),
+       sZ = QZ(44573),
+       GZ = QZ(6344),
+       pZ = QZ(3180);
+ 
+     function yZ() {
+       (0, pZ.l)() && (0, aZ.l)()
+     }
+ 
+     function rZ() {
+       (0, GZ.h)() && (0, sZ.l)()
+ ... (233 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L7` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/204.js#L255) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/204.js#L7)

```diff
-       shaderPackTextures: () => Lt
+       f: () => aZ
```

#### 3. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L9-L20` → after: `L257-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L257-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/204.js#L257-L452) · [Before (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/204.js#L9-L20)

```diff
-     var kt = Bt(8334);
-     let St = null,
-       Nt = null;
- 
-     function gt() {
-       return Nt ??= Promise.all([Bt.e(101), Bt.e(178)]).then((() => Bt(43893))).then((tt => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: rt,
-           textureNameToIndex: Bt,
-           textureAnimationData: Nt
-         } = tt;
-         return St ??= (0, kt.h)(Bt, Nt, rt), St
+     const aZ = {
+       name: "bloxd_wasm_workers",
+       url: function() {
+         return new QZ.U(QZ(44556))
+       }
+     };
+     const sZ = {
+       name: "bloxd_wasm_models",
+       url: function() {
+         return new QZ.U(QZ(44559))
+       }
+     }
+   },
+   42060: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => rZ,
+ ... (180 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L23-L26` → after: `L455-L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L455-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/204.js#L455-L922) · [Before (L23-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/204.js#L23-L26)

```diff
- 
-     function Lt() {
-       if (null === St) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return St
+   },
+   44588: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => IZ,
+       g: () => uZ,
+       j: () => KZ,
+       l: () => CZ,
+       o: () => qZ
+     });
+     const aZ = "bloxd-wasmDownloaded",
+       sZ = "bloxd-wasmFilled",
+       GZ = 12;
+ 
+     function pZ(ZZ) {
+       return ZZ.pathname.slice(ZZ.pathname.lastIndexOf("/") + 1)
+     }
+ ... (452 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/205.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/205.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7)

#### 1. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/205.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/205.js#L2)

```diff
- export const ids = [204, 205, 209];
+ export const ids = [205];
```

#### 2. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L4-L180` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/205.js#L4) · [Before (L4-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/205.js#L4-L180)

```diff
-   10652: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       forgetOwnShaderPack: () => Qt,
-       forgetShaderPackActiveHint: () => st,
-       isOtherApiVersion: () => mt,
-       isShaderPackActive: () => ct,
-       loadOwnShaderPack: () => Xt,
-       pageShaderPackValidationVersion: () => yt,
-       reconcileStoredShaderPackHint: () => pt,
-       removeShaderPack: () => jt,
-       removeShaderPackIf: () => Pt,
-       replaceShaderPack: () => wt,
-       restoreOwnShaderPack: () => Zt,
-       saveShaderPack: () => ft,
-       shaderPackNeedsCheck: () => Ft,
-       storedPackOutcome: () => bt,
- ... (161 more removed lines; see GitHub link above)
+   10859: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L182` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/205.js#L6) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/205.js#L182)

```diff
-       b: () => gt,
+       e: () => pZ,
```

#### 4. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L185` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/205.js#L9) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/205.js#L185)

```diff
-     var kt = Bt(8334);
+     var aZ = QZ(8604);
```

#### 5. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L190` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/205.js#L14) · [Before (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/205.js#L190)

```diff
-       return Nt ??= Promise.all([Bt.e(101), Bt.e(178)]).then((() => Bt(43893))).then((tt => {
+       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
```

#### 6. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L196` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/205.js#L20) · [Before (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/205.js#L196)

```diff
-         return St ??= (0, kt.h)(Bt, Nt, rt), St
+         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/206.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/206.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643)

#### 1. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L2)

```diff
- export const ids = [206];
+ export const ids = [205, 206, 209];
```

#### 2. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4-L3263` → after: `L4-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L4-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L4-L33) · [Before (L4-L3263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4-L3263)

```diff
-   13353: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => Nt,
-       f: () => Yt,
-       h: () => gt,
-       l: () => dt,
-       o: () => xt,
-       q: () => Ut,
-       t: () => nt
-     });
-     var kt = Bt(931),
-       St = Bt(7251);
- 
-     function Nt(tt) {
-       return gt(tt) === kt.e.gameOrPluginOnPlayerAuthRejected.code
-     }
- ... (3244 more removed lines; see GitHub link above)
+   10893: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       forgetOwnShaderPack: () => JZ,
+       forgetShaderPackActiveHint: () => tZ,
+       isOtherApiVersion: () => MZ,
+       isShaderPackActive: () => LZ,
+       loadOwnShaderPack: () => nZ,
+       pageShaderPackValidationVersion: () => XZ,
+       reconcileStoredShaderPackHint: () => EZ,
+       removeShaderPack: () => WZ,
+       removeShaderPackIf: () => SZ,
+       replaceShaderPack: () => cZ,
+       restoreOwnShaderPack: () => oZ,
+       saveShaderPack: () => zZ,
+       shaderPackNeedsCheck: () => dZ,
+       storedPackOutcome: () => eZ,
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L3266-L3425` → after: `L36-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L36-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L36-L41) · [Before (L3266-L3425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L3266-L3425)

```diff
-       return tt === St.D.RenderSerialLinks && (rt & (1 << Jt) - 1) === Bt ? rt >>> Jt : null
-     }
- 
-     function qt(tt, rt) {
-       return tt === St.D.RenderSerialLinks && (255 & rt) === ct
-     }
- 
-     function zt(tt, rt) {
-       return tt === St.D.RenderSerialLinks && (void 0 !== mt[255 & rt] || null !== At(tt, rt, Tt) || null !== At(tt, rt, ut))
-     }
-     const lt = {
-       8: "view",
-       9: "minute",
-       10: "loss"
-     };
- 
- ... (144 more removed lines; see GitHub link above)
+       return {
+         manifest: ZZ.manifest,
+         files: (0, aZ.y)(ZZ.files),
+         validation: fZ,
+         ...QZ && {
+           listing: QZ
```

#### 4. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L3435-L3443` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L47-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L47-L50) · [Before (L3435-L3443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L3435-L3443)

```diff
-       let {
-         group: rt,
-         instance: Bt
-       } = tt, kt = rr.get(rt);
-       return void 0 === kt && (kt = [], rr.set(rt, kt)), !kt.includes(Bt) && (kt.length >= tr || (kt.push(Bt), !1))
-     }
- 
-     function kr() {
-       return rr.size > 0
+       return Object.keys(ZZ.files).map((fZ => ({
+         path: fZ,
+         source: ZZ.files[fZ]
+       })))
```

#### 5. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L3446-L3447` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L54-L56) · [Before (L3446-L3447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L3446-L3447)

```diff
-     function Sr() {
-       rr.clear()
+     function qZ(ZZ) {
+       const fZ = uZ.then(ZZ);
+       return uZ = fZ.catch((() => {})), fZ
```

#### 6. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L3466-L3476` → after: `L59-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L59-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L59-L63) · [Before (L3466-L3476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L3466-L3476)

```diff
-     function Ut() {
-       const tt = (0, Dt.t)(),
-         rt = null === tt ? void 0 : function(tt) {
-           return "adreno_6" === tt ? (0, xt.i)() ? .1 : 1 : "adreno_7" === tt ? .1 : void 0
-         }(tt);
-       return void 0 !== rt && function() {
-         const tt = dt.i.getItem(nt);
-         if ("number" === typeof tt && tt >= 0 && tt < 1) return tt;
-         const rt = Math.random();
-         return dt.i.setItem(nt, rt), rt
-       }() >= rt
+     function zZ(ZZ, fZ) {
+       return qZ((async () => {
+         const QZ = await bZ(ZZ, fZ);
+         return QZ && void 0 === ZZ.preset && await GZ.g.removeItem(IZ), QZ
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L3484-L3499` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L67-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L67-L70) · [Before (L3484-L3499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L3484-L3499)

```diff
-       const Bt = Wt.o[rt.policy];
-       if (void 0 !== rt.builtIn) return tt.setShaderPackPreset((0, kt.e)(rt.builtIn, rt.plantless), Bt);
-       const St = (0, ft.b)(rt.variants);
-       return tt.setShaderPack(St.variantFlags, St.hooks, St.moduleCodes, (0, Wt.M)(rt.layers), Bt, rt.keepCircleShadows)
-     }
-     var Zt = Bt(42013);
-     const Xt = 0,
-       Qt = 1,
-       wt = 2,
-       ht = 3,
-       Ot = 4,
-       jt = "shaderPack:failedToCompile";
-     class Pt extends Error {
-       constructor(tt) {
-         super(`the shader pack can't run in this game: ${tt}`), this.messageKey = tt, this.name = "ShaderPackJoinError"
-       }
+       return qZ((async () => {
+         const QZ = await (0, NZ.c)(!0);
+         return !(null !== QZ && void 0 === QZ.preset && !await GZ.g.setItem(IZ, QZ)) && (null === ZZ ? (await AZ(), !0) : bZ(ZZ, fZ))
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L3505-L3647` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L74) · [Before (L3505-L3647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L3505-L3647)

```diff
-       var rt;
-       return null !== (rt = tt.harnessPolicy) && void 0 !== rt ? rt : bt
-     }
-     class yt {
-       constructor(tt) {
-         this.deps = tt, this.pagePack = void 0, this.loaded = null, this.policy = bt, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
-           status: "none"
-         }))).then((async tt => (this.loaded = tt, "active" === tt.status && (this.handOverToPreviews(tt.pack, mt(tt)), this.policy = await this.homePolicy(tt), this.handOver()), tt)))
-       }
-       async join(tt) {
-         this.leave();
-         const rt = this.game,
-           [Bt, Nt] = await Promise.all([this.pagePack, this.policyOf(tt)]);
-         if (rt !== this.game || "none" === Bt.status || ct) return null;
-         const gt = "active" === Bt.status ? (0, kt.o)(Bt.pack, Nt) : (0, St.s)(Bt.variants, Nt);
-         if (gt && "active" === Bt.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
- ... (127 more removed lines; see GitHub link above)
+       return qZ((async () => {
```

#### 9. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L3649-L3779` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L76-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L76-L78) · [Before (L3649-L3779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L3649-L3779)

```diff
-         const rt = this.packCore();
-         null !== rt && "active" === (null === (tt = this.loaded) || void 0 === tt ? void 0 : tt.status) && (Kt(rt, {
-           ...this.loaded.pack,
-           policy: this.policy
-         }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
-       }
-       handOverToPreviews(tt, rt) {
-         const {
-           previews: Bt
-         } = this.deps;
-         null === Bt || null !== this.deps.looks && void 0 === tt.builtIn || Kt(Bt, {
-           ...tt,
-           policy: rt
-         })
-       }
-       homePolicy(tt) {
- ... (115 more removed lines; see GitHub link above)
+         const QZ = null !== (fZ = await GZ.g.getItem(IZ)) && void 0 !== fZ ? fZ : null;
+         return null !== QZ && await bZ(QZ, ZZ) ? (await GZ.g.removeItem(IZ), QZ) : null
+       }))
```

#### 10. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L3781` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L80) · [Before (L3781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L3781)

```diff
-     async function Ct(tt) {
+     async function nZ() {
```

#### 11. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L3783-L3808` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L82) · [Before (L3783-L3808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L3783-L3808)

```diff
-       const [{
-         shaderPackPage: kt,
-         harnessShaderPackMode: St
-       }, {
-         getShaderPackPolicy: Nt
-       }] = await Promise.all([Bt.e(166).then((() => Bt(42281))), Bt.e(325).then((() => Bt(54189)))]);
-       return await kt.load(), null !== (rt = St()) && void 0 !== rt ? rt : Nt(tt)
-     }
-   },
-   42048: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => Lt,
-       f: () => Wt,
-       j: () => Yt,
-       l: () => Dt,
-       o: () => dt,
- ... (10 more removed lines; see GitHub link above)
+       return null !== (ZZ = await GZ.g.getItem(IZ)) && void 0 !== ZZ ? ZZ : null
```

#### 12. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L3811-L3849` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L85-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L85-L88) · [Before (L3811-L3849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L3811-L3849)

```diff
-     function Yt(tt) {
-       if (!tt.startsWith(Nt)) return null;
-       const rt = Number(tt.slice(Nt.length));
-       return Number.isInteger(rt) && rt >= 0 ? rt : null
-     }
-     async function Dt() {
-       const tt = await Bt.e(9).then((() => Bt(39609)));
-       return {
-         atlasSheets: tt.blockAtlasUrls,
-         texture: rt => {
-           var Bt, kt, Nt;
-           return null !== (Bt = null !== (kt = null !== (Nt = tt.animatedBlockTextures[rt]) && void 0 !== Nt ? Nt : tt.rotatedBlockTextures[rt]) && void 0 !== kt ? kt : St.c[rt]) && void 0 !== Bt ? Bt : null
-         }
-       }
-     }
-     async function dt(tt) {
- ... (23 more removed lines; see GitHub link above)
+     function JZ() {
+       return qZ((async () => {
+         await GZ.g.removeItem(IZ)
+       }))
```

#### 13. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L3853-L3871` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L91-L92) · [Before (L3853-L3871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L3853-L3871)

```diff
-     function nt(tt) {
-       const {
-         width: rt,
-         height: Bt
-       } = tt, St = Math.max(1, Math.min(Bt, xt)), Nt = (0, kt.h)(rt, St, {
-         willReadFrequently: !0
-       });
-       if (!Nt) throw new Error("no 2D context to read the texture back");
-       Nt.globalCompositeOperation = "copy";
-       const gt = new Uint8Array(rt * Bt * 4);
-       for (let kt = 0; kt < Bt; kt += St) {
-         const Lt = Math.min(St, Bt - kt);
-         Nt.drawImage(tt, 0, kt, rt, Lt, 0, 0, rt, Lt), gt.set(Nt.getImageData(0, 0, rt, Lt).data, kt * rt * 4)
-       }
-       return {
-         width: rt,
- ... (3 more removed lines; see GitHub link above)
+     function cZ(ZZ, fZ, QZ) {
+       return qZ((async () => JSON.stringify(await (0, NZ.c)()) === JSON.stringify(ZZ) && (null === fZ ? (await AZ(), !0) : bZ(fZ, QZ))))
```

#### 14. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L3874-L4157` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L95-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L95-L96) · [Before (L3874-L4157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L3874-L4157)

```diff
-       let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dt;
-       const kt = [],
-         St = await Promise.all(tt.map((async tt => {
-           var St, gt;
-           const Lt = null !== (St = null === (gt = rt.decoded) || void 0 === gt ? void 0 : gt.call(rt, tt)) && void 0 !== St ? St : null,
-             Dt = null === Lt ? function(tt, rt) {
-               if (tt.startsWith(Nt)) {
-                 var Bt;
-                 const kt = Yt(tt);
-                 return null === kt ? null : null !== (Bt = rt.atlasSheets[kt]) && void 0 !== Bt ? Bt : null
-               }
-               return rt.texture(tt)
-             }(tt, rt) : null,
-             dt = null !== Lt && void 0 !== Lt ? Lt : null === Dt ? null : Bt(Dt);
-           if (null === dt) return kt.push({
-             name: tt,
- ... (268 more removed lines; see GitHub link above)
+       const QZ = await GZ.g.setItem(NZ.b, ZZ);
+       return QZ && iZ(ZZ, fZ), QZ
```

#### 15. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4159-L4171` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L98-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L98-L99) · [Before (L4159-L4171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4159-L4171)

```diff
- 
-     function nt(tt, rt) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: rt ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: tt.code
-         },
-         discordLink: rt,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
+     async function AZ() {
+       await GZ.g.removeItem(NZ.b), (0, yZ.h)(null)
```

#### 16. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4175-L4197` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L103) · [Before (L4175-L4197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4175-L4197)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
-     }
- 
-     function Mt(tt, rt, Bt) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: Bt ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
- ... (7 more removed lines; see GitHub link above)
+       return qZ(AZ)
```

#### 17. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4210` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L107-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L107-L110) · [Before (L4210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4210)

```diff
-       return tt.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+       return qZ((async () => {
+         const fZ = await (0, NZ.c)(!0);
+         return !(null === fZ || !ZZ(fZ)) && (await AZ(), !0)
+       }))
```

#### 18. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4214-L4221` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L113-L114) · [Before (L4214-L4221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4214-L4221)

```diff
-     function Yt() {
-       if (null === Lt) try {
-         tt = (0, kt.getBrowserName)(), rt = (0, kt.getBrowserVersion)(), Bt = (0, kt.getOperatingSystem)(), St = (0, kt.getOperatingSystemVersion)(), Lt = `${tt.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===rt?"unknown":gt(rt)}-${Bt}${void 0===St?"":`_${gt(St)}`}`
-       } catch (Nt) {
-         console.warn("The user agent couldn't be read for its browser code", Nt), Lt = "unknown"
-       }
-       var tt, rt, Bt, St;
-       return Lt
+     function LZ(ZZ, fZ) {
+       return "active" === eZ(ZZ, fZ).kind
```

#### 19. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4224-L4259` → after: `L117-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L117-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L117-L128) · [Before (L4224-L4259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4224-L4259)

```diff
-     function Dt() {
-       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const rt = `WGPU-${Yt()}`,
-         kt = (tt, kt) => {
-           const {
-             reason: gt,
-             message: Lt
-           } = kt, Yt = String(Lt);
-           if ((0, St.x)(gt, Yt)) return;
-           const Dt = {
-             pipeline: null !== tt && void 0 !== tt ? tt : "",
-             reason: String(gt),
-             browserMessage: Yt
-           };
-           Promise.resolve().then((() => Bt(41893))).then((tt => {
-             let {
- ... (20 more removed lines; see GitHub link above)
+     function eZ(ZZ, fZ) {
+       var QZ;
+       if (null === ZZ) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if ((0, pZ.j)(ZZ)) return {
+         kind: "active"
+       };
+       if (MZ(ZZ)) return {
+         kind: "none",
+         reason: "otherApiVersion"
```

#### 20. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4261-L4265` → after: `L130-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L130-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L130-L146) · [Before (L4261-L4265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4261-L4265)

```diff
-       const Lt = tt.createComputePipelineAsync;
-       tt.createComputePipelineAsync = function(tt) {
-         return Lt.call(this, tt).catch((rt => {
-           throw kt(tt.label, rt), rt
-         }))
+       if (!1 === (null === (QZ = ZZ.validation) || void 0 === QZ ? void 0 : QZ.ok) && (ZZ.validation.failedInGame || !ZZ.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === fZ) return {
+         kind: "none",
+         reason: "noCompiler"
+       };
+       const aZ = dZ(ZZ, fZ);
+       return !aZ && ZZ.validation.ok ? {
+         kind: "active"
+       } : void 0 !== ZZ.preset ? {
+         kind: "none",
+         reason: "presetOff"
+       } : {
+         kind: "blocked",
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4310-L4314` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L151) · [Before (L4310-L4314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4310-L4314)

```diff
-       const rt = kt.d.length;
-       return {
-         strict: tt >= rt,
-         program: kt.d[tt % rt]
-       }
+       return !(0, sZ.k)(ZZ.manifest.apiVersion)
```

#### 22. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4318` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L155) · [Before (L4318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4318)

```diff
-       return Number(tt.strict) * kt.d.length + kt.d.indexOf(tt.program)
+       return CZ ??= ZZ.GV((0, gZ.shaderPackTextures)()), CZ
```

#### 23. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4321-L4322` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L158-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L158-L160) · [Before (L4321-L4322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4321-L4322)

```diff
-     function jt(tt) {
-       return "" === tt ? [] : tt.split(" ")
+     function dZ(ZZ, fZ) {
+       var QZ;
+       return (null === (QZ = ZZ.validation) || void 0 === QZ ? void 0 : QZ.headerVersion) !== XZ(fZ)
```

#### 24. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4326-L4329` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L164-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/206.js#L164-L167) · [Before (L4326-L4329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/206.js#L4326-L4329)

```diff
-       if (null === tt) return 0;
-       if (tt === kt.l) return Mt;
-       if (tt === kt.j) return it;
-       throw new Error(`"${tt}" is not what bloxdSky calls`)
+       return qZ((async () => {
+         const fZ = await (0, NZ.c)(!0);
+         (null !== ZZ || null !== fZ && null !== (0, pZ.k)(fZ)) && iZ(fZ, ZZ)
+       }))
```
