# Changed — Bundle Modifications Report (Part 017 / 100)

- **Updated at**: `2026-12-30T01:02 JST`
- **Part**: `17 / 100` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/182.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/182.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914)

#### 3. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L8-L24` → after: `L243-L1517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L243-L1517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L243-L1517) · [Before (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L8-L24)

```diff
-     QZ(10455);
-     var aZ = QZ(74),
-       sZ = QZ(92),
-       GZ = QZ(1979),
-       pZ = QZ(20),
-       yZ = QZ(13337),
-       rZ = QZ(1509),
-       NZ = QZ(1909),
-       gZ = QZ(1794),
-       IZ = QZ(39594),
-       CZ = QZ(1422),
-       KZ = QZ(7108),
-       vZ = QZ(481),
-       uZ = QZ(1364),
-       qZ = QZ(1381),
-       zZ = QZ(1782),
- ... (1 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(1986),
+       kh = Bh(745),
+       Oh = Bh(2086),
+       vh = Bh(5121),
+       Zh = Bh(5107),
+       Rh = Bh(1384),
+       nh = Bh(2080),
+       oh = Bh(5125),
+       Wh = Bh(7799),
+       Th = Bh(1388),
+       Hh = Bh(2601),
+       th = Bh(734),
+       fh = Bh(1937),
+       Xh = Bh(3662),
+       Kh = Bh(3701),
+ ... (1259 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L27-L29` → after: `L1520-L1752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1520-L1752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L1520-L1752) · [Before (L27-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L27-L29)

```diff
-       const ZZ = (0, uZ.p)();
-       if (function() {
-           const [ZZ, fZ] = (0, aZ.useState)((() => zZ.NotificationProvider.hasPopup()));
+       var hh, bh, Bh, Ch;
+       const Yh = (0, Rh.v)(),
+         {
+           playerName: Qh,
+           playerUrlName: Lh
+         } = (0, Vh.t)(),
+         Sh = (0, Vh.q)(),
+         ch = (0, kh.d)(Sh.pathname),
+         jh = ch && ("urlId" in ch ? `urlId:${ch.urlId}` : `name:${ch.lowerCaseName}`),
+         eh = (0, xh.useRef)(jh);
+       eh.current = jh;
+       const {
+         userContext: Gh,
+         isUserContextUpdating: yh
+       } = (0, Th.e)(), Ph = (0, xh.useRef)(null), Ah = (0, xh.useRef)(null), Mh = (0, xh.useRef)(null), Eh = (0, xh.useRef)(!1), uh = (0, xh.useRef)(null), [hb, bb] = (0, xh.useState)((() => {
+         const hh = ch && Kh.d.peek(Gh, ch);
+ ... (217 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L32` → after: `L1757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L1757) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L32)

```diff
-               fZ(zZ.NotificationProvider.hasPopup())
+               Bh || kh() || (bh = setTimeout(xh, 100))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L34-L100` → after: `L1759-L1760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1759-L1760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L1759-L1760) · [Before (L34-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L34-L100)

```diff
-             return ZZ(), zZ.NotificationProvider.subscribePopupChanges(ZZ)
-           }), []), ZZ
-         }()) return "other";
-       if (0 === ZZ.length) return null;
-       if ((0, qZ.p)(ZZ)) return "hub";
-       const fZ = (0, qZ.y)(ZZ);
-       return fZ === vZ.s.SETTINGS ? "settings" : fZ === vZ.s.SEASON_PASS && (0, hZ.D)() ? "blockPass" : "other"
-     }
-     var nZ = QZ(8057),
-       JZ = QZ(1395);
-     const cZ = {
-         giftVoucher: "metaInventory:tutorialVoucher",
-         xpBoost: "metaInventory:tutorialBoost",
-         gameGold: "metaInventory:tutorialGold"
-       },
-       bZ = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
- ... (51 more removed lines; see GitHub link above)
+             return xh(), () => {
+               Bh = !0, clearTimeout(bh)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L102-L112` → after: `L1762-L1830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1762-L1830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L1762-L1830) · [Before (L102-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L102-L112)

```diff
-             if ("settings" === ZZ) {
-               var fZ;
-               const ZZ = dZ(SZ, !0);
-               if (ZZ) return {
-                 element: ZZ,
-                 step: "viewProfile"
-               };
-               const QZ = null !== (fZ = dZ(LZ, !0)) && void 0 !== fZ ? fZ : dZ(eZ, !0);
-               return QZ && {
-                 element: QZ,
-                 step: "accountTab"
+           }), [hh, kh]), kh
+         }(tb, Ah, Ph, zb),
+         jb = (0, XB.d)("matchHistory"),
+         eb = (0, xh.useMemo)((() => ch && !yh ? (0, Eb.b)(Gh, ch, mb, jb) : null), [jh, Gh, yh, mb, jb]),
+         Gb = Vb();
+       return (0, ph.jsxs)("div", {
+         className: ih()("PlayerProfile", Zb, {
+           PlayerProfilePortrait: Yh,
+           PlayerProfileShownAtOnce: !Tb
+         }),
+         children: [fb && (0, ph.jsx)(Oh.b, {
+           meta: fb
+         }), (0, ph.jsx)(wh.c, {
+           effect: Kb && (0, ph.jsx)(Kb, {}),
+           children: tb && !yh && !mb && qh.featureFlags.useSocialFeatures && (0, ph.jsx)("div", {
+             className: "PlayerProfileExclusionActions",
+ ... (53 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L114-L149` → after: `L1832-L1842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1832-L1842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L1832-L1842) · [Before (L114-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L114-L149)

```diff
-             }
-             const QZ = dZ(MZ, !0);
-             if (QZ) return {
-               element: QZ,
-               step: "row"
-             };
-             const aZ = dZ(bZ);
-             return aZ && {
-               element: aZ,
-               step: "opener"
-             }
-           }(zZ);
-           tZ((ZZ => null !== ZZ && null !== fZ && ZZ.element === fZ.element && ZZ.step === fZ.step ? ZZ : fZ)), ZZ++, null === fZ && ZZ >= 6 && HZ(!0)
-         };
-         fZ();
-         const QZ = setInterval(fZ, 500);
- ... (20 more removed lines; see GitHub link above)
+             })]
+           }), (0, ph.jsx)(fB, {
+             profile: tb,
+             isOwnProfile: mb,
+             userContext: Gh,
+             loginMode: db,
+             ownPrivacy: pb,
+             friendsFeed: Yb,
+             ownAchievementsPlayer: Wb,
+             refetchProfile: Cb,
+             matchHistorySource: eb
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L179` → after: `L1848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L1848) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L179)

```diff
-   39594: (ZZ, fZ, QZ) => {
+   10782: (hh, bh, Bh) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L183-L184` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L1851-L1852) · [Before (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L183-L184)

```diff
-       f: () => bZ,
-       g: () => vZ
+       h: () => th,
+       l: () => Hh
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L186-L207` → after: `L1854-L1864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1854-L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L1854-L1864) · [Before (L186-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L186-L207)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(74),
-       pZ = QZ(92),
-       yZ = QZ(1801),
-       rZ = QZ(1909),
-       NZ = QZ(1794),
-       gZ = QZ(1590),
-       IZ = QZ(1509),
-       CZ = QZ(39598),
-       KZ = QZ(1395);
- 
-     function vZ(ZZ) {
-       const [fZ, QZ] = (0, GZ.useState)((() => (0, CZ.p)(ZZ)));
-       return (0, GZ.useEffect)((() => (QZ((0, CZ.p)(ZZ)), (0, CZ.O)((() => {
-         QZ((0, CZ.p)(ZZ))
- ... (6 more removed lines; see GitHub link above)
+     Bh(10645);
+     var xh = Bh(52),
+       Vh = Bh(10764),
+       kh = Bh(1467),
+       Oh = Bh(1804),
+       vh = Bh(1950),
+       Zh = Bh(1924),
+       Rh = Bh(1835),
+       nh = Bh(10744),
+       oh = Bh(10738),
+       Wh = Bh(1364);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L211-L213` → after: `L1868-L1871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1868-L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L1868-L1871) · [Before (L211-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L211-L213)

```diff
-         tutorial: fZ,
-         step: QZ,
-         enabled: aZ = !0
+         clips: bh,
+         saver: Bh,
+         goTo: Oh,
+         openFullList: Zh
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L215-L222` → after: `L1873-L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1873-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L1873-L1898) · [Before (L215-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L215-L222)

```diff
-       const sZ = vZ(fZ);
-       return aZ && sZ === QZ
-     }
- 
-     function zZ(ZZ, fZ) {
-       const QZ = (0, CZ.s)(ZZ),
-         aZ = QZ.indexOf(fZ);
-       return !QZ.slice(aZ + 1).some((fZ => (0, CZ.C)(ZZ, fZ)))
+       const {
+         t: Rh
+       } = (0, kh.D)(), [nh, oh] = (0, xh.useState)(!1), Th = Hh(bh);
+       if (0 === Th.length) return null;
+       const fh = Th.length > Vh.e && !nh;
+       return (0, Wh.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, Wh.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: Rh("matchHistory:savedMatches")
+         }), (0, Wh.jsx)(th, {
+           clips: fh ? Th.slice(0, Vh.e) : Th,
+           saver: Bh,
+           goTo: Oh
+         }), fh && (0, Wh.jsx)("button", {
+           type: "button",
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L225-L240` → after: `L1901-L1905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1901-L1905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L1901-L1905) · [Before (L225-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L225-L240)

```diff
-     function hZ(ZZ, fZ, QZ, aZ) {
-       let {
-         tutorial: sZ,
-         step: GZ,
-         waitForClick: pZ = !1,
-         onPrevious: yZ
-       } = ZZ;
-       const rZ = fZ && (0, CZ.z)(sZ, GZ),
-         NZ = fZ && !zZ(sZ, GZ),
-         IZ = pZ ? aZ : QZ;
-       let KZ = null;
-       rZ ? KZ = () => {
-         null === yZ || void 0 === yZ || yZ(), (0, CZ.v)(sZ, GZ)
-       } : NZ && (KZ = () => {
-         (0, CZ.o)(sZ)
-       }), (0, gZ.p)("popup", null !== IZ && void 0 !== IZ ? IZ : QZ, KZ, fZ && null !== IZ, null, rZ ? void 0 : "controller:menusSkipTutorial")
+     function Hh(hh) {
+       const {
+         removed: bh
+       } = (0, nh.n)();
+       return hh.filter((hh => !bh.has(hh.key)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L245-L249` → after: `L1910-L1912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1910-L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L1910-L1912) · [Before (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L245-L249)

```diff
-         tutorial: fZ,
-         step: QZ,
-         text: aZ,
-         waitForClick: sZ = !1,
-         onPrevious: GZ
+         clips: bh,
+         saver: Bh,
+         goTo: Vh
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L252-L280` → after: `L1915-L1989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1915-L1989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L1915-L1989) · [Before (L252-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L252-L280)

```diff
-         t: pZ
-       } = (0, IZ.J)(), yZ = zZ(fZ, QZ);
-       return (0, KZ.jsxs)(KZ.Fragment, {
-         children: [(0, KZ.jsx)("div", {
-           className: "TutorialStepText",
-           children: aZ
-         }), (0, KZ.jsxs)("div", {
-           className: "TutorialStepButtons",
-           children: [(0, CZ.z)(fZ, QZ) && (0, KZ.jsx)(rZ.g, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               null === GZ || void 0 === GZ || GZ(), (0, CZ.v)(fZ, QZ)
-             },
-             children: pZ("tutorial:back")
-           }), !sZ && (0, KZ.jsx)(rZ.d, {
-             className: "TutorialStepButton",
- ... (13 more removed lines; see GitHub link above)
+         t: Th,
+         selectedLanguage: Hh
+       } = (0, kh.D)(), [th, fh] = (0, xh.useState)(new Set), [Xh] = (0, xh.useState)(Date.now), Kh = (0, kh.p)(Hh.code, "homePage:profileTimeAgo");
+       return (0, Wh.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: bh.map((hh => {
+           const bh = (0, oh.u)(hh.game);
+           return (0, Wh.jsxs)("div", {
+             className: "SavedMatchRow",
+             children: [(0, Wh.jsxs)("button", {
+               type: "button",
+               className: "MatchHistoryRow Result-none",
+               onClick: () => {
+                 Vh((0, oh.D)(hh.key, hh.game))
+               },
+               ...(0, vh.getAnalyticsClickAttributes)({
+ ... (59 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L283` → after: `L1992-L2034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R1992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L1992-L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L1992-L2034) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L283)

```diff
-     const nZ = 6;
+   },
+   39477: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Xh
+     });
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(7587),
+       Oh = Bh(1467),
+       vh = Bh(1835),
+       Zh = Bh(1924),
+       Rh = Bh(1965),
+       nh = Bh(1804),
+       oh = Bh(5022),
+       Wh = Bh(1546),
+       Th = Bh(1364);
+ ... (27 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L287-L288` → after: `L2038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2038) · [Before (L287-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L287-L288)

```diff
-         rect: fZ,
-         margin: QZ
+         platform: bh
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L290-L326` → after: `L2040-L2049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2040-L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2040-L2049) · [Before (L290-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L290-L326)

```diff
-       const aZ = Math.max(0, fZ.top - QZ),
-         sZ = fZ.bottom + QZ,
-         GZ = Math.max(0, fZ.left - QZ),
-         pZ = fZ.right + QZ;
-       return (0, KZ.jsxs)(KZ.Fragment, {
-         children: [(0, KZ.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: aZ
-           }
-         }), (0, KZ.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (21 more removed lines; see GitHub link above)
+       const Bh = "youtube" === bh;
+       return (0, Th.jsxs)("span", {
+         className: Vh()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: Bh
+         }),
+         children: [Bh && (0, Th.jsx)(oh.c, {
+           variant: "white"
+         }), !Bh && (0, Th.jsx)(vh.b, {
+           name: Hh[bh].icon,
+           kit: "brands"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L333-L339` → after: `L2056-L2060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2056-L2060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2056-L2060) · [Before (L333-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L333-L339)

```diff
-         target: fZ,
-         placement: QZ,
-         boxRef: aZ,
-         className: rZ,
-         spotlight: gZ = !0,
-         spotlightMargin: IZ = nZ,
-         children: CZ
+         platform: bh,
+         link: Bh,
+         editable: xh,
+         userContext: Vh,
+         onLinksUpdated: oh
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L342-L369` → after: `L2063-L2090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2063-L2090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2063-L2090) · [Before (L342-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L342-L369)

```diff
-         getArrowProps: vZ,
-         getTooltipProps: uZ,
-         setTooltipRef: qZ,
-         setTriggerRef: zZ,
-         update: hZ
-       } = (0, yZ.b)({
-         placement: QZ,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, IZ]
-       });
-       (0, GZ.useLayoutEffect)((() => {
-         zZ(fZ)
-       }), [fZ, zZ]);
- ... (12 more removed lines; see GitHub link above)
+         t: fh
+       } = (0, Oh.D)(), Xh = Hh[bh];
+       if (!Bh && !xh) return null;
+ 
+       function Kh() {
+         var hh;
+         if (!Vh || !oh) return;
+         nh.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: Xh.name
+             }
+           },
+           prefixText: kh.s[bh],
+           placeholderText: "playBloxd",
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L388-L403` → after: `L2093-L2135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2093-L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2093-L2135) · [Before (L388-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L388-L403)

```diff
-       }), [fZ, gZ]);
-       const cZ = (0, GZ.useCallback)((ZZ => {
-         qZ(ZZ), aZ && (aZ.current = ZZ)
-       }), [qZ, aZ]);
-       return (0, pZ.createPortal)((0, KZ.jsxs)(KZ.Fragment, {
-         children: [oZ && (0, KZ.jsx)(JZ, {
-           rect: oZ,
-           margin: IZ
-         }), (0, KZ.jsxs)("div", {
-           ref: cZ,
-           ...uZ({
-             className: sZ()("tooltip-container SmallTextLight TutorialStep", rZ)
-           }),
-           children: [CZ, (0, KZ.jsx)("div", {
-             ...vZ({
-               className: "tooltip-arrow"
+       }
+       if (Bh) {
+         const hh = `@${Bh.handle}`;
+         return (0, Th.jsxs)(Wh.c, {
+           as: "a",
+           level: 3,
+           interactive: !0,
+           className: "PlayerProfileSocialLink",
+           style: {
+             "--boxBackground": Xh.color
+           },
+           href: Bh.profileUrl,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: [(0, Th.jsxs)("div", {
+             className: "PlayerProfileSocialLinkMain",
+ ... (27 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L406-L430` → after: `L2138-L2169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2138-L2169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2138-L2169) · [Before (L406-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L406-L430)

```diff
-         })]
-       }), (0, NZ.n)())
-     }
-     const bZ = (0, GZ.forwardRef)((function(ZZ, fZ) {
-       let {
-         placement: QZ = "right",
-         children: aZ,
-         ...sZ
-       } = ZZ;
-       const pZ = qZ(sZ),
-         yZ = (0, GZ.useRef)(null),
-         rZ = (0, GZ.useRef)(null);
-       hZ(sZ, pZ, yZ, rZ);
-       const [NZ, gZ] = (0, GZ.useState)(null), IZ = aZ.ref, CZ = (0, GZ.useCallback)((ZZ => {
-         rZ.current = ZZ, gZ(ZZ), uZ(fZ, ZZ), uZ(IZ, ZZ)
-       }), [fZ, IZ]);
- ... (9 more removed lines; see GitHub link above)
+         })
+       }
+       return (0, Th.jsxs)(Wh.c, {
+         as: "button",
+         level: 3,
+         interactive: !0,
+         type: "button",
+         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
+         style: {
+           "--boxBackground": Xh.color
+         },
+         ...(0, Zh.ib)(),
+         onClick: () => {
+           Kh()
+         },
+         children: [(0, Th.jsx)(th, {
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L434` → after: `L2173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2173) · [Before (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L434)

```diff
-     }));
+     }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L437-L440` → after: `L2176-L2186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2176-L2186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2176-L2186) · [Before (L437-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L437-L440)

```diff
-       const fZ = qZ(ZZ),
-         QZ = (0, GZ.useRef)(null);
-       return hZ(ZZ, fZ, QZ, null), fZ ? (0, pZ.createPortal)((0, KZ.jsx)("div", {
-         className: "TutorialCentreBackdrop",
+       let {
+         socialLinks: bh,
+         editable: Bh = !1,
+         userContext: xh,
+         onLinksUpdated: Vh
+       } = hh;
+       if (!Bh && 0 === bh.length) return null;
+       const Oh = new Map(bh.map((hh => [hh.platform, hh]))),
+         vh = Bh ? kh.r : bh.map((hh => hh.platform));
+       return (0, Th.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L442-L446` → after: `L2188-L2195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2188-L2195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2188-L2195) · [Before (L442-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L442-L446)

```diff
-           ref: QZ,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, KZ.jsx)(oZ, {
-             ...ZZ
-           })
+           className: "PlayerProfileSocialLinksList",
+           children: vh.map((hh => (0, Th.jsx)(fh, {
+             platform: hh,
+             link: Oh.get(hh),
+             editable: Bh,
+             userContext: xh,
+             onLinksUpdated: Vh
+           }, hh)))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L448` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2197) · [Before (L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L448)

```diff
-       }), (0, NZ.n)()) : null
+       })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L451` → after: `L2200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2200) · [Before (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L451)

```diff
-   13337: (ZZ, fZ, QZ) => {
+   10628: (hh, bh, Bh) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L454-L538` → after: `L2204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2204) · [Before (L454-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L454-L538)

```diff
-       i: () => CZ,
-       m: () => sZ.k,
-       n: () => sZ.m,
-       r: () => sZ.o,
-       v: () => sZ.p
-     });
-     var aZ = QZ(3227),
-       sZ = QZ(1590);
-     const GZ = ZZ => {
-         const fZ = [];
-         let QZ = ZZ;
-         for (; QZ && QZ !== document.body;) {
-           const ZZ = getComputedStyle(QZ).zIndex;
-           "auto" !== ZZ && fZ.push(Number(ZZ) || 0), QZ = QZ.parentElement
-         }
-         return fZ.reverse()
- ... (69 more removed lines; see GitHub link above)
+       g: () => Rh
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L540-L565` → after: `L2206-L2208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2206-L2208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2206-L2208) · [Before (L540-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L540-L565)

```diff
-     var aZ = QZ(34);
-     const sZ = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       GZ = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       pZ = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       yZ = GZ.filter((ZZ => "docsButton" !== ZZ)),
-       rZ = pZ.filter((ZZ => "aiHelperButton" !== ZZ)),
-       NZ = "codeEditorTutorials",
-       gZ = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       IZ = {
-         welcome: "welcomeComplete",
- ... (10 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(1965),
+       kh = Bh(10637);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L568-L570` → after: `L2211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2211) · [Before (L568-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L568-L570)

```diff
-       hZ.forEach((ZZ => {
-         ZZ()
-       }))
+       return Bh.e(187).then((() => Bh(44313)))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L573-L585` → after: `L2215-L2216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2215-L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2215-L2216) · [Before (L573-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L573-L585)

```diff
-     function nZ() {
-       if (!CZ) {
-         const ZZ = aZ.j.getItem(NZ);
-         CZ = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof ZZ && null !== ZZ ? ZZ : {}
-         }
-       }
-       return CZ
+     function Zh(hh, bh, Bh) {
+       return Vh.c.setFriendsFeedPrivacy(hh, bh, Bh)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L588-L593` → after: `L2219-L2277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2219-L2277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2219-L2277) · [Before (L588-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L588-L593)

```diff
-     function JZ(ZZ) {
-       const fZ = nZ();
-       fZ[ZZ] || (CZ = {
-         ...fZ,
-         [ZZ]: !0
-       }, aZ.j.setItem(NZ, CZ))
+     function Rh(hh, bh) {
+       var Bh;
+       const [Rh, nh] = (0, xh.useState)(null), [oh, Wh] = (0, xh.useState)(null), Th = (0, xh.useRef)({
+         userContext: hh,
+         target: bh
+       });
+       Th.current = {
+         userContext: hh,
+         target: bh
+       };
+       const Hh = (0, xh.useRef)(0),
+         th = (0, xh.useCallback)(((hh, bh) => {
+           const Bh = () => Th.current.userContext === hh && Th.current.target === bh;
+           if (!Bh()) return Promise.resolve(!1);
+           const xh = ++Hh.current;
+           return Wh(null), Vh.c.getFriendsFeed(hh, bh === vh ? null : bh).then((Vh => {
+ ... (43 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L596-L597` → after: `L2287-L2291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2287-L2291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2287-L2291) · [Before (L596-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L596-L597)

```diff
-     function cZ(ZZ) {
-       return "docsOverview" === ZZ ? GZ : "aiHelperOverview" === ZZ ? pZ : KZ ? sZ[KZ] : []
+     function kh(hh, bh, Bh) {
+       const xh = {
+         ...hh
+       };
+       return xh[bh] = Bh, xh
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L600-L601` → after: `L2294-L2356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2294-L2356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2294-L2356) · [Before (L600-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L600-L601)

```diff
-     function bZ(ZZ) {
-       return ("worldCodeButton" !== ZZ || !nZ().worldCodeIntroShown) && !zZ.has(ZZ)
+     function Oh(hh, bh, Bh, Oh, vh) {
+       const [Zh, Rh] = (0, xh.useState)(null), [nh, oh] = (0, xh.useState)(bh);
+       nh !== bh && (oh(bh), Rh(null));
+       const Wh = (0, xh.useRef)({}),
+         Th = (0, xh.useRef)(0),
+         Hh = (0, xh.useRef)(null),
+         th = (0, xh.useRef)({}),
+         fh = (0, xh.useRef)(!0);
+       (0, xh.useEffect)((() => (fh.current = !0, () => {
+         fh.current = !1
+       })), []);
+       const Xh = (0, xh.useCallback)(((hh, bh, Bh) => {
+           Rh((xh => {
+             const Vh = (null === xh || void 0 === xh ? void 0 : xh.userContext) === hh ? xh.bySection : {};
+             return {
+               userContext: hh,
+ ... (47 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L604-L606` → after: `L2428-L2435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2428-L2435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2428-L2435) · [Before (L604-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L604-L606)

```diff
-     function AZ(ZZ) {
-       var fZ;
-       return (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ ? qZ.stepsDone : vZ
+     function Oh() {
+       const hh = kh.sendCount;
+       return {
+         whenSaved: async () => {
+           const bh = await kh.whenSaved();
+           return kh.failedSince(hh) ? "failed" : bh ? "saved" : "unsaved"
+         }
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L610-L620` → after: `L2439-L2445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2439-L2445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2439-L2445) · [Before (L610-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L610-L620)

```diff
-       if (! function(ZZ) {
-           return qZ ? qZ.name === ZZ : "welcome" === ZZ
-         }(ZZ) || !bZ(fZ) || AZ(ZZ).has(fZ)) return !1;
-       if (qZ) return !0;
-       const QZ = gZ[fZ];
-       return QZ ? !nZ()[QZ] || uZ.has(fZ) : !nZ()[IZ[ZZ]]
-     }
- 
-     function SZ(ZZ) {
-       var fZ;
-       return null !== (fZ = cZ(ZZ).find((fZ => WZ(ZZ, fZ)))) && void 0 !== fZ ? fZ : null
+       for (const [Bh, xh] of bh) hh.setPlayerCosmetics(Bh, xh);
+       if (null === xh.gameBridge.latest("connectedGame").websocketUrl) kh.save(hh, bh);
+       else
+         for (const [Bh, Vh] of bh) xh.gameBridge.send("updateMyCosmetic", {
+           RV: Bh,
+           nV: Vh
+         })
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L624-L625` → after: `L2468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2468) · [Before (L624-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L624-L625)

```diff
-       var fZ;
-       JZ(IZ[ZZ]), (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ && (qZ = null)
+       return Zh[hh]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L629-L645` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2472) · [Before (L629-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L629-L645)

```diff
-       const fZ = (qZ ? [qZ.name] : ["welcome", "docsOverview"]).find((fZ => SZ(fZ) === ZZ));
-       if (!fZ) return;
-       AZ(fZ).add(ZZ);
-       const QZ = gZ[ZZ];
-       QZ && (JZ(QZ), qZ || uZ.add(ZZ)), null === SZ(fZ) && LZ(fZ), oZ()
-     }
- 
-     function MZ(ZZ, fZ) {
-       const QZ = cZ(ZZ),
-         aZ = AZ(ZZ);
-       for (let sZ = QZ.indexOf(fZ) - 1; sZ >= 0; sZ--)
-         if (aZ.has(QZ[sZ]) && bZ(QZ[sZ])) return QZ[sZ];
-       return null
-     }
- 
-     function XZ(ZZ, fZ) {
- ... (1 more removed lines; see GitHub link above)
+       return (0, vh.b)(hh) ? "outdated" : hh instanceof xh.d ? 429 === hh.httpCode ? "busy" : "server" : "offline"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L648-L650` → after: `L2475-L2481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2475-L2481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2475-L2481) · [Before (L648-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L648-L650)

```diff
-     function dZ(ZZ, fZ) {
-       const QZ = MZ(ZZ, fZ);
-       QZ && (AZ(ZZ).delete(QZ), oZ())
+     function oh(hh, bh, Bh) {
+       return (0, Oh.postJsonWithMetricsCookiesAndJsonResponse)(`${kh.clientSideServerUrls.indexUrl}${bh}`, Bh, {
+         retries: 3
+       }, hh.getMetricsCookies()).catch((hh => (console.error("Bad response from the server when trying to change name:", bh, hh), {
+         outcome: "failed",
+         failure: nh(hh)
+       })))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L654-L657` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2485) · [Before (L654-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L654-L657)

```diff
-       LZ(ZZ), "welcome" === ZZ && cZ("welcome").forEach((ZZ => {
-         const fZ = gZ[ZZ];
-         fZ && JZ(fZ)
-       })), oZ()
+       return "outcome" in hh && "failed" === hh.outcome
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L661-L664` → after: `L2489-L2492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2489-L2492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2489-L2492) · [Before (L661-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L661-L664)

```diff
-       qZ = {
-         name: ZZ,
-         stepsDone: new Set
-       }, oZ()
+       return console.error("Error when trying to get with new name from DB", hh), {
+         outcome: "refused",
+         message: hh
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L666-L668` → after: `L2494-L2499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2494-L2499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2494-L2499) · [Before (L666-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L666-L668)

```diff
- 
-     function iZ() {
-       (qZ || 0 !== vZ.size || 0 !== uZ.size) && (qZ = null, vZ.clear(), uZ.clear(), oZ())
+     async function Hh(hh) {
+       const bh = await oh(hh, "/index/name/random", {});
+       return Wh(bh) ? bh : "err" in bh ? Th(bh.err) : (hh.setPlayerName(bh.name), {
+         outcome: "changed",
+         name: bh.name
+       })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L670-L673` → after: `L2501-L2510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2501-L2510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2501-L2510) · [Before (L670-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L670-L673)

```diff
- 
-     function HZ(ZZ, fZ) {
-       const QZ = fZ ? ZZ : KZ === ZZ ? null : KZ;
-       QZ !== KZ && (KZ = QZ, oZ())
+     async function th(hh, bh) {
+       const Bh = await oh(hh, "/index/name/update", {
+         name: bh
+       });
+       return Wh(Bh) ? Bh : "err" in Bh ? Th(Bh.err) : Bh.nameExists ? {
+         outcome: "taken"
+       } : (hh.setPlayerName(bh), {
+         outcome: "changed",
+         name: bh
+       })
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L677` → after: `L2514-L2517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2514-L2517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2514-L2517) · [Before (L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L677)

```diff
-       zZ.has(ZZ) === fZ && (fZ ? zZ.delete(ZZ) : zZ.add(ZZ), oZ())
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const xh = 1 === bh ? 1 : 10 ** (bh - 1),
+         kh = String(xh + Math.floor(Bh() * (10 ** bh - xh)));
+       return `${hh.slice(0,Vh.h-bh)}${kh}`
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L679-L682` → after: `L2519-L2529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2519-L2529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2519-L2529) · [Before (L679-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L679-L682)

```diff
- 
-     function UZ(ZZ) {
-       return hZ.add(ZZ), () => {
-         hZ.delete(ZZ)
+     const Xh = [1, 2, 3, 4];
+     async function Kh(hh, bh) {
+       const Bh = await th(hh, bh);
+       if ("taken" !== Bh.outcome) return Bh;
+       for (const xh of Xh) {
+         const Bh = fh(bh, xh),
+           Vh = await th(hh, Bh);
+         if ("taken" !== Vh.outcome) return Vh
+       }
+       return {
+         outcome: "taken"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L686` → after: `L2533-L2543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R2533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L2533-L2543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L2533-L2543) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L686)

```diff
-   10455: () => {}
+   10622: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => xh,
+       f: () => Vh,
+       j: () => kh
+     });
+     const xh = 50,
+       Vh = ["gameAndTime", "gameOnly", "hidden"],
+       kh = ["shown", "hidden"]
+   },
+   10514: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/183.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/183.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95)

#### 1. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L4-L6)

```diff
-   10545: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => zZ
+   39531: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       MetaInventoryTutorial: () => ah
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L8-L22` → after: `L8-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L8-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L8-L72) · [Before (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L8-L22)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(74),
-       pZ = QZ(2780),
-       yZ = QZ(164),
-       rZ = QZ(2003),
-       NZ = QZ(10487),
-       gZ = QZ(1509),
-       IZ = QZ(1782),
-       CZ = QZ(1970),
-       KZ = QZ(8475),
-       vZ = QZ(1909),
-       uZ = QZ(10554),
-       qZ = QZ(1395);
-     const zZ = (0, GZ.memo)((function(ZZ) {
+     Bh(10514);
+     var xh = Bh(52),
+       Vh = Bh(66),
+       kh = Bh(1986),
+       Oh = Bh(19),
+       vh = Bh(13460),
+       Zh = Bh(1467),
+       Rh = Bh(1924),
+       nh = Bh(1815),
+       oh = Bh(39538),
+       Wh = Bh(1388),
+       Th = Bh(7174),
+       Hh = Bh(429),
+       th = Bh(1334),
+       fh = Bh(1342),
+       Xh = Bh(1804),
+ ... (49 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L30-L80` → after: `L75-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L75-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L75-L132) · [Before (L30-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L30-L80)

```diff
-         t: hZ,
-         selectedLanguage: oZ
-       } = (0, gZ.J)(), [nZ, JZ] = (0, GZ.useState)(!1), [cZ, bZ] = (0, GZ.useState)(null), {
-         delegationId: AZ,
-         game: WZ,
-         membershipName: SZ,
-         cores: LZ,
-         lockedUntil: eZ,
-         unlocked: MZ
-       } = QZ, XZ = null !== (fZ = null === WZ || void 0 === WZ ? void 0 : WZ.name) && void 0 !== fZ ? fZ : hZ("memberCores:unavailableGame"), dZ = (0, pZ.G)(LZ), EZ = MZ || Date.now() >= eZ, tZ = ZZ => hZ("memberCores:lockedUntil", {
-         date: (0, uZ.b)(oZ.code, "memberCores:lockedUntil", ZZ)
-       });
-       let iZ = null;
-       null !== aZ ? iZ = hZ("memberCores:endsOn", {
-         date: (0, uZ.b)(oZ.code, "memberCores:endsOn", aZ)
-       }) : EZ || (iZ = tZ(eZ));
- ... (35 more removed lines; see GitHub link above)
+         t: bh
+       } = (0, Zh.D)(), {
+         userContext: Bh
+       } = (0, Wh.e)(), Hh = (0, Kh.u)(Bh), {
+         pathname: th
+       } = (0, kh.q)(), {
+         gameState: fh
+       } = (0, Oh.m)(["gameState"]), Xh = mh(), [ah, Nh] = (0, xh.useState)(null), [gh, Fh] = (0, xh.useState)(!1), sh = (0, xh.useRef)(null), [qh, zh] = (0, xh.useState)(Jh), ch = null !== (hh = null === Hh || void 0 === Hh ? void 0 : Hh.items[Hh.items.length - 1]) && void 0 !==  … [truncated]
+       (0, xh.useEffect)((() => {
+         if (Nh(null), Fh(!1), !Dh) return;
+         let hh = 0;
+         const bh = () => {
+           const bh = function(hh) {
+             var bh;
+             if ("blockPass" === hh) {
+               const hh = Sh(Qh, !0);
+ ... (42 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L82-L113` → after: `L134-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L134-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L134-L149) · [Before (L82-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L82-L113)

```diff
-       };
-       return (0, qZ.jsxs)("div", {
-         className: sZ()("MemberCoreDelegation", {
-           MemberCoreDelegationCompact: zZ
-         }),
-         children: [!zZ && null !== WZ && (0, qZ.jsx)(CZ.LinkPreserveSearch, {
-           "aria-label": WZ.name,
-           to: (0, rZ.x)((0, yZ.A)(WZ.schematicId), null === WZ.urlId ? null : {
-             urlId: WZ.urlId,
-             name: WZ.name
-           }),
-           children: (0, qZ.jsx)("div", {
-             className: "MemberCoreDelegationImage",
-             children: (0, qZ.jsx)(KZ.e, {
-               game: WZ
-             })
- ... (16 more removed lines; see GitHub link above)
+       }), [Dh, Xh, th]);
+       const jh = Dh && null !== ch && (null !== ah || null === ah && gh && null === Xh),
+         eh = null === ah || "row" === ah.step,
+         Gh = eh ? () => {
+           (0, Kh.j)(Bh, !0)
+         } : () => {
+           Jh = !0, zh(!0)
+         },
+         yh = null !== ah && "blockPassExit" === ah.step;
+       if ((0, vh.l)("popup", sh, Gh, jh && !yh), !jh) return null;
+       let Ph;
+       Ph = null === ah ? `${bh(Ch[ch.kind])} ${bh("metaInventory:tutorialWhere")}` : "opener" === ah.step ? `${bh(Ch[ch.kind])} ${bh("metaInventory:tutorialOpener")}` : "blockPassExit" === ah.step ? `${bh(Ch.xpBoost)} ${bh("metaInventory:tutorialOpener")}` : "hubSettings" === ah. … [truncated]
+       const rh = (0, lh.jsxs)(lh.Fragment, {
+         children: [(0, lh.jsxs)("div", {
+           className: "TutorialStepText MetaInventoryTutorialText",
+           children: [null !== ah && (0, lh.jsx)(Th.e, {}), (0, lh.jsx)("span", {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L116-L126` → after: `L152-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L152-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L152-L159) · [Before (L116-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L116-L126)

```diff
-         }), (0, qZ.jsxs)("div", {
-           className: "MemberCoreDelegationActions",
-           children: [EZ && (0, qZ.jsx)(vZ.M, {
-             className: "MemberCoreDelegationButton",
-             loading: nZ,
-             padDestructive: !0,
-             onClick: () => {
-               HZ()
-             },
-             children: hZ("memberCores:end")
-           }), !1]
+         }), (0, lh.jsx)("div", {
+           className: "TutorialStepButtons",
+           children: (0, lh.jsx)(Rh.f, {
+             className: "TutorialStepButton",
+             padDefaultFocus: !0,
+             onClick: Gh,
+             children: bh(eh ? "tutorial:done" : "metaInventory:later")
+           })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L129` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L178) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L129)

```diff
-     }))
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L131` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L180) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L131)

```diff
-   10559: (ZZ, fZ, QZ) => {
+   39538: (hh, bh, Bh) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L135` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L185) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L135)

```diff
-       l: () => zZ
+       k: () => Hh
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L137` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L187) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L137)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L139-L150` → after: `L189-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L189-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L189-L204) · [Before (L139-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L139-L150)

```diff
-       GZ = QZ(74),
-       pZ = QZ(2780),
-       yZ = QZ(5511),
-       rZ = QZ(10492),
-       NZ = QZ(1509),
-       gZ = QZ(5414),
-       IZ = QZ(5447),
-       CZ = QZ(4513),
-       KZ = QZ(5749),
-       vZ = QZ(1909),
-       uZ = QZ(5754),
-       qZ = QZ(1395);
+       kh = Bh(52),
+       Oh = Bh(66),
+       vh = Bh(1824),
+       Zh = Bh(1924),
+       Rh = Bh(1815),
+       nh = Bh(1559),
+       oh = Bh(1467),
+       Wh = Bh(39541),
+       Th = Bh(1364);
+ 
+     function Hh(hh) {
+       const [bh, Bh] = (0, kh.useState)((() => (0, Wh.p)(hh)));
+       return (0, kh.useEffect)((() => (Bh((0, Wh.p)(hh)), (0, Wh.R)((() => {
+         Bh((0, Wh.p)(hh))
+       })))), [hh]), bh
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L153-L155` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L207) · [Before (L153-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L153-L155)

```diff
-       var QZ, aZ, sZ;
-       let GZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return null === ZZ ? null : null !== (QZ = null !== (aZ = null !== (sZ = ZZ.find((ZZ => ZZ.cores === fZ))) && void 0 !== sZ ? sZ : (0, rZ.n)(ZZ, GZ)) && void 0 !== aZ ? aZ : ZZ.at(-1)) && void 0 !== QZ ? QZ : null
+       "function" === typeof hh ? hh(bh) : hh && (hh.current = bh)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L161-L172` → after: `L212-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L212-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L212-L214) · [Before (L161-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L161-L172)

```diff
-         plans: QZ,
-         loadingLevels: aZ = pZ.y,
-         actionLabel: sZ,
-         busy: rZ,
-         paymentPending: CZ = !1,
-         notice: hZ,
-         closed: nZ = !1,
-         analyticsClick: JZ,
-         quiet: cZ = !1,
-         startOnCores: bZ = 0,
-         cv: AZ,
-         onChoose: WZ
+         tutorial: bh,
+         step: Bh,
+         enabled: xh = !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L174-L225` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L216-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L216-L217) · [Before (L174-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L174-L225)

```diff
-       const {
-         t: SZ
-       } = (0, NZ.J)(), LZ = cZ ? vZ.d : vZ.k, [eZ, MZ] = (0, GZ.useState)(null), XZ = void 0 === AZ ? eZ : AZ.cores, dZ = zZ(QZ, XZ, bZ), EZ = null === dZ ? "\u2026" : (0, yZ.f)(SZ, dZ.pkg, "short"), tZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.map((ZZ => ({
-         cores: ZZ.cores,
-         pkg: ZZ.pkg
-       })))) && void 0 !== fZ ? fZ : aZ.map((ZZ => ({
-         cores: ZZ,
-         pkg: null
-       })));
-       return (0, qZ.jsxs)(qZ.Fragment, {
-         children: [(0, qZ.jsx)("div", {
-           className: "MemberCorePlans",
-           children: tZ.map((ZZ => {
-             let {
-               cores: fZ,
-               pkg: aZ
- ... (36 more removed lines; see GitHub link above)
+       const Vh = Hh(bh);
+       return xh && Vh === Bh
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L266-L279` → after: `L220-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L220-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L220-L223) · [Before (L266-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L266-L279)

```diff
-     function nZ(ZZ) {
-       let {
-         retry: fZ
-       } = ZZ;
-       return (0, qZ.jsx)("section", {
-         className: "MemberCoresSection",
-         children: (0, qZ.jsx)(IZ.c, {
-           messageKey: "memberCores:plansLoadFailed",
-           retry: fZ,
-           unwrapped: !0,
-           noticeClassName: "MemberCoresError",
-           buttonClassName: "MemberCoresButton MemberCorePlansRetry"
-         })
-       })
+     function Xh(hh, bh) {
+       const Bh = (0, Wh.r)(hh),
+         xh = Bh.indexOf(bh);
+       return !Bh.slice(xh + 1).some((bh => (0, Wh.A)(hh, bh)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L295` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L226) · [Before (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L295)

```diff
-     function IZ(ZZ) {
+     function Kh(hh, bh, Bh, xh) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L297-L301` → after: `L228-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L228-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L228-L231) · [Before (L297-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L297-L301)

```diff
-         upgrading: fZ,
-         quiet: QZ = !1,
-         cv: IZ,
-         startOnCores: CZ = 0,
-         saysWhyClosed: KZ = !0
+         tutorial: Vh,
+         step: kh,
+         waitForClick: Oh = !1,
+         onPrevious: vh
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L303-L351` → after: `L233-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L233-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L233-L241) · [Before (L303-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L303-L351)

```diff
-       const {
-         t: vZ
-       } = (0, rZ.J)(), {
-         plans: uZ,
-         loadFailed: qZ,
-         retry: zZ,
-         purchaseUnderWay: hZ,
-         subscribeHeld: oZ,
-         notice: nZ,
-         changePlan: JZ
-       } = (0, yZ.c)(pZ.e), cZ = null === uZ ? null : (0, sZ.f)(uZ, fZ.levels), bZ = fZ.subscription.actions.planChangedToday;
-       return qZ ? (0, gZ.jsx)(NZ.h, {
-         retry: zZ
-       }) : 0 === (null === cZ || void 0 === cZ ? void 0 : cZ.length) ? null : (0, gZ.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [(0, gZ.jsx)("h2", {
- ... (33 more removed lines; see GitHub link above)
+       const Zh = bh && (0, Wh.y)(Vh, kh),
+         Rh = bh && !Xh(Vh, kh),
+         oh = Oh ? xh : Bh;
+       let Th = null;
+       Zh ? Th = () => {
+         null === vh || void 0 === vh || vh(), (0, Wh.v)(Vh, kh)
+       } : Rh && (Th = () => {
+         (0, Wh.m)(Vh)
+       }), (0, nh.t)("popup", null !== oh && void 0 !== oh ? oh : Bh, Th, bh && null !== oh, null, Zh ? void 0 : "controller:menusSkipTutorial")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L364-L365` → after: `L246-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L246-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L246-L250) · [Before (L364-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L364-L365)

```diff
-         mine: fZ,
-         amountClassName: QZ
+         tutorial: bh,
+         step: Bh,
+         text: xh,
+         waitForClick: Vh = !1,
+         onPrevious: kh
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L369` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L254) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L369)

```diff
-       } = (0, aZ.J)();
+       } = (0, oh.D)(), vh = Xh(bh, Bh);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L371-L375` → after: `L256-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L256-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L256-L280) · [Before (L371-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L371-L375)

```diff
-         children: [(0, GZ.jsx)(sZ.c, {
-           amount: fZ.freeCores,
-           className: QZ
-         }), pZ(1 === fZ.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
-           owned: String(fZ.ownedCores)
+         children: [(0, Th.jsx)("div", {
+           className: "TutorialStepText",
+           children: xh
+         }), (0, Th.jsxs)("div", {
+           className: "TutorialStepButtons",
+           children: [(0, Wh.y)(bh, Bh) && (0, Th.jsx)(Zh.f, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               null === kh || void 0 === kh || kh(), (0, Wh.v)(bh, Bh)
+             },
+             children: Oh("tutorial:back")
+           }), !Vh && (0, Th.jsx)(Zh.c, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               (0, Wh.h)(Bh)
+             },
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L379-L400` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L284) · [Before (L379-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L379-L400)

```diff
-   },
-   10517: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => IZ
-     });
-     var aZ = QZ(2780),
-       sZ = QZ(2737),
-       GZ = QZ(1509),
-       pZ = QZ(5566),
-       yZ = QZ(1395);
-     const rZ = {
-         keepsUntil: "memberCores:cancelKeepsUntil",
-         endsNow: "memberCores:cancelEndsNow"
-       },
-       NZ = {
-         appStore: {
- ... (6 more removed lines; see GitHub link above)
+     const wh = 6;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L404` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L288-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L288-L289) · [Before (L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L404)

```diff
-         subscription: fZ
+         rect: bh,
+         margin: Bh
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L406-L428` → after: `L291-L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L291-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L291-L328) · [Before (L406-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L406-L428)

```diff
-       if ("googlePlay" !== (0, sZ.getBillingStore)() || null === fZ || 0 === fZ.actions.changeTo.length || !(0, sZ.storeChangesPlansHere)()) return NZ;
-       const QZ = (0, aZ.K)(fZ.info.productId) === aZ.y[0];
-       return {
-         ...NZ,
-         googlePlay: QZ ? {} : {
-           renewingNote: "memberCores:smallerPlanAfterCancel"
-         }
-       }
-     }
- 
-     function IZ(ZZ) {
-       let {
-         management: fZ,
-         backsMemberships: QZ
-       } = ZZ;
-       const {
- ... (7 more removed lines; see GitHub link above)
+       const xh = Math.max(0, bh.top - Bh),
+         Vh = bh.bottom + Bh,
+         kh = Math.max(0, bh.left - Bh),
+         Oh = bh.right + Bh;
+       return (0, Th.jsxs)(Th.Fragment, {
+         children: [(0, Th.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+             top: 0,
+             left: 0,
+             right: 0,
+             height: xh
+           }
+         }), (0, Th.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+ ... (22 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L438-L460` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L332) · [Before (L438-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L438-L460)

```diff
-     function sZ(ZZ, fZ, QZ) {
-       return (0, aZ.i)(ZZ, fZ, function(ZZ) {
-         return 6e4 * Math.ceil(ZZ / 6e4)
-       }(QZ), {
-         month: "short",
-         day: "numeric"
-       })
-     }
-   },
-   10523: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => KZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(74),
- ... (7 more removed lines; see GitHub link above)
+     function Ch(hh) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L462-L467` → after: `L334-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L334-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L334-L340) · [Before (L462-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L462-L467)

```diff
-         entry: {
-           game: fZ
-         },
-         lit: QZ,
-         analyticsValue: aZ,
-         onClick: GZ
+         target: bh,
+         placement: Bh,
+         boxRef: xh,
+         className: Zh,
+         spotlight: nh = !0,
+         spotlightMargin: oh = wh,
+         children: Wh
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L470-L484` → after: `L343-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L343-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L343-L400) · [Before (L470-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L470-L484)

```diff
-         schematicId: CZ,
-         name: KZ
-       } = fZ;
-       return (0, IZ.jsx)("li", {
-         className: sZ()("MemberCoresGameTile", {
-           MemberCoresGameTileLit: QZ
-         }),
-         children: (0, IZ.jsxs)(NZ.LinkPreserveSearch, {
-           className: "MemberCoresGameTileLink",
-           to: (0, yZ.x)((0, pZ.A)(CZ), fZ),
-           showPress: !0,
-           title: KZ,
-           ...(0, rZ.getAnalyticsClickAttributes)({
-             id: "store.member_cores",
-             value: aZ
+         getArrowProps: Hh,
+         getTooltipProps: th,
+         setTooltipRef: fh,
+         setTriggerRef: Xh,
+         update: Kh
+       } = (0, vh.d)({
+         placement: Bh,
+         trigger: null,
+         visible: !0,
+         interactive: !0,
+         closeOnOutsideClick: !1,
+         offset: [0, oh]
+       });
+       (0, kh.useLayoutEffect)((() => {
+         Xh(bh)
+       }), [bh, Xh]);
+ ... (42 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L486-L490` → after: `L402-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L402-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L402-L404) · [Before (L486-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L486-L490)

```diff
-           onClick: GZ,
-           children: [(0, IZ.jsx)("span", {
-             className: "MemberCoresGameTileImage",
-             children: (0, IZ.jsx)(gZ.e, {
-               game: fZ
+           children: [Wh, (0, Th.jsx)("div", {
+             ...Hh({
+               className: "tooltip-arrow"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L496` → after: `L407-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L407-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L407-L433) · [Before (L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L496)

```diff
-         })
+         })]
+       }), (0, Rh.j)())
+     }
+     const ih = (0, kh.forwardRef)((function(hh, bh) {
+       let {
+         placement: Bh = "right",
+         children: xh,
+         ...Vh
+       } = hh;
+       const Oh = fh(Vh),
+         vh = (0, kh.useRef)(null),
+         Zh = (0, kh.useRef)(null);
+       Kh(Vh, Oh, vh, Zh);
+       const [Rh, nh] = (0, kh.useState)(null), oh = xh.ref, Wh = (0, kh.useCallback)((hh => {
+         Zh.current = hh, nh(hh), th(bh, hh), th(oh, hh)
+       }), [bh, oh]);
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L501-L522` → after: `L438-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L438-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L438-L449) · [Before (L501-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L501-L522)

```diff
-       let {
-         games: fZ,
-         layout: QZ,
-         joinable: aZ,
-         analyticsValue: GZ,
-         onClick: pZ
-       } = ZZ;
-       return (0, IZ.jsx)("ul", {
-         className: sZ()("MemberCoresGameTiles", {
-           MemberCoresGameTilesPage: "page" === QZ,
-           MemberCoresGameTilesFew: "card" === QZ && fZ.length <= 3
-         }),
-         children: fZ.map((ZZ => {
-           var fZ;
-           return (0, IZ.jsx)(CZ, {
-             entry: ZZ,
- ... (6 more removed lines; see GitHub link above)
+       const bh = fh(hh),
+         Bh = (0, kh.useRef)(null);
+       return Kh(hh, bh, Bh, null), bh ? (0, Oh.createPortal)((0, Th.jsx)("div", {
+         className: "TutorialCentreBackdrop",
+         children: (0, Th.jsx)("div", {
+           ref: Bh,
+           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
+           children: (0, Th.jsx)(mh, {
+             ...hh
+           })
+         })
+       }), (0, Rh.j)()) : null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L525` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L452) · [Before (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L525)

```diff
-   10536: (ZZ, fZ, QZ) => {
+   13460: (hh, bh, Bh) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L527-L529` → after: `L454-L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L454-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L454-L459) · [Before (L527-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L527-L529)

```diff
-       c: () => vZ,
-       g: () => zZ,
-       h: () => qZ
+       e: () => Th,
+       f: () => Wh,
+       g: () => Vh.m,
+       h: () => Vh.n,
+       j: () => Vh.r,
+       l: () => Vh.t
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L531-L564` → after: `L461-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L461-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L461-L488) · [Before (L531-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L531-L564)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(2780),
-       GZ = QZ(2737),
-       pZ = QZ(10487),
-       yZ = QZ(10492),
-       rZ = QZ(5137),
-       NZ = QZ(1957),
-       gZ = QZ(1428),
-       IZ = QZ(2771);
- 
-     function CZ(ZZ, fZ) {
-       var QZ;
-       const aZ = null !== (QZ = ZZ.settledGames) && void 0 !== QZ ? QZ : null;
-       if (null === aZ) return null;
-       if (!fZ) return ZZ.gamesOnly ??= {
-         games: aZ,
- ... (18 more removed lines; see GitHub link above)
+     var xh = Bh(3212),
+       Vh = Bh(1559);
+     const kh = hh => {
+         const bh = [];
+         let Bh = hh;
+         for (; Bh && Bh !== document.body;) {
+           const hh = getComputedStyle(Bh).zIndex;
+           "auto" !== hh && bh.push(Number(hh) || 0), Bh = Bh.parentElement
+         }
+         return bh.reverse()
+       },
+       Oh = (hh, bh) => {
+         const Bh = ((hh, bh) => {
+           const Bh = Math.max(hh.length, bh.length);
+           for (let kh = 0; kh < Bh; kh++) {
+             var xh, Vh;
+ ... (12 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L566-L582` → after: `L490-L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L490-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L490-L521) · [Before (L566-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L566-L582)

```diff
-         const QZ = null !== (fZ = this.fresh()) && void 0 !== fZ ? fZ : this.start();
-         return ZZ && (QZ.plans ??= this.fetchPlans().then((ZZ => (QZ.settledPlans = ZZ, ZZ)))), await Promise.all([QZ.games, ZZ ? QZ.plans : null]), CZ(QZ, ZZ)
-       }
-       fresh() {
-         return null !== this.current && this.now() < this.current.staleAt ? this.current : null
-       }
-       start() {
-         const ZZ = {
-           staleAt: this.now() + IZ.d,
-           games: this.fetchGames().then((fZ => {
-             let {
-               games: QZ
-             } = fZ;
-             return ZZ.settledGames = QZ, QZ
-           }), (fZ => (console.error("MemberCores: loading the games to spend MemberCores in failed:", fZ), ZZ.settledGames = null, ZZ.staleAt = this.now() + 6e4, null)))
-         };
- ... (1 more removed lines; see GitHub link above)
+         return null !== (Bh = Oh(hh.root, bh.root)) && void 0 !== Bh ? Bh : hh.order > bh.order
+       },
+       Zh = (hh, bh) => bh.some((bh => !bh.contains(hh) && !hh.contains(bh) && !0 === Oh(bh, hh)));
+     let Rh = null,
+       nh = null,
+       oh = -1;
+     const Wh = () => {
+         var hh;
+         const bh = null === (hh = document.timeline) || void 0 === hh ? void 0 : hh.currentTime,
+           Bh = "number" === typeof bh ? bh : null;
+         if (null !== Bh && Bh === nh && oh === (0, Vh.b)()) return Rh;
+         let kh = null;
+         const Oh = [],
+           Wh = [...document.querySelectorAll("[data-pad-covers]")].filter(xh.p);
+         for (const Rh of (0, Vh.f)()) {
+           const hh = Rh.getRoot(),
+ ... (16 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L584-L587` → after: `L523-L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L523-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L523-L566) · [Before (L584-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L584-L587)

```diff
-     }((async () => await NZ.c.makeSocialApiRequest("/social/membercore-games", await gZ.userContextManager.getCurrentUserContext(), {}, {
-       retries: 1,
-       minTimeout: 3e3
-     })), (async () => (0, yZ.h)(await (0, rZ.g)(sZ.O))));
+   },
+   39541: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => Qh,
+       D: () => gh,
+       H: () => Fh,
+       L: () => sh,
+       N: () => Nh,
+       R: () => qh,
+       e: () => Zh,
+       h: () => dh,
+       l: () => vh,
+       m: () => ah,
+       p: () => Lh,
+       r: () => Ch,
+       v: () => Sh,
+ ... (28 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L590-L596` → after: `L569-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L569-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L569-L571) · [Before (L590-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L590-L596)

```diff
-       if (!(0, GZ.memberCorePlansSold)()) return;
-       KZ.load(!0);
-       const {
-         data: ZZ,
-         failed: fZ
-       } = pZ.c.getState();
-       null !== ZZ || fZ || pZ.c.refreshUnlessFetching()
+       Kh.forEach((hh => {
+         hh()
+       }))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L599-L607` → after: `L574-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L574-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L574-L583) · [Before (L599-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L599-L607)

```diff
-     function uZ(ZZ, fZ) {
-       const [QZ, sZ] = (0, aZ.useState)((() => ZZ ? KZ.peek(fZ) : null));
-       return (0, aZ.useEffect)((() => {
-         if (!ZZ) return;
-         let QZ = !1;
-         return KZ.load(fZ).then((ZZ => {
-           QZ || sZ(ZZ)
-         })), () => {
-           QZ = !0
+     function wh() {
+       if (!Wh) {
+         const hh = xh.e.getItem(Rh);
+         Wh = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof hh && null !== hh ? hh : {}
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L609` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L585-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L585-L586) · [Before (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L609)

```diff
-       }), [ZZ, fZ]), ZZ ? QZ : null
+       }
+       return Wh
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L612-L628` → after: `L589-L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L589-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L589-L594) · [Before (L612-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L612-L628)

```diff
-     function qZ() {
-       let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const fZ = (0, GZ.useMemberCorePlansSold)(),
-         QZ = uZ(ZZ && fZ, !0);
-       return (0, aZ.useMemo)((() => null === QZ ? null : function(ZZ, fZ) {
-         const [QZ] = fZ;
-         return void 0 === QZ ? null : {
-           games: ZZ,
-           levels: fZ.map((ZZ => {
-             let {
-               cores: fZ
-             } = ZZ;
-             return fZ
-           })),
-           smallestPlan: QZ.pkg
-         }
- ... (1 more removed lines; see GitHub link above)
+     function lh(hh) {
+       const bh = wh();
+       bh[hh] || (Wh = {
+         ...bh,
+         [hh]: !0
+       }, xh.e.setItem(Rh, Wh))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L631-L633` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L597-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L597-L598) · [Before (L631-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L631-L633)

```diff
-     function zZ() {
-       var ZZ, fZ;
-       return null !== (ZZ = null === (fZ = uZ(!0, !1)) || void 0 === fZ ? void 0 : fZ.games) && void 0 !== ZZ ? ZZ : null
+     function Ch(hh) {
+       return "docsOverview" === hh ? kh : "aiHelperOverview" === hh ? Oh : Th ? Vh[Th] : []
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L635-L676` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L600-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L600-L602) · [Before (L635-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L635-L676)

```diff
-   },
-   10487: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => gZ,
-       d: () => CZ,
-       e: () => IZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(4997),
-       GZ = QZ(1957),
-       pZ = QZ(2143),
-       yZ = QZ(1422),
-       rZ = QZ(1428);
-     class NZ extends sZ.e {
-       constructor() {
-         super("MemberCore delegations", ((ZZ, fZ) => GZ.c.makeSocialApiRequest("/social/membercores/mine", ZZ, {}, {
- ... (26 more removed lines; see GitHub link above)
+ 
+     function ih(hh) {
+       return ("worldCodeButton" !== hh || !wh().worldCodeIntroShown) && !Xh.has(hh)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L680-L689` → after: `L605-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L605-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L605-L607) · [Before (L680-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L680-L689)

```diff
-     function IZ() {
-       const {
-         userContext: ZZ
-       } = (0, yZ.d)();
-       (0, aZ.useEffect)((() => gZ.refetchWhileShown()), []);
-       const fZ = (0, sZ.i)(gZ, !0);
-       return fZ.accountId === ZZ.whamm ? fZ : {
-         ...fZ,
-         data: null
-       }
+     function Yh(hh) {
+       var bh;
+       return (null === (bh = fh) || void 0 === bh ? void 0 : bh.name) === hh ? fh.stepsDone : Hh
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L693` → after: `L611-L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L611-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L611-L616) · [Before (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L693)

```diff
-       return null !== ZZ && 0 === ZZ.ownedCores && fZ.loaded && null === fZ.subscription
+       if (! function(hh) {
+           return fh ? fh.name === hh : "welcome" === hh
+         }(hh) || !ih(bh) || Yh(hh).has(bh)) return !1;
+       if (fh) return !0;
+       const Bh = nh[bh];
+       return Bh ? !wh()[Bh] || th.has(bh) : !wh()[oh[hh]]
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L708` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L619) · [Before (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L708)

```diff
-     function GZ(ZZ, fZ) {
+     function Lh(hh) {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L710` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L621) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L710)

```diff
-       return null !== (QZ = ZZ.find((ZZ => ZZ.cores >= fZ))) && void 0 !== QZ ? QZ : null
+       return null !== (bh = Ch(hh).find((bh => Qh(hh, bh)))) && void 0 !== bh ? bh : null
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L714-L720` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L625-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L625-L626) · [Before (L714-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L714-L720)

```diff
-       return ZZ.flatMap((ZZ => {
-         const fZ = (0, aZ.K)(ZZ.productId);
-         return null === fZ ? (console.warn(`Billing: the MemberCores placement sells ${ZZ.productId}, which is no MemberCore plan`), []) : [{
-           cores: fZ,
-           pkg: ZZ
-         }]
-       })).sort(((ZZ, fZ) => ZZ.cores - fZ.cores))
+       var bh;
+       lh(oh[hh]), (null === (bh = fh) || void 0 === bh ? void 0 : bh.name) === hh && (fh = null)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L728-L731` → after: `L630-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L630-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L630-L634) · [Before (L728-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L728-L731)

```diff
-       return ZZ.flatMap((ZZ => {
-         const fZ = (0, aZ.K)(ZZ);
-         return null === fZ ? (console.warn(`Billing: a MemberCore subscription can change to ${ZZ}, which is no MemberCore plan`), []) : [fZ]
-       }))
+       const bh = (fh ? [fh.name] : ["welcome", "docsOverview"]).find((bh => Lh(bh) === hh));
+       if (!bh) return;
+       Yh(bh).add(hh);
+       const Bh = nh[hh];
+       Bh && (lh(Bh), fh || th.add(hh)), null === Lh(bh) && ph(bh), mh()
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L735` → after: `L638-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L638-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L638-L642) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L735)

```diff
-       return ZZ.filter((ZZ => fZ.includes(ZZ.cores)))
+       const Bh = Ch(hh),
+         xh = Yh(hh);
+       for (let Vh = Bh.indexOf(bh) - 1; Vh >= 0; Vh--)
+         if (xh.has(Bh[Vh]) && ih(Bh[Vh])) return Bh[Vh];
+       return null
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L738-L746` → after: `L645-L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L645-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L645-L646) · [Before (L738-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L738-L746)

```diff
-     function gZ(ZZ, fZ, QZ) {
-       if (null === ZZ) return new Map;
-       let aZ = [];
-       return ZZ.date.renews ? null !== fZ && (aZ = (0, sZ.b)(QZ, fZ)) : aZ = QZ, new Map(aZ.map((fZ => {
-         let {
-           delegationId: QZ
-         } = fZ;
-         return [QZ, ZZ.date.at]
-       })))
+     function Jh(hh, bh) {
+       return null !== Ih(hh, bh)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L763-L764` → after: `L649-L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L649-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L649-L651) · [Before (L763-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L763-L764)

```diff
-     function gZ(ZZ) {
-       return null !== ZZ && ZZ.info.store === (0, pZ.getBillingStore)()
+     function Sh(hh, bh) {
+       const Bh = Ih(hh, bh);
+       Bh && (Yh(hh).delete(Bh), mh())
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L768` → after: `L655-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L655-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L655-L658) · [Before (L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L768)

```diff
-       return (0, aZ.useMemo)((() => null === ZZ ? [] : (0, rZ.d)(ZZ)), [ZZ])
+       ph(hh), "welcome" === hh && Ch("welcome").forEach((hh => {
+         const bh = nh[hh];
+         bh && lh(bh)
+       })), mh()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L772-L781` → after: `L662-L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L662-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L662-L665) · [Before (L772-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L772-L781)

```diff
-       let {
-         subscription: fZ,
-         reload: QZ
-       } = ZZ;
-       const aZ = IZ(gZ(fZ) && (0, pZ.storeChangesPlansHere)() ? fZ.actions.changeTo : null);
-       return null === fZ || 0 === aZ.length ? null : {
-         subscription: fZ,
-         levels: aZ,
-         reload: QZ
-       }
+       fh = {
+         name: hh,
+         stepsDone: new Set
+       }, mh()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L784-L796` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L668-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L668-L669) · [Before (L784-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L784-L796)

```diff
-     function KZ(ZZ) {
-       let {
-         subscription: fZ
-       } = ZZ;
-       const QZ = gZ(fZ),
-         aZ = IZ(QZ ? fZ.actions.changeAtRenewalTo : null),
-         GZ = QZ ? fZ.info.pendingProductId : null,
-         pZ = null === GZ ? null : (0, sZ.K)(GZ);
-       return null === fZ || 0 === aZ.length && null === pZ ? null : {
-         subscription: fZ,
-         levels: aZ,
-         movingTo: pZ
-       }
+     function gh() {
+       (fh || 0 !== Hh.size || 0 !== th.size) && (fh = null, Hh.clear(), th.clear(), mh())
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L806-L845` → after: `L672-L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L672-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L672-L674) · [Before (L806-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L806-L845)

```diff
-     function uZ(ZZ) {
-       let {
-         inPopup: fZ = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const QZ = (0, pZ.useMemberCorePlansSold)(),
-         {
-           offer: gZ,
-           purchaseUnderWay: IZ,
-           notice: CZ,
-           subscribeHeld: KZ,
-           mountedRef: uZ,
-           checkOut: qZ,
-           retry: zZ
-         } = (0, NZ.g)(vZ, ZZ),
-         [hZ, oZ] = (0, aZ.useState)(!1);
-       let nZ = null;
- ... (24 more removed lines; see GitHub link above)
+     function Fh(hh, bh) {
+       const Bh = bh ? hh : Th === hh ? null : Th;
+       Bh !== Th && (Th = Bh, mh())
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L868-L875` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L678) · [Before (L868-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L868-L875)

```diff
-       let {
-         customerInfo: QZ
-       } = ZZ;
-       const aZ = (0, pZ.e)(QZ.entitlements, fZ);
-       if (void 0 !== aZ) return Object.entries(QZ.subscriptions).find((ZZ => {
-         let [, fZ] = ZZ;
-         return fZ.productId === aZ.productId && fZ.store === aZ.store && !(0, sZ.k)(fZ.status)
-       }))
+       Xh.has(hh) === bh && (bh ? Xh.delete(hh) : Xh.add(hh), mh())
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L879-L981` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L682-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L682-L683) · [Before (L879-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L879-L981)

```diff
-       var fZ;
-       return null !== (fZ = ZZ.pendingProductId) && void 0 !== fZ ? fZ : ZZ.productId
-     }
- 
-     function hZ(ZZ, fZ) {
-       var QZ;
-       const {
-         userContext: sZ
-       } = (0, yZ.d)(), hZ = (0, NZ.usePurchasesAllowed)(), oZ = fZ && hZ, nZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.placementId) && void 0 !== QZ ? QZ : null, JZ = (0, aZ.useRef)(ZZ);
-       JZ.current = ZZ;
-       const [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)(!1), [SZ, LZ] = (0, aZ.useState)(!1), [eZ, MZ] = (0, aZ.useState)(null), [XZ, dZ] = (0, aZ.useState)(0);
-       (0, aZ.useEffect)((() => {
-         if (!oZ) return;
-         let ZZ = !1;
-         const fZ = () => {
-           (async function(ZZ) {
- ... (87 more removed lines; see GitHub link above)
+       return Kh.add(hh), () => {
+         Kh.delete(hh)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L985-L1006` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/183.js#L687) · [Before (L985-L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/183.js#L985-L1006)

```diff
-   10501: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       let QZ = function(ZZ) {
-         let fZ = 0;
-         for (const {
-             cores: QZ
-           }
-           of ZZ) fZ += QZ;
-         return fZ
-       }(ZZ);
-       const aZ = [],
-         sZ = [...ZZ].sort(((ZZ, fZ) => fZ.startedAt - ZZ.startedAt));
-       for (const GZ of sZ) {
-         if (QZ <= fZ) break;
-         aZ.push(GZ), QZ -= GZ.cores
-       }
- ... (6 more removed lines; see GitHub link above)
+   10514: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/184.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/184.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533)

#### 1. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L21` → after: `L4-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L4-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L4-L528) · [Before (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L4-L21)

```diff
-   39471: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       prefetchStoreOffers: () => yZ
-     });
-     var aZ = QZ(20),
-       sZ = QZ(5137),
-       GZ = QZ(2346),
-       pZ = QZ(10536);
- 
-     function yZ(ZZ) {
-       let fZ = !1;
-       (0, GZ.f)((() => {
-         (0, sZ.i)();
-         (fZ || void 0 === ZZ ? "landingPage" === aZ.e.get("gameState") : ZZ) && (0, pZ.c)()
-       })), fZ = !0
-     }
- ... (2 more removed lines; see GitHub link above)
+   10583: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Xh
+     });
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(52),
+       Oh = Bh(2773),
+       vh = Bh(128),
+       Zh = Bh(2009),
+       Rh = Bh(10534),
+       nh = Bh(1467),
+       oh = Bh(1804),
+       Wh = Bh(1974),
+       Th = Bh(8484),
+       Hh = Bh(1924),
+ ... (509 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L24-L35` → after: `L531-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L531-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L531-L542) · [Before (L24-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L24-L35)

```diff
-       g: () => zZ,
-       h: () => qZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(2780),
-       GZ = QZ(2737),
-       pZ = QZ(10487),
-       yZ = QZ(10492),
-       rZ = QZ(5137),
-       NZ = QZ(1957),
-       gZ = QZ(1428),
-       IZ = QZ(2771);
+       d: () => Xh,
+       e: () => fh
+     });
+     var xh = Bh(52),
+       Vh = Bh(2773),
+       kh = Bh(2748),
+       Oh = Bh(10534),
+       vh = Bh(10539),
+       Zh = Bh(5382),
+       Rh = Bh(1965),
+       nh = Bh(1391),
+       oh = Bh(2770);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L39` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L546) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L39)

```diff
-       const aZ = null !== (QZ = ZZ.settledGames) && void 0 !== QZ ? QZ : null;
+       const xh = null !== (Bh = hh.settledGames) && void 0 !== Bh ? Bh : null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L62` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L569) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L62)

```diff
-         const QZ = null !== (fZ = this.fresh()) && void 0 !== fZ ? fZ : this.start();
+         const Bh = null !== (bh = this.fresh()) && void 0 !== bh ? bh : this.start();
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L70` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L577) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L70)

```diff
-           staleAt: this.now() + IZ.d,
+           staleAt: this.now() + oh.c,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L83` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L590) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L83)

```diff
-     })), (async () => (0, yZ.h)(await (0, rZ.g)(sZ.O))));
+     })), (async () => (0, vh.h)(await (0, Zh.g)(Vh.J))));
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L105` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L612) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L105)

```diff
-       }), [ZZ, fZ]), ZZ ? QZ : null
+       }), [hh, bh]), hh ? Bh : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L129-L132` → after: `L636-L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L636-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L636-L639) · [Before (L129-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L129-L132)

```diff
-       return null !== (ZZ = null === (fZ = uZ(!0, !1)) || void 0 === fZ ? void 0 : fZ.games) && void 0 !== ZZ ? ZZ : null
-     }
-   },
-   10487: (ZZ, fZ, QZ) => {
+       return null !== (hh = null === (bh = th(!0, !1)) || void 0 === bh ? void 0 : bh.games) && void 0 !== hh ? hh : null
+     }
+   },
+   10534: (hh, bh, Bh) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L135-L144` → after: `L642-L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L642-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L642-L651) · [Before (L135-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L135-L144)

```diff
-       d: () => CZ,
-       e: () => IZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(4997),
-       GZ = QZ(1957),
-       pZ = QZ(2143),
-       yZ = QZ(1422),
-       rZ = QZ(1428);
-     class NZ extends sZ.e {
+       g: () => Wh,
+       i: () => oh
+     });
+     var xh = Bh(52),
+       Vh = Bh(3286),
+       kh = Bh(1965),
+       Oh = Bh(2139),
+       vh = Bh(1388),
+       Zh = Bh(1391);
+     class Rh extends Vh.b {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L152` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L659) · [Before (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L152)

```diff
-         return this.watchAccount(), this.refreshOnPush(pZ.e, "memberships")
+         return this.watchAccount(), this.refreshOnPush(Oh.d, "memberships")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L179` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L686) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L179)

```diff
-       } = (0, yZ.d)();
+       } = (0, vh.e)();
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L181-L182` → after: `L688-L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L688-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L688-L689) · [Before (L181-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L181-L182)

```diff
-       const fZ = (0, sZ.i)(gZ, !0);
-       return fZ.accountId === ZZ.whamm ? fZ : {
+       const bh = (0, Vh.f)(nh, !0);
+       return bh.accountId === hh.whamm ? bh : {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L192-L195` → after: `L699-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L699-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L699-L702) · [Before (L192-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L192-L195)

```diff
-   10492: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => rZ,
-       f: () => NZ,
+   10539: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Zh,
+       g: () => Rh,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L201-L202` → after: `L708-L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L708-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L708-L709) · [Before (L201-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L201-L202)

```diff
-     var aZ = QZ(2780),
-       sZ = QZ(10501);
+     var xh = Bh(2773),
+       Vh = Bh(10547);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L206` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L713) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L206)

```diff
-       return null !== (QZ = ZZ.find((ZZ => ZZ.cores >= fZ))) && void 0 !== QZ ? QZ : null
+       return null !== (Bh = hh.find((hh => hh.cores >= bh))) && void 0 !== Bh ? Bh : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L211-L212` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L718-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L718-L719) · [Before (L211-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L211-L212)

```diff
-         const fZ = (0, aZ.K)(ZZ.productId);
-         return null === fZ ? (console.warn(`Billing: the MemberCores placement sells ${ZZ.productId}, which is no MemberCore plan`), []) : [{
+         const bh = (0, xh.I)(hh.productId);
+         return null === bh ? (console.warn(`Billing: the MemberCores placement sells ${hh.productId}, which is no MemberCore plan`), []) : [{
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L219-L220` → after: `L726-L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L726-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L726-L727) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L219-L220)

```diff
-       entitlementId: aZ.E,
-       placementId: aZ.O
+       entitlementId: xh.F,
+       placementId: xh.J
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L225-L226` → after: `L732-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L732-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L732-L733) · [Before (L225-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L225-L226)

```diff
-         const fZ = (0, aZ.K)(ZZ);
-         return null === fZ ? (console.warn(`Billing: a MemberCore subscription can change to ${ZZ}, which is no MemberCore plan`), []) : [fZ]
+         const bh = (0, xh.I)(hh);
+         return null === bh ? (console.warn(`Billing: a MemberCore subscription can change to ${hh}, which is no MemberCore plan`), []) : [bh]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L237` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L744) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L237)

```diff
-       return ZZ.date.renews ? null !== fZ && (aZ = (0, sZ.b)(QZ, fZ)) : aZ = QZ, new Map(aZ.map((fZ => {
+       return hh.date.renews ? null !== bh && (xh = (0, Vh.e)(Bh, bh)) : xh = Bh, new Map(xh.map((bh => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L245` → after: `L752-L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L752-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L752-L988) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L245)

```diff
-   10501: (ZZ, fZ, QZ) => {
+   10550: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => th,
+       e: () => Th,
+       i: () => Wh
+     });
+     var xh = Bh(52),
+       Vh = Bh(2773),
+       kh = Bh(5689),
+       Oh = Bh(2748),
+       vh = Bh(10534),
+       Zh = Bh(10539),
+       Rh = Bh(5911);
+ 
+     function nh(hh) {
+       return null !== hh && hh.info.store === (0, Oh.getBillingStore)()
+ ... (221 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L264` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/184.js#L1007) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/184.js#L264)

```diff
-       b: () => aZ
+       e: () => xh
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/185.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/185.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/185.js#L4)

```diff
-   10577: (ZZ, fZ, QZ) => {
+   39430: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L6-L36` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/185.js#L6-L11) · [Before (L6-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/185.js#L6-L36)

```diff
-       default: () => XZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(7695),
-       pZ = QZ(74),
-       yZ = QZ(1979),
-       rZ = QZ(2637),
-       NZ = QZ(1364),
-       gZ = QZ(7703),
-       IZ = QZ(1509),
-       CZ = QZ(1829),
-       KZ = QZ(1923),
-       vZ = QZ(1970),
-       uZ = QZ(1909),
-       qZ = QZ(7483),
- ... (15 more removed lines; see GitHub link above)
+       prefetchStoreOffers: () => vh
+     });
+     var xh = Bh(19),
+       Vh = Bh(5382),
+       kh = Bh(2389),
+       Oh = Bh(10576);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L39-L42` → after: `L14-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L14-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/185.js#L14-L87) · [Before (L39-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/185.js#L39-L42)

```diff
-       let {
-         hidden: fZ,
-         setHidden: QZ
-       } = ZZ;
+       let bh = !1;
+       (0, kh.f)((() => {
+         (0, Vh.k)();
+         (bh || void 0 === hh ? "landingPage" === xh.d.get("gameState") : hh) && (0, Oh.c)()
+       })), bh = !0
+     }
+   },
+   10576: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Hh,
+       d: () => Xh,
+       e: () => fh
+     });
+     var xh = Bh(52),
+       Vh = Bh(2773),
+       kh = Bh(2748),
+ ... (58 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L44-L48` → after: `L89-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L89-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/185.js#L89-L97) · [Before (L44-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/185.js#L44-L48)

```diff
-         t: aZ
-       } = (0, IZ.J)(), [GZ, yZ] = (0, pZ.useState)(!1), rZ = (0, pZ.useRef)(null), NZ = (0, pZ.useRef)(null), gZ = (0, pZ.useCallback)((() => {
-         yZ(!1)
-       }), []);
-       (0, JZ.e)(rZ, gZ), (0, oZ.p)("popup", NZ, gZ, GZ), (0, pZ.useEffect)((() => {
+         data: hh,
+         failed: bh
+       } = Oh.c.getState();
+       null !== hh || bh || Oh.c.refreshUnlessFetching()
+     }
+ 
+     function th(hh, bh) {
+       const [Bh, Vh] = (0, xh.useState)((() => hh ? Th.peek(bh) : null));
+       return (0, xh.useEffect)((() => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L50-L51` → after: `L99-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L99-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/185.js#L99-L163) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/185.js#L50-L51)

```diff
-         const ZZ = ZZ => {
-           "Escape" === ZZ.key && (ZZ.stopPropagation(), gZ())
+         let Bh = !1;
+         return Th.load(bh).then((hh => {
+           Bh || Vh(hh)
+         })), () => {
+           Bh = !0
+         }
+       }), [hh, bh]), hh ? Bh : null
+     }
+ 
+     function fh() {
+       let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const bh = (0, kh.useMemberCorePlansSold)(),
+         Bh = th(hh && bh, !0);
+       return (0, xh.useMemo)((() => null === Bh ? null : function(hh, bh) {
+         const [Bh] = bh;
+         return void 0 === Bh ? null : {
+ ... (49 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L53-L113` → after: `L165-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L165-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/185.js#L165-L174) · [Before (L53-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/185.js#L53-L113)

```diff
-         return window.addEventListener("keydown", ZZ, !0), () => {
-           window.removeEventListener("keydown", ZZ, !0)
-         }
-       }), [GZ, gZ]);
-       return (0, bZ.jsxs)("div", {
-         ref: rZ,
-         className: "FriendsFeedFilter",
-         onClick: ZZ => {
-           ZZ.target === ZZ.currentTarget && yZ(!GZ)
-         },
-         children: [(0, bZ.jsxs)(uZ.d, {
-           className: "FriendsFeedFilterButton",
-           ariaExpanded: GZ,
-           onClick: () => {
-             yZ(!GZ)
-           },
- ... (45 more removed lines; see GitHub link above)
+         await this.send("/social/membercores/end-lock-now", bh), this.refresh()
+       }
+       async send(hh, bh) {
+         return await kh.c.makeSocialApiRequest(hh, await Zh.userContextManager.getCurrentUserContext(), bh, {
+           retries: 0,
+           minTimeout: 3e3
+         })
+       }
+     }
+     const nh = new Rh;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L117-L212` → after: `L178-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L178-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/185.js#L178-L192) · [Before (L117-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/185.js#L117-L212)

```diff
-         t: ZZ
-       } = (0, IZ.J)(), fZ = (0, vZ.useNavigatePreserveSearch)(), QZ = (0, yZ.y)(), {
-         userContext: aZ,
-         isUserContextUpdating: oZ
-       } = (0, hZ.d)(), {
-         feed: nZ,
-         answer: JZ,
-         refetch: cZ
-       } = (0, LZ.g)(aZ, oZ ? null : LZ.d), [AZ, WZ] = (0, pZ.useState)(eZ);
-       (0, pZ.useEffect)((() => {
-         rZ.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), NZ.f.close({
-           gameState: "landingPage"
-         })
-       }), [QZ.key]);
- ... (80 more removed lines; see GitHub link above)
+         userContext: hh
+       } = (0, vh.e)();
+       (0, xh.useEffect)((() => nh.refetchWhileShown()), []);
+       const bh = (0, Vh.f)(nh, !0);
+       return bh.accountId === hh.whamm ? bh : {
+         ...bh,
+         data: null
+       }
+     }
+ 
+     function Wh(hh, bh) {
+       return null !== hh && 0 === hh.ownedCores && bh.loaded && null === bh.subscription
+     }
+   },
+   10539: (hh, bh, Bh) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L216-L224` → after: `L196-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L196-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/185.js#L196-L217) · [Before (L216-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/185.js#L216-L224)

```diff
-       k: () => nZ,
-       l: () => rZ,
-       p: () => yZ,
-       t: () => oZ,
-       w: () => hZ,
-       y: () => CZ
-     });
-     var aZ = QZ(10586),
-       sZ = QZ(167);
+       h: () => Oh,
+       j: () => nh,
+       m: () => vh,
+       n: () => kh
+     });
+     var xh = Bh(2773),
+       Vh = Bh(10547);
+ 
+     function kh(hh, bh) {
+       var Bh;
+       return null !== (Bh = hh.find((hh => hh.cores >= bh))) && void 0 !== Bh ? Bh : null
+     }
+ 
+     function Oh(hh) {
+       return hh.flatMap((hh => {
+         const bh = (0, xh.I)(hh.productId);
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L226-L257` → after: `L219-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L219-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/185.js#L219-L250) · [Before (L226-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/185.js#L226-L257)

```diff
-         published: "hammer",
-         achievements: "trophy",
-         played: "gamepad",
-         streakMilestone: "fire",
-         streakLost: "heart-crack"
-       },
-       pZ = 3;
- 
-     function yZ(ZZ, fZ, QZ, aZ) {
-       const sZ = QZ ? ZZ : ZZ.slice(0, aZ);
-       return {
-         listed: sZ,
-         more: Math.max(0, fZ - sZ.length),
-         canOpen: sZ.length < ZZ.length
-       }
-     }
- ... (16 more removed lines; see GitHub link above)
+       entitlementId: xh.F,
+       placementId: xh.J
+     };
+ 
+     function Zh(hh) {
+       return hh.flatMap((hh => {
+         const bh = (0, xh.I)(hh);
+         return null === bh ? (console.warn(`Billing: a MemberCore subscription can change to ${hh}, which is no MemberCore plan`), []) : [bh]
+       }))
+     }
+ 
+     function Rh(hh, bh) {
+       return hh.filter((hh => bh.includes(hh.cores)))
+     }
+ 
+     function nh(hh, bh, Bh) {
+ ... (16 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L259-L478` → after: `L252-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L252-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/185.js#L252-L259) · [Before (L259-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/185.js#L259-L478)

```diff
-         }
-         case "achievements": {
-           const ZZ = fZ.ffKeys.map(aZ.achievementTitle).find((ZZ => null !== ZZ));
-           if (ZZ) {
-             const QZ = fZ.ffCount - 1;
-             return QZ > 0 ? {
-               key: "friendsFeed:achievementAndMore",
-               values: {
-                 achievement: ZZ,
-                 count: QZ
-               },
-               game: null
-             } : {
-               key: "friendsFeed:achievement",
-               values: {
-                 achievement: ZZ
- ... (204 more removed lines; see GitHub link above)
+           of hh) bh += Bh;
+         return bh
+       }(hh);
+       const xh = [],
+         Vh = [...hh].sort(((hh, bh) => bh.startedAt - hh.startedAt));
+       for (const kh of Vh) {
+         if (Bh <= bh) break;
+         xh.push(kh), Bh -= kh.cores
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L482-L695` → after: `L263-L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L263-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/185.js#L263-L265) · [Before (L482-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/185.js#L482-L695)

```diff
- 
-     function hZ(ZZ) {
-       const fZ = [],
-         QZ = new Map;
-       for (const aZ of function(ZZ) {
-           return ZZ.map((ZZ => {
-             if ("streakMilestone" !== ZZ.ffKind && "streakLost" !== ZZ.ffKind || ZZ.ffAt % sZ.e !== sZ.e - 1) return ZZ;
-             const fZ = new Date(ZZ.ffAt),
-               QZ = new Date(fZ.getUTCFullYear(), fZ.getUTCMonth(), fZ.getUTCDate(), 12).getTime();
-             return {
-               ...ZZ,
-               ffAt: Math.min(ZZ.ffAt, QZ)
-             }
-           })).sort(((ZZ, fZ) => fZ.ffAt - ZZ.ffAt))
-         }(ZZ)) {
-         const ZZ = uZ(aZ),
- ... (198 more removed lines; see GitHub link above)
+     Bh.d(bh, {
+       e: () => xh
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/186.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/186.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L4)

```diff
-   44387: (ZZ, fZ, QZ) => {
+   10612: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L10-L11` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L8) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L10-L11)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L13-L35` → after: `L10-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L10-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L10-L37) · [Before (L13-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L13-L35)

```diff
-       pZ = QZ(167),
-       yZ = QZ(757),
-       rZ = QZ(4783),
-       NZ = QZ(2003),
-       gZ = QZ(1509),
-       IZ = QZ(5594),
-       CZ = QZ(1581),
-       KZ = QZ(4500),
-       vZ = QZ(3012),
-       uZ = QZ(1970),
-       qZ = QZ(1829),
-       zZ = QZ(1415),
-       hZ = QZ(10581),
-       oZ = QZ(3146);
-     var nZ = QZ(8062),
-       JZ = QZ(1395);
- ... (7 more removed lines; see GitHub link above)
+       kh = Bh(7724),
+       Oh = Bh(52),
+       vh = Bh(1986),
+       Zh = Bh(2639),
+       Rh = Bh(1334),
+       nh = Bh(7726),
+       oh = Bh(1467),
+       Wh = Bh(1835),
+       Th = Bh(1937),
+       Hh = Bh(1974),
+       th = Bh(1924),
+       fh = Bh(7526),
+       Xh = Bh(7792),
+       Kh = Bh(1388),
+       mh = Bh(1559),
+       wh = Bh(1546),
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L39-L64` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L41-L42) · [Before (L39-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L39-L64)

```diff
-         entry: fZ,
-         achievements: QZ,
-         listed: aZ
-       } = ZZ;
-       const sZ = aZ ? void 0 : WZ(fZ, QZ)[0],
-         GZ = void 0 !== sZ && !0 === (null === QZ || void 0 === QZ ? void 0 : QZ.hasFriendsFeedAchievementIcon(sZ)) ? sZ : void 0;
-       if (void 0 !== GZ && QZ) return (0, JZ.jsx)("span", {
-         className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
-         children: (0, JZ.jsx)(QZ.FriendsFeedAchievementIcon, {
-           achievementKey: GZ
-         })
-       });
-       const pZ = "played" === fZ.ffKind && null !== fZ.ffMinutes ? "stopwatch" : hZ.g[fZ.ffKind];
-       return (0, JZ.jsx)("span", {
-         className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${fZ.ffKind}`,
-         children: (0, JZ.jsx)(qZ.d, {
- ... (10 more removed lines; see GitHub link above)
+         hidden: bh,
+         setHidden: Bh
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L68-L98` → after: `L46-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L46-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L46-L100) · [Before (L68-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L68-L98)

```diff
-       } = (0, gZ.J)(), [pZ, yZ] = (0, aZ.useState)(!1), rZ = (0, aZ.useRef)(null), NZ = WZ(fZ, QZ);
-       if ((0, aZ.useEffect)((() => {
-           var ZZ;
-           pZ && (null === (ZZ = rZ.current) || void 0 === ZZ || ZZ.focus())
-         }), [pZ]), "achievements" !== fZ.ffKind || !QZ || 0 === NZ.length) return null;
-       if (1 === NZ.length) return (0, JZ.jsx)("div", {
-         className: "PlayerProfileFriendsFeedRowAchievementSingle",
-         children: QZ.getFriendsFeedAchievementDescription(NZ[0])
-       });
-       const IZ = sZ ? NZ.slice(1) : NZ,
-         CZ = NZ.length - IZ.length,
-         KZ = sZ ? 1 / 0 : hZ.e,
-         {
-           listed: vZ,
-           more: uZ,
-           canOpen: zZ
- ... (15 more removed lines; see GitHub link above)
+       } = (0, oh.D)(), [kh, vh] = (0, Oh.useState)(!1), Zh = (0, Oh.useRef)(null), Rh = (0, Oh.useRef)(null), nh = (0, Oh.useCallback)((() => {
+         vh(!1)
+       }), []);
+       (0, lh.c)(Zh, nh), (0, mh.t)("popup", Rh, nh, kh), (0, Oh.useEffect)((() => {
+         if (!kh) return;
+         const hh = hh => {
+           "Escape" === hh.key && (hh.stopPropagation(), nh())
+         };
+         return window.addEventListener("keydown", hh, !0), () => {
+           window.removeEventListener("keydown", hh, !0)
+         }
+       }), [kh, nh]);
+       return (0, Yh.jsxs)("div", {
+         ref: Zh,
+         className: "FriendsFeedFilter",
+         onClick: hh => {
+ ... (39 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L100-L108` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L102-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L102-L104) · [Before (L100-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L100-L108)

```diff
-             }), (0, JZ.jsxs)("span", {
-               className: "PlayerProfileFriendsFeedRowAchievementText",
-               children: [(0, JZ.jsx)("span", {
-                 className: "PlayerProfileFriendsFeedRowAchievementTitle",
-                 children: QZ.getFriendsFeedAchievementTitle(ZZ)
-               }), (0, JZ.jsx)("span", {
-                 className: "PlayerProfileFriendsFeedRowAchievementDescription",
-                 children: QZ.getFriendsFeedAchievementDescription(ZZ)
-               })]
+             }), (0, Yh.jsx)("span", {
+               className: "FriendsFeedFilterName",
+               children: xh(Qh[hh])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L110-L124` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L106) · [Before (L110-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L110-L124)

```diff
-           }, ZZ)
-         })), uZ > 0 && (0, JZ.jsx)("li", {
-           className: "PlayerProfileFriendsFeedRowAchievementMore",
-           children: zZ ? (0, JZ.jsx)("button", {
-             type: "button",
-             className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
-             onClick: () => {
-               yZ(!0)
-             },
-             children: GZ("friendsFeed:andMore", {
-               count: uZ
-             })
-           }) : GZ("friendsFeed:andMore", {
-             count: uZ
-           })
+           }, hh)))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L128-L137` → after: `L110-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L110-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L110-L116) · [Before (L128-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L128-L137)

```diff
-     const eZ = (0, aZ.memo)((function(ZZ) {
-       let {
-         entry: fZ,
-         player: QZ,
-         isYou: sZ,
-         names: GZ,
-         nowMs: yZ,
-         achievements: rZ,
-         expanded: NZ
-       } = ZZ;
+     var dh = Bh(10628);
+     const Ih = new Set,
+       Jh = (0, Oh.lazy)((() => (0, dh.b)().then((hh => ({
+         default: hh.FriendsFeedList
+       })))));
+ 
+     function Sh() {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L139-L181` → after: `L118-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L118-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L118-L149) · [Before (L139-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L139-L181)

```diff
-         t: IZ,
-         selectedLanguage: CZ
-       } = (0, gZ.J)(), KZ = WZ(fZ, rZ).length, vZ = NZ && KZ >= 2, [uZ, qZ] = (0, aZ.useState)(!1), zZ = !vZ && KZ >= 2, oZ = (0, hZ.l)(IZ, fZ, sZ, vZ ? function(ZZ) {
-         return {
-           ...ZZ,
-           achievementTitle: () => null
-         }
-       }(GZ) : GZ), nZ = "homePage:profileTimeAgo", cZ = "streakMilestone" === fZ.ffKind || "streakLost" === fZ.ffKind ? null : IZ(nZ, {
-         time: (0, pZ.W)((0, gZ.r)(CZ.code, nZ), fZ.ffAt, yZ)
-       });
-       return (0, JZ.jsxs)("li", {
-         className: "PlayerProfileFriendsFeedRow",
-         children: [(0, JZ.jsx)(MZ, {
-           player: QZ,
-           isYou: sZ
-         }), (0, JZ.jsx)(SZ, {
- ... (27 more removed lines; see GitHub link above)
+         t: hh
+       } = (0, oh.D)(), bh = (0, Hh.useNavigatePreserveSearch)(), Bh = (0, vh.q)(), {
+         userContext: xh,
+         isUserContextUpdating: mh
+       } = (0, Kh.e)(), {
+         feed: wh,
+         answer: lh,
+         refetch: Ch
+       } = (0, dh.g)(xh, mh ? null : dh.e), [ih, Qh] = (0, Oh.useState)(Ih);
+       (0, Oh.useEffect)((() => {
+         Zh.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), Rh.f.close({
+           gameState: "landingPage"
+         })
+       }), [Bh.key]);
+ ... (16 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L183-L196` → after: `L151-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L151-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L151-L187) · [Before (L183-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L183-L196)

```diff
-             return "player" === ZZ.ffSlot ? (0, JZ.jsx)(XZ, {
-               player: QZ,
-               isYou: sZ
-             }, fZ) : (0, JZ.jsx)(dZ, {
-               game: oZ.game
-             }, fZ)
-           }))
-         }), null !== cZ && (0, JZ.jsx)("span", {
-           className: "PlayerProfileFriendsFeedRowTime",
-           children: cZ
-         }), (NZ || zZ && uZ) && (0, JZ.jsx)(LZ, {
-           entry: fZ,
-           achievements: rZ,
-           beyondNamed: !NZ
+           })
+         }), (0, Yh.jsx)("div", {
+           className: "FriendsFeedPageHeader",
+           children: (0, Yh.jsx)(th.b, {
+             onClick: Jh,
+             children: hh("general:back")
+           })
+         }), (0, Yh.jsxs)("div", {
+           className: "FriendsFeedPageBody",
+           children: [(0, Yh.jsxs)("div", {
+             className: "FriendsFeedPageTitleRow",
+             children: [(0, Yh.jsx)("h1", {
+               className: "FriendsFeedPageTitle FullyFancyText",
+               children: hh("friendsFeed:title")
+             }), wh && wh.entries.length > 0 && (0, Yh.jsx)(ph, {
+               hidden: ih,
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L227-L228` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L194-L195) · [Before (L227-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L227-L228)

```diff
-         player: fZ,
-         isYou: QZ
+         feed: bh,
+         hiddenKinds: Bh
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L232-L242` → after: `L199-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L199-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L199-L209) · [Before (L232-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L232-L242)

```diff
-       } = (0, gZ.J)();
-       return QZ || !fZ ? (0, JZ.jsx)("span", {
-         className: "PlayerProfileFriendsFeedName",
-         children: QZ ? aZ("friendsFeed:you") : "?"
-       }) : (0, JZ.jsx)(uZ.LinkPreserveSearch, {
-         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
-         to: (0, yZ.i)({
-           urlId: fZ.ffUrlId,
-           name: fZ.ffName
-         }),
-         children: fZ.ffName
+       } = (0, oh.D)(), Vh = (0, Oh.useMemo)((() => (0, Ch.r)(bh.entries)), [bh]), kh = (0, Oh.useMemo)((() => Vh.filter((hh => !Bh.has(hh.ffKind)))), [Vh, Bh]);
+       return 0 === kh.length ? (0, Yh.jsx)("div", {
+         className: "FriendsFeedPageFilteredEmpty",
+         children: xh("friendsFeed:filteredEmpty")
+       }) : (0, Yh.jsx)(Oh.Suspense, {
+         fallback: (0, Yh.jsx)(Th.c, {}),
+         children: (0, Yh.jsx)(Jh, {
+           feed: bh,
+           entries: kh,
+           expanded: !0
+         })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L366` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L213) · [Before (L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L366)

```diff
-   10581: (ZZ, fZ, QZ) => {
+   10617: (hh, bh, Bh) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L369-L370` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L217) · [Before (L369-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L369-L370)

```diff
-       g: () => GZ,
-       k: () => nZ,
+       h: () => wh,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L372-L375` → after: `L219-L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L219-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L219-L222) · [Before (L372-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L372-L375)

```diff
-       p: () => yZ,
-       t: () => oZ,
-       w: () => hZ,
-       y: () => CZ
+       m: () => vh,
+       n: () => mh,
+       r: () => Kh,
+       t: () => Wh
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L377-L378` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L224-L225) · [Before (L377-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L377-L378)

```diff
-     var aZ = QZ(10586),
-       sZ = QZ(167);
+     var xh = Bh(10622),
+       Vh = Bh(133);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L389` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L236) · [Before (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L389)

```diff
-       const sZ = QZ ? ZZ : ZZ.slice(0, aZ);
+       const Vh = Bh ? hh : hh.slice(0, xh);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L457` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L304) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L457)

```diff
-               return (null !== (QZ = fZ.minutes) && void 0 !== QZ ? QZ : -1) - (null !== (aZ = ZZ.minutes) && void 0 !== aZ ? aZ : -1)
+               return (null !== (Bh = bh.minutes) && void 0 !== Bh ? Bh : -1) - (null !== (xh = hh.minutes) && void 0 !== xh ? xh : -1)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L459` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L306) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L459)

```diff
-           }((null !== (sZ = fZ.ffPlays) && void 0 !== sZ ? sZ : [fZ]).map((fZ => ({
+           }((null !== (Vh = bh.ffPlays) && void 0 !== Vh ? Vh : [bh]).map((bh => ({
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L515` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L362) · [Before (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L515)

```diff
-       return "ffGame" in aZ ? null !== (sZ = QZ.bloxdGame(aZ.ffGame)) && void 0 !== sZ ? sZ : {
+       return "ffGame" in xh ? null !== (Vh = Bh.bloxdGame(xh.ffGame)) && void 0 !== Vh ? Vh : {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L543-L546` → after: `L390-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L390-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L390-L393) · [Before (L543-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L543-L546)

```diff
-         player: `${gZ}player${gZ}`,
-         game: `${gZ}game${gZ}`,
-         games: `${gZ}games${gZ}`,
-         more: `${gZ}more${gZ}`
+         player: `${nh}player${nh}`,
+         game: `${nh}game${nh}`,
+         games: `${nh}games${nh}`,
+         more: `${nh}more${nh}`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L557` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L404) · [Before (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L557)

```diff
-               game: `${gZ}game${gZ}`,
+               game: `${nh}game${nh}`,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L559` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L406) · [Before (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L559)

```diff
-             })).map((ZZ => "ffText" in ZZ ? ZZ : {
+             })).map((hh => "ffText" in hh ? hh : {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L564` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L411) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L564)

```diff
-         }(ZZ, null !== (aZ = fZ.games) && void 0 !== aZ ? aZ : []) : [{
+         }(hh, null !== (xh = bh.games) && void 0 !== xh ? xh : []) : [{
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L578` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L425) · [Before (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L578)

```diff
-       return "ffGame" in fZ || null !== fZ.ffSchematicId ? "ffGame" in fZ ? `g${fZ.ffGame}` : `c${fZ.ffSchematicId}` : null
+       return "ffGame" in bh || null !== bh.ffSchematicId ? "ffGame" in bh ? `g${bh.ffGame}` : `c${bh.ffSchematicId}` : null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L584` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L431) · [Before (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L584)

```diff
-           return `${ZZ.ffPlayer}|played|${KZ(ZZ.ffAt)}`;
+           return `${hh.ffPlayer}|played|${Th(hh.ffAt)}`;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L586` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L433) · [Before (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L586)

```diff
-           return `${ZZ.ffPlayer}|achievements|${KZ(ZZ.ffAt)}`;
+           return `${hh.ffPlayer}|achievements|${Th(hh.ffAt)}`;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L594` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L441) · [Before (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L594)

```diff
-       return (null !== (QZ = fZ.ffMinutes) && void 0 !== QZ ? QZ : -1) - (null !== (aZ = ZZ.ffMinutes) && void 0 !== aZ ? aZ : -1) || fZ.ffAt - ZZ.ffAt
+       return (null !== (Bh = bh.ffMinutes) && void 0 !== Bh ? Bh : -1) - (null !== (xh = hh.ffMinutes) && void 0 !== xh ? xh : -1) || bh.ffAt - hh.ffAt
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L613` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L460) · [Before (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L613)

```diff
-         }(null !== QZ && void 0 !== QZ ? QZ : [aZ], fZ), GZ = Math.max(ZZ.ffAt, fZ.ffAt);
+         }(null !== Bh && void 0 !== Bh ? Bh : [xh], bh), kh = Math.max(hh.ffAt, bh.ffAt);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L626` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L473) · [Before (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L626)

```diff
-         const QZ = Array.from(new Set([...ZZ.ffKeys, ...fZ.ffKeys])).slice(0, aZ.d);
+         const Bh = Array.from(new Set([...hh.ffKeys, ...bh.ffKeys])).slice(0, xh.b);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L642` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/186.js#L489) · [Before (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/186.js#L642)

```diff
-             if ("streakMilestone" !== ZZ.ffKind && "streakLost" !== ZZ.ffKind || ZZ.ffAt % sZ.e !== sZ.e - 1) return ZZ;
+             if ("streakMilestone" !== hh.ffKind && "streakLost" !== hh.ffKind || hh.ffAt % Vh.g !== Vh.g - 1) return hh;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/187.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/187.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623)

#### 1. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/187.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/187.js#L4)

```diff
-   10601: (ZZ, fZ, QZ) => {
+   44313: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L8-L29` → after: `L10-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L10-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/187.js#L10-L65) · [Before (L8-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/187.js#L8-L29)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1979),
-       GZ = QZ(2637),
-       pZ = QZ(1364),
-       yZ = QZ(1509),
-       rZ = QZ(1829),
-       NZ = QZ(1923),
-       gZ = QZ(1970),
-       IZ = QZ(1909),
-       CZ = QZ(7772),
-       KZ = QZ(1422),
-       vZ = QZ(5343),
-       uZ = QZ(10605),
-       qZ = QZ(10733),
-       zZ = QZ(7767),
-       hZ = QZ(10735),
- ... (6 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(133),
+       vh = Bh(745),
+       Zh = Bh(5060),
+       Rh = Bh(2009),
+       nh = Bh(1467),
+       oh = Bh(5764),
+       Wh = Bh(1546),
+       Th = Bh(3636),
+       Hh = Bh(2989),
+       th = Bh(1974),
+       fh = Bh(1835),
+       Xh = Bh(1384),
+       Kh = Bh(10617),
+ ... (40 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L32-L56` → after: `L68-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L68-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/187.js#L68-L123) · [Before (L32-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/187.js#L32-L56)

```diff
-       } = (0, yZ.J)(), QZ = (0, gZ.useNavigatePreserveSearch)(), cZ = (0, sZ.y)(), {
-         urlId: bZ = ""
-       } = (0, sZ.H)(), {
-         userContext: AZ,
-         isUserContextUpdating: WZ
-       } = (0, KZ.d)(), [SZ, LZ] = (0, aZ.useState)({
-         status: "loading"
-       }), [eZ, MZ] = (0, aZ.useState)(0), [XZ] = (0, aZ.useState)(Date.now);
-       (0, aZ.useEffect)((() => {
-         GZ.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), pZ.f.close({
-           gameState: "landingPage"
-         })
-       }), [cZ.key]), (0, aZ.useEffect)((() => {
-         if (WZ) return;
- ... (9 more removed lines; see GitHub link above)
+       } = (0, nh.D)(), [Oh, vh] = (0, xh.useState)(!1), Zh = (0, xh.useRef)(null), Rh = Qh(bh, Bh);
+       if ((0, xh.useEffect)((() => {
+           var hh;
+           Oh && (null === (hh = Zh.current) || void 0 === hh || hh.focus())
+         }), [Oh]), "achievements" !== bh.ffKind || !Bh || 0 === Rh.length) return null;
+       if (1 === Rh.length) return (0, lh.jsx)("div", {
+         className: "PlayerProfileFriendsFeedRowAchievementSingle",
+         children: Bh.getFriendsFeedAchievementDescription(Rh[0])
+       });
+       const oh = Vh ? Rh.slice(1) : Rh,
+         Wh = Rh.length - oh.length,
+         Th = Vh ? 1 / 0 : Kh.b,
+         {
+           listed: Hh,
+           more: th,
+           canOpen: Xh
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L58-L63` → after: `L125-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L125-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/187.js#L125-L144) · [Before (L58-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/187.js#L58-L63)

```diff
-         }), (fZ => {
-           console.warn("Failed to load the profile of a Match history page", fZ), ZZ || LZ({
-             status: "failed"
-           })
-         })), () => {
-           ZZ = !0
+         })]
+       })
+     }
+     const dh = (0, xh.memo)((function(hh) {
+       let {
+         entry: bh,
+         player: Bh,
+         isYou: Vh,
+         names: kh,
+         nowMs: vh,
+         achievements: Zh,
+         expanded: Rh
+       } = hh;
+       const {
+         t: oh,
+         selectedLanguage: Wh
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L65-L130` → after: `L146-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L146-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/187.js#L146-L211) · [Before (L65-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/187.js#L65-L130)

```diff
-       }), [bZ, AZ, WZ, eZ]);
-       const dZ = "loaded" !== SZ.status || WZ ? null : SZ.profile,
-         EZ = null !== (ZZ = null === dZ || void 0 === dZ ? void 0 : dZ.player.name) && void 0 !== ZZ ? ZZ : null,
-         tZ = null !== EZ && AZ.getPlayerName().toLowerCase() === EZ.toLowerCase(),
-         iZ = (0, oZ.b)("matchHistory"),
-         HZ = (0, aZ.useMemo)((() => null === EZ ? null : (0, hZ.c)(AZ, {
-           urlId: bZ
-         }, tZ, iZ)), [EZ, bZ, AZ, tZ, iZ]),
-         PZ = (0, zZ.f)(cZ.pathname),
-         UZ = (0, CZ.i)(PZ);
-       return (0, JZ.jsxs)(qZ.f, {
-         title: fZ("matchHistory:title"),
-         owner: null === EZ || tZ ? null : EZ,
-         goBack: UZ,
-         children: ["failed" === SZ.status && (0, JZ.jsxs)(qZ.e, {
-           children: [(0, JZ.jsx)(rZ.d, {
- ... (50 more removed lines; see GitHub link above)
+       }(kh) : kh), wh = "homePage:profileTimeAgo", Ch = "streakMilestone" === bh.ffKind || "streakLost" === bh.ffKind ? null : oh(wh, {
+         time: (0, Oh.R)((0, nh.p)(Wh.code, wh), bh.ffAt, vh)
+       });
+       return (0, lh.jsxs)("li", {
+         className: "PlayerProfileFriendsFeedRow",
+         children: [(0, lh.jsx)(Ih, {
+           player: Bh,
+           isYou: Vh
+         }), (0, lh.jsx)(Lh, {
+           entry: bh,
+           achievements: Zh,
+           listed: Hh
+         }), (0, lh.jsx)("span", {
+           className: "PlayerProfileFriendsFeedRowText",
+           children: (0, Kh.t)(oh, mh).map(((hh, bh) => {
+             if ("ffText" in hh) return (0, lh.jsx)("span", {
+ ... (50 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L135-L143` → after: `L232-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L232-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/187.js#L232-L410) · [Before (L135-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/187.js#L135-L143)

```diff
-       } = (0, yZ.J)();
-       return (0, NZ.c)(aZ), (0, gZ.jsxs)("div", {
-         className: sZ()("MatchListPage", (0, GZ.n)()),
-         children: [(0, gZ.jsx)("div", {
-           className: "MatchListPageBackground",
-           children: (0, gZ.jsx)("div", {
-             className: "MatchListPageBackgroundTexture",
-             style: {
-               backgroundImage: `url(${pZ})`
+       } = (0, nh.D)();
+       return Bh || !bh ? (0, lh.jsx)("span", {
+         className: "PlayerProfileFriendsFeedName",
+         children: Bh ? xh("friendsFeed:you") : "?"
+       }) : (0, lh.jsx)(th.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
+         to: (0, vh.e)({
+           urlId: bh.ffUrlId,
+           name: bh.ffName
+         }),
+         children: bh.ffName
+       })
+     }
+ 
+     function Sh(hh) {
+       let {
+ ... (163 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L145-L171` → after: `L412-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L412-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/187.js#L412-L678) · [Before (L145-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/187.js#L145-L171)

```diff
-           })
-         }), (0, gZ.jsx)("div", {
-           className: "MatchListPageHeader",
-           children: (0, gZ.jsx)(rZ.b, {
-             onClick: aZ,
-             children: CZ("general:back")
-           })
-         }), (0, gZ.jsxs)("div", {
-           className: "MatchListPageBody",
-           children: [(0, gZ.jsxs)("h1", {
-             className: "MatchListPageTitle FullyFancyText",
-             children: [fZ, null !== QZ && (0, gZ.jsx)("span", {
-               className: "MatchListPageOwner SmallTextLight",
-               children: QZ
-             })]
-           }), IZ]
- ... (11 more removed lines; see GitHub link above)
+           }
+         }
+         case "achievements": {
+           const hh = bh.ffKeys.map(xh.achievementTitle).find((hh => null !== hh));
+           if (hh) {
+             const Bh = bh.ffCount - 1;
+             return Bh > 0 ? {
+               key: "friendsFeed:achievementAndMore",
+               values: {
+                 achievement: hh,
+                 count: Bh
+               },
+               game: null
+             } : {
+               key: "friendsFeed:achievement",
+               values: {
+ ... (251 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/188.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/188.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L4-L7)

```diff
-   10605: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => LZ,
-       g: () => eZ
+   10639: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => Ch
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L9-L24` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L8-L26) · [Before (L9-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L9-L24)

```diff
-     QZ(10609);
-     var aZ = QZ(74),
-       sZ = QZ(1509),
-       GZ = QZ(1782),
-       pZ = QZ(1599),
-       yZ = QZ(1360),
-       rZ = QZ.n(yZ),
-       NZ = QZ(1909),
-       gZ = QZ(1829),
-       IZ = QZ(1923),
-       CZ = QZ(10618),
-       KZ = QZ(10643),
-       vZ = QZ(10707),
-       uZ = QZ(10713),
-       qZ = QZ(1794),
-       zZ = QZ(1395);
+     var xh = Bh(52),
+       Vh = Bh(1986),
+       kh = Bh(2639),
+       Oh = Bh(1334),
+       vh = Bh(1467),
+       Zh = Bh(1835),
+       Rh = Bh(1937),
+       nh = Bh(1974),
+       oh = Bh(1924),
+       Wh = Bh(7792),
+       Th = Bh(1388),
+       Hh = Bh(3701),
+       th = Bh(10642),
+       fh = Bh(10770),
+       Xh = Bh(7789),
+       Kh = Bh(10773),
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L26-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L28-L29) · [Before (L26-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L26-L29)

```diff
-     function hZ(ZZ) {
-       let {
-         className: fZ
-       } = ZZ;
+     function Ch() {
+       var hh;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L32-L44` → after: `L32-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L32-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L32-L44) · [Before (L32-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L32-L44)

```diff
-       } = (0, sZ.J)();
-       return (0, zZ.jsx)(qZ.h, {
-         delayShow: 0,
-         tapToggles: !0,
-         tooltipInner: (0, zZ.jsx)("div", {
-           className: "CircleInfoTooltip",
-           children: QZ("matchHistory:potgMeaning")
-         }),
-         children: (0, zZ.jsx)("button", {
-           type: "button",
-           className: rZ()("PotgTerm", fZ),
-           "aria-label": QZ("matchHistory:potgMeaning"),
-           children: QZ("matchHistory:potg")
+       } = (0, vh.D)(), Bh = (0, nh.useNavigatePreserveSearch)(), Ch = (0, Vh.q)(), {
+         urlId: ih = ""
+       } = (0, Vh.t)(), {
+         userContext: Yh,
+         isUserContextUpdating: Qh
+       } = (0, Th.e)(), [Lh, ph] = (0, xh.useState)({
+         status: "loading"
+       }), [dh, Ih] = (0, xh.useState)(0), [Jh] = (0, xh.useState)(Date.now);
+       (0, xh.useEffect)((() => {
+         kh.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), Oh.f.close({
+           gameState: "landingPage"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L46-L91` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L46-L47) · [Before (L46-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L46-L91)

```diff
-       })
-     }
-     var oZ = QZ(10719);
- 
-     function nZ(ZZ) {
-       let {
-         save: fZ,
-         game: QZ,
-         className: aZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, sZ.J)(), {
-         view: pZ
-       } = fZ;
-       return (0, zZ.jsxs)(NZ.g, {
- ... (30 more removed lines; see GitHub link above)
+       }), [Ch.key]), (0, xh.useEffect)((() => {
+         if (Qh) return;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L95` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L51-L53) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L95)

```diff
-         }), fZ.getReport(QZ).then((fZ => {
+         }), Hh.d.get(Yh, {
+           urlId: ih
+         }).then((bh => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L98` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L56) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L98)

```diff
-             view: fZ
+             profile: bh
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L101-L102` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L59-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L59-L60) · [Before (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L101-L102)

```diff
-           ZZ || CZ({
-             status: (0, vZ.r)(fZ) ? "gone" : "failed"
+           console.warn("Failed to load the profile of a Match history page", bh), hh || ph({
+             status: "failed"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L107-L117` → after: `L65-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L65-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L65-L84) · [Before (L107-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L107-L117)

```diff
-       }), [fZ, QZ, KZ]), (0, zZ.jsxs)("div", {
-         className: "MatchReportScreen",
-         children: ["loading" === gZ.status && (0, zZ.jsx)("div", {
-           className: "MatchReportCentred",
-           children: (0, zZ.jsx)(IZ.d, {})
-         }), "gone" === gZ.status && (0, zZ.jsx)("div", {
-           className: "MatchReportCentred SmallTextLight",
-           children: rZ("matchHistory:matchGone")
-         }), "failed" === gZ.status && (0, zZ.jsxs)("div", {
-           className: "MatchReportCentred SmallTextLight",
-           children: [rZ("matchHistory:reportFailed"), (0, zZ.jsx)(NZ.g, {
+       }), [ih, Yh, Qh, dh]);
+       const Sh = "loaded" !== Lh.status || Qh ? null : Lh.profile,
+         ah = null !== (hh = null === Sh || void 0 === Sh ? void 0 : Sh.player.name) && void 0 !== hh ? hh : null,
+         Nh = null !== ah && Yh.getPlayerName().toLowerCase() === ah.toLowerCase(),
+         gh = (0, mh.d)("matchHistory"),
+         Fh = (0, xh.useMemo)((() => null === ah ? null : (0, Kh.b)(Yh, {
+           urlId: ih
+         }, Nh, gh)), [ah, ih, Yh, Nh, gh]),
+         sh = (0, Xh.i)(Ch.pathname),
+         qh = (0, Wh.g)(sh);
+       return (0, lh.jsxs)(fh.f, {
+         title: bh("matchHistory:title"),
+         owner: null === ah || Nh ? null : ah,
+         goBack: qh,
+         children: ["failed" === Lh.status && (0, lh.jsxs)(fh.e, {
+           children: [(0, lh.jsx)(Zh.b, {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L121` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L88) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L121)

```diff
-             children: rZ("matchHistory:tryAgain")
+             children: bh("general:tryAgain")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L123-L125` → after: `L90-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L90-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L90-L94) · [Before (L123-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L123-L125)

```diff
-         }), "loaded" === gZ.status && (0, zZ.jsx)(cZ, {
-           view: gZ.view,
-           entry: GZ,
+         }), "failed" !== Lh.status && (null === ah || null === Fh) && (0, lh.jsx)(fh.e, {
+           children: (0, lh.jsx)(Rh.c, {})
+         }), null !== ah && null !== Fh && (0, lh.jsx)(wh.d, {
+           texts: (0, th.e)(bh, ah, Nh),
+           source: Fh,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L127-L129` → after: `L96-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L96-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L96-L108) · [Before (L127-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L127-L129)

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

#### 13. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L136-L140` → after: `L128-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L128-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L128-L131) · [Before (L136-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L136-L140)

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

#### 14. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L143-L166` → after: `L134-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L134-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L134-L157) · [Before (L143-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L143-L166)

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

#### 15. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L178-L243` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L160) · [Before (L178-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L178-L243)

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

#### 16. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L250-L254` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L167) · [Before (L250-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L250-L254)

```diff
-         saver: fZ,
-         matchKey: QZ,
-         game: GZ,
-         saved: pZ,
-         onNote: yZ
+         children: bh
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L256-L644` → after: `L169-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L169-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/188.js#L169-L171) · [Before (L256-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/188.js#L256-L644)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/189.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/189.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/189.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/189.js#L4)

```diff
-   10707: (ZZ, fZ, QZ) => {
+   10642: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L6-L179` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/189.js#L6) · [Before (L6-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/189.js#L6-L179)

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

#### 3. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L182-L244` → after: `L9-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L9-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/189.js#L9-L90) · [Before (L182-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/189.js#L182-L244)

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

#### 4. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L248-L249` → after: `L93-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L93-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/189.js#L93-L99) · [Before (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/189.js#L248-L249)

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

#### 5. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L251` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L101-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/189.js#L101-L103) · [Before (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/189.js#L251)

```diff
-           console.warn("Failed to load sample saved matches", ZZ)
+           hh || Wh({
+             status: (0, Hh.o)(bh) ? "gone" : "failed"
+           })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L255-L256` → after: `L107-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L107-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/189.js#L107-L249) · [Before (L255-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/189.js#L255-L256)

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

#### 7. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L258-L262` → after: `L251-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L251-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/189.js#L251-L336) · [Before (L258-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/189.js#L258-L262)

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

#### 8. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L266-L429` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/189.js#L360) · [Before (L266-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/189.js#L266-L429)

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

#### 9. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L434-L437` → after: `L365-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L365-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/189.js#L365-L647) · [Before (L434-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/189.js#L434-L437)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/190.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/190.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L4-L14` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/190.js#L4) · [Before (L4-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/190.js#L4-L14)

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

#### 2. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L17` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/190.js#L7-L8) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/190.js#L17)

```diff
-       E: () => qZ,
+       B: () => dh,
+       D: () => Jh,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L19` → after: `L10-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L10-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/190.js#L10-L267) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/190.js#L19)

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

#### 4. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L21-L111` → after: `L269-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L269-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/190.js#L269-L314) · [Before (L21-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/190.js#L21-L111)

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

#### 5. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L115` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/190.js#L318) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/190.js#L115)

```diff
-   10663: (ZZ, fZ, QZ) => {
+   10744: (hh, bh, Bh) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L119-L149` → after: `L322-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L322-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/190.js#L322-L335) · [Before (L119-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/190.js#L119-L149)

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

#### 7. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L152-L222` → after: `L338-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L338-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/190.js#L338-L345) · [Before (L152-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/190.js#L152-L222)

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

#### 8. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L224-L287` → after: `L347-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L347-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/190.js#L347-L356) · [Before (L224-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/190.js#L224-L287)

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

#### 9. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L292-L553` → after: `L361-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L361-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/190.js#L361-L365) · [Before (L292-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/190.js#L292-L553)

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

#### 10. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L557-L560` → after: `L369-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L369-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/190.js#L369-L390) · [Before (L557-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/190.js#L557-L560)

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

#### 11. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L564-L616` → after: `L394-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L394-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/190.js#L394-L402) · [Before (L564-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/190.js#L564-L616)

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

#### 12. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L619` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/190.js#L405) · [Before (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/190.js#L619)

```diff
-   10673: (ZZ, fZ, QZ) => {
+   10764: (hh, bh, Bh) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L624-L653` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L410-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/190.js#L410-L411) · [Before (L624-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/190.js#L624-L653)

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

#### 14. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L655-L744` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/190.js#L413) · [Before (L655-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/190.js#L655-L744)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/191.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/191.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L2)

```diff
- export const ids = [191, 192];
+ export const ids = [191];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L4)

```diff
-   10764: (ZZ, fZ, QZ) => {
+   10719: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L6)

```diff
-       d: () => sZ
+       c: () => Vh
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L8)

```diff
-     var aZ = QZ(1395);
+     var xh = Bh(10722);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L10-L24` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L10-L11) · [Before (L10-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L10-L24)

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

#### 6. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L27` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L14) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L27)

```diff
-   10757: (ZZ, fZ, QZ) => {
+   10715: (hh, bh, Bh) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L29-L32` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L16-L19) · [Before (L29-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L29-L32)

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

#### 8. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L35-L36` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L22-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L22-L29) · [Before (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L35-L36)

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

#### 9. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L38-L45` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L31-L32) · [Before (L38-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L38-L45)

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

#### 10. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L47-L59` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L34-L35) · [Before (L47-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L47-L59)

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

#### 11. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L62-L71` → after: `L38-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L38-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L38-L47) · [Before (L62-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L62-L71)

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

#### 12. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L74-L86` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L50-L51) · [Before (L74-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L74-L86)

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

#### 13. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L107-L223` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L54-L56) · [Before (L107-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L107-L223)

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

#### 14. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L226-L585` → after: `L59-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L59-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L59-L63) · [Before (L226-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L226-L585)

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

#### 15. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L590-L1091` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L67) · [Before (L590-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L590-L1091)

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

#### 16. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1532` → after: `L71-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L71-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L71-L80) · [Before (L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L1532)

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

#### 17. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1534-L1535` → after: `L82-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L82-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L82-L120) · [Before (L1534-L1535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L1534-L1535)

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

#### 18. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1539-L1558` → after: `L367-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L367-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L367-L392) · [Before (L1539-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L1539-L1558)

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

#### 19. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1560-L1561` → after: `L394-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L394-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L394-L409) · [Before (L1560-L1561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L1560-L1561)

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

#### 20. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1563-L1564` → after: `L411-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L411-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L411-L415) · [Before (L1563-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L1563-L1564)

```diff
-           countries: fZ.sort(cZ),
-           subdivisions: QZ.sort(((ZZ, fZ) => cZ(ZZ.country, fZ.country)))
+           markers: Hh,
+           followed: hh,
+           scope: Th,
+           onScopeChange: th,
+           gameMark: bh
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1566-L1568` → after: `L417-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L417-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L417-L447) · [Before (L1566-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L1566-L1568)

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

#### 22. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1570-L1583` → after: `L449-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L449-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L449-L456) · [Before (L1570-L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L1570-L1583)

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

#### 23. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1588-L1621` → after: `L503-L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L503-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L503-L560) · [Before (L1588-L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L1588-L1621)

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

#### 24. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1625-L1633` → after: `L564-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L564-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L564-L586) · [Before (L1625-L1633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L1625-L1633)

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

#### 25. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1639-L1718` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L590) · [Before (L1639-L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L1639-L1718)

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

#### 26. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1722-L1761` → after: `L594-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L594-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L594-L652) · [Before (L1722-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L1722-L1761)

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

#### 27. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1765-L1853` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L664) · [Before (L1765-L1853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L1765-L1853)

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

#### 28. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1857-L2025` → after: `L668-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L668-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L668-L710) · [Before (L1857-L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L1857-L2025)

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

#### 29. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2028-L2045` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L724-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L724-L725) · [Before (L2028-L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L2028-L2045)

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

#### 30. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2048-L2065` → after: `L732-L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L732-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/191.js#L732-L742) · [Before (L2048-L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/191.js#L2048-L2065)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/192.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/192.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07)

#### 1. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/192.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/192.js#L2)

```diff
- export const ids = [192];
+ export const ids = [192, 193];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L4` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/192.js#L4-L27) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/192.js#L4)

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

#### 3. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L9-L13` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L32-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/192.js#L32-L36) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/192.js#L9-L13)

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

#### 4. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L15-L17` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/192.js#L38-L40) · [Before (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/192.js#L15-L17)

```diff
-     var aZ = QZ(1509),
-       sZ = QZ(10764),
-       GZ = QZ(1395);
+     var xh = Bh(1467),
+       Vh = Bh(10796),
+       kh = Bh(1364);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L27` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/192.js#L50) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/192.js#L27)

```diff
-       } = (0, aZ.J)();
+       } = (0, xh.D)();
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L29` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/192.js#L52) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/192.js#L29)

```diff
-         children: [ZZ("aiHelperSafetyCheck:notice"), " ", (0, GZ.jsx)(sZ.d, {
+         children: [hh("aiHelperSafetyCheck:notice"), " ", (0, kh.jsx)(Vh.e, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L32` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/192.js#L55) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/192.js#L32)

```diff
-         }), " ", (0, GZ.jsx)(sZ.d, {
+         }), " ", (0, kh.jsx)(Vh.e, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L42` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/192.js#L65) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/192.js#L42)

```diff
-       } = (0, aZ.J)();
+       } = (0, xh.D)();
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L44` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/192.js#L67) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/192.js#L44)

```diff
-         children: [ZZ("superBotXd:deepSeekNotice"), " ", (0, GZ.jsx)(sZ.d, {
+         children: [hh("superBotXd:deepSeekNotice"), " ", (0, kh.jsx)(Vh.e, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L54` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/192.js#L77) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/192.js#L54)

```diff
-       } = (0, aZ.J)();
+       } = (0, xh.D)();
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L56` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/192.js#L79) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/192.js#L56)

```diff
-         children: [ZZ("aiHelperChatGpt:notice"), " ", (0, GZ.jsx)(sZ.d, {
+         children: [hh("aiHelperChatGpt:notice"), " ", (0, kh.jsx)(Vh.e, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L59` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/192.js#L82) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/192.js#L59)

```diff
-         }), " ", (0, GZ.jsx)(sZ.d, {
+         }), " ", (0, kh.jsx)(Vh.e, {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/193.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/193.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081)

#### 1. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [192, 193, 708];
+ export const ids = [193];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L4-L27` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/193.js#L4) · [Before (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/193.js#L4-L27)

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

#### 3. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L32-L36` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/193.js#L9-L13) · [Before (L32-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/193.js#L32-L36)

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

#### 4. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L38-L40` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/193.js#L15-L17) · [Before (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/193.js#L38-L40)

```diff
-     var aZ = QZ(1509),
-       sZ = QZ(10764),
-       GZ = QZ(1395);
+     var xh = Bh(1467),
+       Vh = Bh(10796),
+       kh = Bh(1364);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L50` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/193.js#L27) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/193.js#L50)

```diff
-       } = (0, aZ.J)();
+       } = (0, xh.D)();
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L52` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/193.js#L29) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/193.js#L52)

```diff
-         children: [ZZ("aiHelperSafetyCheck:notice"), " ", (0, GZ.jsx)(sZ.d, {
+         children: [hh("aiHelperSafetyCheck:notice"), " ", (0, kh.jsx)(Vh.e, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L55` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/193.js#L32) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/193.js#L55)

```diff
-         }), " ", (0, GZ.jsx)(sZ.d, {
+         }), " ", (0, kh.jsx)(Vh.e, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L65` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/193.js#L42) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/193.js#L65)

```diff
-       } = (0, aZ.J)();
+       } = (0, xh.D)();
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L67` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/193.js#L44) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/193.js#L67)

```diff
-         children: [ZZ("superBotXd:deepSeekNotice"), " ", (0, GZ.jsx)(sZ.d, {
+         children: [hh("superBotXd:deepSeekNotice"), " ", (0, kh.jsx)(Vh.e, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L77` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/193.js#L54) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/193.js#L77)

```diff
-       } = (0, aZ.J)();
+       } = (0, xh.D)();
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L79` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/193.js#L56) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/193.js#L79)

```diff
-         children: [ZZ("aiHelperChatGpt:notice"), " ", (0, GZ.jsx)(sZ.d, {
+         children: [hh("aiHelperChatGpt:notice"), " ", (0, kh.jsx)(Vh.e, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L82` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/193.js#L59) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/193.js#L82)

```diff
-         }), " ", (0, GZ.jsx)(sZ.d, {
+         }), " ", (0, kh.jsx)(Vh.e, {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/194.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/194.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67)

#### 1. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/194.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/194.js#L2)

```diff
- export const ids = [194];
+ export const ids = [193, 194, 712];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/194.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/194.js#L4-L6)

```diff
-   10769: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => GZ
+   10796: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Vh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L8-L9` → after: `L8-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L8-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/194.js#L8-L45) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/194.js#L8-L9)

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

#### 4. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L14-L244` → after: `L50-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L50-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/194.js#L50-L84) · [Before (L14-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/194.js#L14-L244)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/195.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/195.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359)

#### 1. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/195.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/195.js#L4)

```diff
-   10778: (ZZ, fZ, QZ) => {
+   10803: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L8-L13` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/195.js#L8-L9) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/195.js#L8-L13)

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

#### 3. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L16-L36` → after: `L12-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L12-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/195.js#L12-L245) · [Before (L16-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/195.js#L16-L36)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/196.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/196.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/196.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/196.js#L4)

```diff
-   10780: (ZZ, fZ, QZ) => {
+   10807: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L8-L173` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/196.js#L8-L13) · [Before (L8-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/196.js#L8-L173)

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

#### 3. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L176-L210` → after: `L16-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L16-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/196.js#L16-L35) · [Before (L176-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/196.js#L176-L210)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/197.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/197.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/197.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/197.js#L4-L6)

```diff
-   10797: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => yZ
+   10809: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => sh
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/197.js#L8-L11) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/197.js#L8)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(7724),
+       Vh = Bh(52),
+       kh = Bh(1986),
+       Oh = Bh(1326),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L10-L11` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L13-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/197.js#L13-L32) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/197.js#L10-L11)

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

#### 4. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15-L16` → after: `L36-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L36-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/197.js#L36-L113) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/197.js#L15-L16)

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

#### 5. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L20-L26` → after: `L117-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L117-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/197.js#L117-L161) · [Before (L20-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/197.js#L20-L26)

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

#### 6. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L41-L45` → after: `L165-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L165-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/197.js#L165-L176) · [Before (L41-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/197.js#L41-L45)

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

#### 7. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L48-L101` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/197.js#L179) · [Before (L48-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/197.js#L48-L101)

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

#### 8. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L104-L106` → after: `L182-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L182-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/197.js#L182-L193) · [Before (L104-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/197.js#L104-L106)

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

#### 9. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L108-L109` → after: `L195-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L195-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/197.js#L195-L199) · [Before (L108-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/197.js#L108-L109)

```diff
-           const aZ = new Set(QZ);
-           return fZ ? aZ.add(ZZ) : aZ.delete(ZZ), aZ
+           (0, Yh.kb)(bh, {
+             ...eh,
+             pageNumber: 1,
+             ...hh
+           })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L112` → after: `L202-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L202-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/197.js#L202-L212) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/197.js#L112)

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

#### 11. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L114-L116` → after: `L214-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L214-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/197.js#L214-L238) · [Before (L114-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/197.js#L114-L116)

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

#### 12. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L118-L131` → after: `L240-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L240-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/197.js#L240-L253) · [Before (L118-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/197.js#L118-L131)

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

#### 13. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L133-L428` → after: `L255-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L255-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/197.js#L255-L431) · [Before (L133-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/197.js#L133-L428)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/198.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/198.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L2)

```diff
- export const ids = [198, 205];
+ export const ids = [198];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L4-L6)

```diff
-   45135: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       ShaderPackCategory: () => If
+   10827: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => vh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L8-L192` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L8) · [Before (L8-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L8-L192)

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

#### 4. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L194-L271` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L10-L11) · [Before (L194-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L194-L271)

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

#### 5. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L275-L375` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L15-L16) · [Before (L275-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L275-L375)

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

#### 6. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L379-L624` → after: `L20-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L20-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L20-L26) · [Before (L379-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L379-L624)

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

#### 7. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L627` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L29) · [Before (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L627)

```diff
-   10831: (ZZ, fZ, QZ) => {
+   10846: (hh, bh, Bh) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L629-L630` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L31) · [Before (L629-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L629-L630)

```diff
-       d: () => uZ,
-       e: () => qZ
+       c: () => Rh
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L632-L633` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L33) · [Before (L632-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L632-L633)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L635-L643` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L35-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L35-L38) · [Before (L635-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L635-L643)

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

#### 11. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L647-L650` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L42-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L42-L44) · [Before (L647-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L647-L650)

```diff
-         busy: fZ,
-         disabled: QZ,
-         onFiles: aZ,
-         footer: sZ
+         selected: bh,
+         onSelect: Bh,
+         imageUrl: xh
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L654-L691` → after: `L48-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L48-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L48-L69) · [Before (L654-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L654-L691)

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

#### 13. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L693-L700` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L71-L72) · [Before (L693-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L693-L700)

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

#### 14. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L727` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L76) · [Before (L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L727)

```diff
-   10899: (ZZ, fZ, QZ) => {
+   10836: (hh, bh, Bh) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L729` → after: `L78-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L78-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L78-L80) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L729)

```diff
-       b: () => CZ
+       c: () => oh,
+       f: () => nh,
+       i: () => Wh
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L731-L738` → after: `L82-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L82-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L82-L88) · [Before (L731-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L731-L738)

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

#### 17. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L740-L751` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L90-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L90-L93) · [Before (L740-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L740-L751)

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

#### 18. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L754-L757` → after: `L96-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L96-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L96-L100) · [Before (L754-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L754-L757)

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

#### 19. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L759-L775` → after: `L102-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L102-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L102-L134) · [Before (L759-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L759-L775)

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

#### 20. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L778` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L137) · [Before (L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L778)

```diff
-   10787: (ZZ, fZ, QZ) => {
+   10815: (hh, bh, Bh) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L780-L782` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L139-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L139-L141) · [Before (L780-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L780-L782)

```diff
-       D: () => vZ,
-       F: () => AZ,
-       G: () => SZ,
+       A: () => oh,
+       E: () => Hh,
+       H: () => Yh,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L784` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L143) · [Before (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L784)

```diff
-       L: () => iZ,
+       K: () => Wh,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L786-L789` → after: `L145-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L145-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/198.js#L145-L147) · [Before (L786-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/198.js#L786-L789)

```diff
-       S: () => tZ,
-       T: () => NZ,
-       W: () => yZ,
-       Y: () => XZ,
+       R: () => ah,
+       V: () => Nh,
+       Z: () => Rh,
```
