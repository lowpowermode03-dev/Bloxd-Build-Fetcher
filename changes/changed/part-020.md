# Changed — Bundle Modifications Report (Part 020 / 100)

- **Updated at**: `2026-12-30T01:02 JST`
- **Part**: `20 / 100` (**277** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/231.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/231.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5)

#### 20. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1111-L1232` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L111) · [Before (L1111-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1111-L1232)

```diff
-       const [QZ, sZ] = (0, aZ.useState)(null), [GZ, pZ] = (0, aZ.useState)(null), yZ = function(ZZ, fZ) {
-         const [QZ, sZ] = (0, aZ.useState)(!1);
-         return (0, aZ.useLayoutEffect)((() => {
-           const QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.closest(".BottomScreenStatBarList");
-           if (!ZZ || !fZ || !QZ) return;
-           const aZ = () => {
-             const aZ = QZ.getBoundingClientRect(),
-               GZ = QZ.querySelector(".BottomScreenStatBarWrapper"),
-               pZ = aZ.left + fZ.getBoundingClientRect().width,
-               yZ = GZ ? GZ.getBoundingClientRect().left - 8 : aZ.right;
-             sZ(yZ - pZ < ZZ.scrollWidth)
-           };
-           aZ();
-           const GZ = new ResizeObserver(aZ);
-           GZ.observe(QZ), GZ.observe(ZZ), GZ.observe(fZ);
-           const pZ = new MutationObserver(aZ);
- ... (106 more removed lines; see GitHub link above)
+       return (0, Vh.b)(!0, Bh, kh, Zh), (0, xh.c)(vh, Bh), Bh || Oh ? bh : null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1234-L1243` → after: `L113-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L113-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L113-L126) · [Before (L1234-L1243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1234-L1243)

```diff
-     let ef = 1;
- 
-     function Mf(ZZ, fZ) {
-       var QZ, sZ;
-       const {
-         t: GZ
-       } = (0, hZ.J)(), pZ = (0, nZ.q)(), yZ = (0, nZ.l)(), [rZ, NZ] = (0, aZ.useState)(Sf), gZ = (0, aZ.useRef)(0), IZ = (0, aZ.useRef)(0);
-       (0, aZ.useEffect)((() => {
-         if (fZ) return () => {
-           IZ.current = performance.now()
+   },
+   13446: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => kh,
+       h: () => Vh
+     });
+     let xh = null;
+     const Vh = function(hh) {
+         const bh = {
+           cycle: hh,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return xh = bh, () => {
+           xh === bh && (xh = null)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1245-L1365` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L128-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L128-L129) · [Before (L1245-L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1245-L1365)

```diff
-       }), [fZ]);
-       const [, CZ] = (0, aZ.useReducer)((ZZ => ZZ + 1), 0), [KZ, uZ] = (0, aZ.useState)(new Map), [qZ, zZ] = (0, aZ.useState)(null), [oZ, JZ] = (0, aZ.useState)(null), cZ = (0, aZ.useRef)(null);
-       cZ.current ??= Xf(ZZ.get("hud"));
-       const bZ = ZZ => {
-         const fZ = performance.now();
-         NZ((QZ => function(ZZ, fZ) {
-           return {
-             ...ZZ,
-             waiting: Lf([...ZZ.waiting, fZ])
-           }
-         }(QZ, {
-           ...ZZ,
-           id: ef++,
-           at: fZ
-         })))
-       };
- ... (105 more removed lines; see GitHub link above)
+       },
+       kh = () => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1367-L1428` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L131) · [Before (L1367-L1428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1367-L1428)

```diff
-         const QZ = Xf(ZZ),
-           aZ = performance.now();
-         if ("match" === (null === (fZ = ZZ.wire) || void 0 === fZ ? void 0 : fZ[0]))
-           for (const [pZ, yZ] of null !== (sZ = cZ.current) && void 0 !== sZ ? sZ : []) {
-             var sZ;
-             !QZ.has(pZ) && yZ <= aZ + 2e3 && bZ({
-               accent: {
-                 tone: "bedsGone" === pZ ? "Red" : "Cyan"
-               },
-               iconItem: (0, AZ.G)(pZ),
-               title: (0, AZ.j)(GZ, pZ),
-               sub: GZ(`${AZ.f}phaseReached_${pZ}`)
-             })
-           }
-         cZ.current = QZ
-       }));
- ... (46 more removed lines; see GitHub link above)
+         return null !== (hh = xh) && void 0 !== hh && hh.canCycle() ? xh.cycle : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1430-L1438` → after: `L133-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L133-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L133-L150) · [Before (L1430-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1430-L1438)

```diff
-     }
- 
-     function Xf(ZZ) {
-       var fZ, QZ;
-       return new Map((null !== (fZ = null === (QZ = ZZ.wire) || void 0 === QZ ? void 0 : QZ[6]) && void 0 !== fZ ? fZ : []).map(((fZ, QZ) => {
-         let [aZ] = fZ;
-         return [aZ, ZZ.scheduleAt[QZ]]
-       })))
-     }
+   },
+   68760: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       Smp2OnboardingUi: () => fh
+     });
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(66247),
+       vh = Bh(23),
+       Zh = Bh(42840),
+       Rh = Bh(4689),
+       nh = Bh(2802),
+       oh = Bh(1546),
+       Wh = Bh(5972),
+       Th = Bh(1334),
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1442-L1443` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L154) · [Before (L1442-L1443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1442-L1443)

```diff
-         store: fZ,
-         mode: QZ
+         store: bh
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1445-L1465` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L156-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L156-L160) · [Before (L1445-L1465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1445-L1465)

```diff
-       const sZ = (0, bZ.d)(fZ, "hud"),
-         GZ = (0, nZ.p)(),
-         [pZ, yZ] = (0, aZ.useState)(!1),
-         rZ = Mf(fZ, pZ),
-         {
-           t: NZ
-         } = (0, hZ.J)();
-       ! function(ZZ, fZ) {
-         (0, aZ.useEffect)((() => (0, xZ.o)({
-           mark: (QZ, aZ) => function(ZZ, fZ, QZ, aZ) {
-             const sZ = null === fZ.victim.id ? (0, AZ.K)(fZ.withItem) : null;
-             if (null !== sZ) return {
-               tag: null,
-               className: "BedwarsBedRow",
-               victimName: aZ(`${AZ.f}bedRow`, {
-                 team: (0, AZ.m)(aZ, sZ)
- ... (5 more removed lines; see GitHub link above)
+       const Bh = function(hh) {
+           const [bh, Bh] = (0, xh.useState)((() => hh.get()));
+           return (0, xh.useEffect)((() => {
+             const bh = vh.i.subscribe(Hh.d, (hh => {
+               Bh(hh)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1467-L1545` → after: `L162-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L162-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L162-L178) · [Before (L1467-L1545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1467-L1545)

```diff
-             return ZZ.get("finalKills").some((ZZ => {
-               let {
-                 at: aZ,
-                 wire: sZ
-               } = ZZ;
-               return sZ[4] === fZ.victim.id && (!GZ || sZ[1] === fZ.killer.id) && Math.abs(aZ - QZ) < 1e3
-             })) ? {
-               tag: aZ(`${AZ.f}finalTag`),
-               className: null,
-               victimName: null
-             } : null
-           }(ZZ, QZ, aZ, fZ)
-         })), [ZZ, fZ]), (0, lZ.i)(DZ("finalKills"), xZ.m)
-       }(fZ, NZ);
-       const gZ = sZ.wire;
-       if (!gZ || "match" !== gZ[0] || GZ) return null;
- ... (63 more removed lines; see GitHub link above)
+             return Bh(hh.get()), () => {
+               vh.i.unsubscribe(bh)
+             }
+           }), [hh]), bh
+         }(bh),
+         Vh = (0, Wh.c)(),
+         kh = (0, Th.n)().length > 0,
+         Oh = !Vh && !kh;
+       (0, xh.useEffect)((() => {
+         bh.setShowing(Oh)
+       }), [bh, Oh]);
+       const fh = Boolean(Bh.path);
+       return (0, xh.useEffect)((() => {
+         if (fh) return (0, Rh.e)()
+       }), [fh]), Oh ? (0, th.jsxs)(th.Fragment, {
+         children: [Bh.path && (0, th.jsx)(Zh.g, {
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1547-L1598` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L180) · [Before (L1547-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1547-L1598)

```diff
-             result: gZ
-           })
-         }), (0, WZ.jsx)(Hf.e, {
-           killerId: zZ ? CZ : null,
-           eyebrow: zZ && GZ(`${SZ}killedBy`),
-           title: zZ ? pZ(KZ) : eZ(GZ, IZ),
-           detail: cZ || LZ,
-           state: aZ
-         }), (0, WZ.jsxs)("div", {
-           className: "BedwarsDeathLife",
-           children: [NZ && oZ && (0, WZ.jsxs)(BZ.d, {
-             as: "span",
-             level: 3,
-             surface: "card",
-             className: rZ()("BedwarsDeathChip SmallTextBold", "gone" === oZ ? "Bad" : "Good"),
-             children: [(0, WZ.jsx)(EZ, {
- ... (36 more removed lines; see GitHub link above)
+             path: Bh.path
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1600-L1641` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L182) · [Before (L1600-L1641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1600-L1641)

```diff
-         }), sZ(`${SZ}tool_${fZ}`), ": ", (0, WZ.jsx)("s", {
-           children: QZ
-         }), "" !== aZ && ` \u2192 ${aZ}`]
-       })
-     }
- 
-     function kf(ZZ) {
-       var fZ;
-       let {
-         store: QZ,
-         actions: sZ,
-         showing: GZ
-       } = ZZ;
-       const {
-         t: pZ
-       } = (0, hZ.J)(), yZ = (0, bZ.d)(QZ, "hud").wire, rZ = (0, bZ.d)(QZ, "eliminations"), NZ = (0, bZ.d)(QZ, "leaderboard"), gZ = XZ(QZ), IZ = (0, nZ.l)(), [CZ, KZ] = (0, aZ.useState)(null);
- ... (26 more removed lines; see GitHub link above)
+         }), Bh.reward && (0, th.jsxs)(oh.c, {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1643-L1783` → after: `L184-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L184-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L184-L198) · [Before (L1643-L1783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1643-L1783)

```diff
-           surface: "panel",
-           ref: KZ,
-           className: "BedwarsEliminatedCard",
-           children: [gZ && (0, WZ.jsx)(dZ, {
-             result: gZ
-           }), !gZ && (0, WZ.jsxs)(WZ.Fragment, {
-             children: [(0, WZ.jsxs)("div", {
-               className: "BedwarsEliminatedTitle FullyFancyText",
-               children: [(0, WZ.jsx)(uZ.d, {
-                 name: "skull"
-               }), pZ(`${SZ}eliminated`)]
-             }), (0, WZ.jsxs)("div", {
-               className: "BedwarsEliminatedPlace FullyFancyText",
-               children: [zZ && (0, WZ.jsxs)(WZ.Fragment, {
-                 children: ["#", zZ[2], " ", (0, WZ.jsx)("span", {
-                   children: pZ(`${SZ}ofTeams`, {
- ... (125 more removed lines; see GitHub link above)
+           surface: "hud",
+           className: "Smp2RewardCard",
+           role: "status",
+           style: {
+             "--smp2-reward-show-ms": `${Hh.h}ms`
+           },
+           children: [(0, th.jsx)("span", {
+             className: "Smp2RewardBurst",
+             "aria-hidden": "true"
+           }), (0, th.jsx)("div", {
+             className: "Smp2RewardIcon",
+             children: (0, th.jsx)(nh.e, {
+               itemName: Bh.reward.icon,
+               amount: 1
+             })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1785-L1808` → after: `L200-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L200-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L200-L204) · [Before (L1785-L1808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1785-L1808)

```diff
-             className: "BedwarsResultsActions",
-             children: [(0, WZ.jsxs)(zZ.M, {
-               onClick: Vf.h,
-               disabled: !IZ,
-               touchPressOn: "pointerup",
-               children: [(0, WZ.jsx)(uZ.d, {
-                 name: "door-open"
-               }), " ", pZ(`${SZ}leave`)]
-             }), (0, WZ.jsx)(zZ.d, {
-               onClick: GZ,
-               disabled: !IZ,
-               touchPressOn: "pointerup",
-               children: pZ("sessionBasedGame:stayInLobby")
-             }), (0, WZ.jsxs)(zZ.k, {
-               className: "BedwarsResultsPlayAgain",
-               onClick: yZ,
- ... (8 more removed lines; see GitHub link above)
+             className: "Smp2RewardText",
+             children: [(0, th.jsx)("strong", {
+               children: Bh.reward.title
+             }), (0, th.jsx)("span", {
+               children: Bh.reward.text
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1813-L1814` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L207-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L207-L208) · [Before (L1813-L1814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1813-L1814)

```diff
-         })
-       })
+         }, Bh.reward.id)]
+       }) : null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1819` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L213) · [Before (L1819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1819)

```diff
-         mvp: [fZ, QZ, aZ, , , sZ, GZ]
+         path: bh
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1821-L1828` → after: `L215-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L215-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L215-L220) · [Before (L1821-L1828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1821-L1828)

```diff
-       const {
-         t: pZ
-       } = (0, hZ.J)(), yZ = (0, nZ.q)();
-       return (0, WZ.jsxs)(BZ.d, {
-         level: 3,
-         surface: "panel",
-         className: "BedwarsResultsMvp",
-         style: (0, AZ.q)(aZ),
+       const Bh = bh.steps[bh.step],
+         xh = (0, Oh.k)(Bh);
+       return (0, th.jsxs)(oh.c, {
+         level: 2,
+         surface: "hud",
+         className: "Smp2PathCard",
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1830-L1841` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L222-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L222-L223) · [Before (L1830-L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1830-L1841)

```diff
-           className: "BedwarsResultsCrown",
-           children: (0, WZ.jsx)(uZ.d, {
-             name: "crown"
-           })
-         }), (0, WZ.jsx)("div", {
-           className: "BedwarsResultsMvpHead",
-           children: (0, WZ.jsx)(nZ.c, {
-             playerId: fZ
-           })
-         }), (0, WZ.jsx)("div", {
-           className: "BedwarsResultsMvpLabel SmallTextBold",
-           children: pZ(`${SZ}mvp`)
+           className: "Smp2PathTitle",
+           children: bh.title
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L1843-L1916` → after: `L225-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L225-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/231.js#L225-L250) · [Before (L1843-L1916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/231.js#L1843-L1916)

```diff
-           className: "BedwarsResultsMvpName SmallTextBold",
-           children: yZ(QZ)
-         }), (0, WZ.jsx)("div", {
-           className: "BedwarsResultsMvpStats SmallTextBold",
-           children: pZ(`${SZ}mvpStats`, {
-             finalKills: String(sZ),
-             beds: String(GZ)
-           })
-         })]
-       })
-     }
- 
-     function wf(ZZ) {
-       let {
-         entry: [fZ, QZ],
-         mine: aZ
- ... (58 more removed lines; see GitHub link above)
+           className: "Smp2PathSegments",
+           "aria-hidden": "true",
+           children: bh.steps.map(((hh, Bh) => (0, th.jsx)("span", {
+             className: kh()("Smp2PathSegment", {
+               Filled: Bh < bh.step,
+               Current: Bh === bh.step
+             })
+           }, hh.key)))
+         }), (0, th.jsxs)("div", {
+           className: "Smp2PathStep",
+           children: [(0, th.jsx)(oh.c, {
+             level: 2,
+             surface: "tint",
+             className: "Smp2PathStepIcon",
+             children: (0, th.jsx)(nh.e, {
+               itemName: Bh.icon,
+ ... (10 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/232.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/232.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/232.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/232.js#L4)

```diff
-   13593: (ZZ, fZ, QZ) => {
+   13501: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/232.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/232.js#L6-L7)

```diff
-       b: () => GZ,
-       d: () => yZ
+       c: () => Oh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L9-L46` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/232.js#L8-L10) · [Before (L9-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/232.js#L9-L46)

```diff
-     var aZ = QZ(904),
-       sZ = QZ(2206);
-     class GZ {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(ZZ) || this.marks.set(ZZ, fZ)
-       }
-       markAnswer(ZZ, fZ) {
-         this.mark("ahead" === ZZ ? "phase_ahead_answered" : "phase_own_answered", fZ.at);
-         const QZ = "ahead" === ZZ ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === fZ.askedAt || this.asks.has(QZ) || this.asks.set(QZ, {
-           sentAtMs: fZ.askedAt,
-           readAtMs: fZ.at
- ... (22 more removed lines; see GitHub link above)
+     var xh = Bh(13504),
+       Vh = Bh(419),
+       kh = Bh(810);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L49` → after: `L13-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L13-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/232.js#L13-L22) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/232.js#L49)

```diff
-       pZ.mark(ZZ)
+       var bh, Bh;
+       if ((0, Vh.K)(hh)) return !0;
+       const Oh = null !== (bh = null === (Bh = kh.siteUsedData[kh.siteUsed]) || void 0 === Bh ? void 0 : Bh.adConfig.showRewardedAds) && void 0 !== bh && bh;
+       for (const Vh in hh) {
+         const bh = hh[Vh];
+         if (null !== bh && void 0 !== bh && bh.items)
+           for (const hh in bh.items)
+             if ((0, xh.i)(bh.items[hh], Oh)) return !1
+       }
+       return !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L52` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/232.js#L25) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/232.js#L52)

```diff
-   13584: (ZZ, fZ, QZ) => {
+   65944: (hh, bh, Bh) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L54-L57` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L27-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/232.js#L27-L29) · [Before (L54-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/232.js#L54-L57)

```diff
-       importClientLoad: () => KZ,
-       loadWasmPlay: () => oZ,
-       loadWasmPlayAhead: () => nZ,
-       loadWasmPreviews: () => JZ
+       getClientGameLeaderboardKey: () => xh.x,
+       getClientGameMapKey: () => xh.z,
+       shopIsEmpty: () => Vh.c
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L59-L71` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L31-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/232.js#L31-L36) · [Before (L59-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/232.js#L59-L71)

```diff
-     var aZ = QZ(6557),
-       sZ = QZ(3301),
-       GZ = QZ(3064),
-       pZ = QZ(7627),
-       yZ = QZ(5619),
-       rZ = QZ(7665),
-       NZ = QZ(13593),
-       gZ = QZ(6349),
-       IZ = QZ(23);
-     let CZ = null;
- 
-     function KZ() {
-       return Promise.all([QZ.e(105), QZ.e(121), QZ.e(304), QZ.e(151), QZ.e(171), QZ.e(122), QZ.e(312), QZ.e(313), QZ.e(204), QZ.e(311), QZ.e(83)]).then((() => QZ(44548)))
+     var xh = Bh(4905),
+       Vh = Bh(13501)
+   },
+   13504: (hh, bh, Bh) => {
+     function xh(hh, bh) {
+       return !hh.hidden && (bh || !hh.isRewardedAd)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L74-L75` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/232.js#L39-L40) · [Before (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/232.js#L74-L75)

```diff
-     function vZ() {
-       return Promise.all([QZ.e(102), QZ.e(105), QZ.e(121), QZ.e(165), QZ.e(304), QZ.e(151), QZ.e(171), QZ.e(122), QZ.e(312), QZ.e(313), QZ.e(308), QZ.e(288), QZ.e(204), QZ.e(346), QZ.e(332), QZ.e(307), QZ.e(319), QZ.e(311), QZ.e(125), QZ.e(90)]).then((() => QZ(44599)))
+     function Vh(hh) {
+       return "object" === typeof hh ? hh.option : hh
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L78-L89` → after: `L43-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L43-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/232.js#L43-L50) · [Before (L78-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/232.js#L78-L89)

```diff
-     function uZ() {
-       Promise.all([QZ.e(101), QZ.e(103), QZ.e(102), QZ.e(104), QZ.e(100), QZ.e(121), QZ.e(344), QZ.e(345), QZ.e(308), QZ.e(110), QZ.e(332), QZ.e(123), QZ.e(303), QZ.e(125), QZ.e(64)]).then((() => QZ(44851))).catch((() => {}))
-     }
-     let qZ = null,
-       zZ = !1;
- 
-     function hZ() {
-       QZ.e(348).then((() => QZ(44908))).then((ZZ => {
-         ZZ.loadIconPack()
-       }), (ZZ => {
-         console.warn("[bloxd-wasm-client] the packed icon files did not load", ZZ)
-       }))
+     function kh(hh, bh) {
+       var Bh;
+       if ("dropdown" === (null === (Bh = hh.userInput) || void 0 === Bh ? void 0 : Bh.type) && "object" === typeof hh.userInput.dropdownOptions[0]) {
+         for (const Bh of hh.userInput.dropdownOptions)
+           if (Vh(Bh) === bh) return "object" === typeof Bh ? Bh.cost : hh.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", hh, "input:", bh)
+       }
+       return hh.cost
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L92-L113` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L53-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/232.js#L53-L56) · [Before (L92-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/232.js#L92-L113)

```diff
-     function oZ() {
-       return pZ.c.cancelDownloadForJoin(), (0, yZ.c)(), (0, sZ.f)(), (0, rZ.f)(), (0, GZ.o)(), qZ = null, (0, gZ.m)() && (0, GZ.B)(hZ), (0, gZ.k)() && (zZ || (zZ = !0, IZ.l.subscribe("gameJoined", (() => {
-         qZ = null
-       })), IZ.l.subscribe("gamePlayable", (() => {
-         qZ = performance.now()
-       }))), QZ.e(53).then((() => QZ(44911))).then((ZZ => {
-         let {
-           startJsHeapCutReport: fZ
-         } = ZZ;
-         fZ(qZ)
-       })).catch((ZZ => {
-         console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", ZZ)
-       }))), uZ(), KZ().then((ZZ => {
-         let {
-           startJoinLoad: fZ
-         } = ZZ;
- ... (6 more removed lines; see GitHub link above)
+     function Oh(hh, bh, Bh) {
+       var xh;
+       const Vh = null !== (xh = Bh.excludedPlayers) && void 0 !== xh ? xh : [bh];
+       return hh.filter((hh => !Vh.includes(hh)))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L115-L126` → after: `L58-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L58-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/232.js#L58-L63) · [Before (L115-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/232.js#L115-L126)

```diff
- 
-     function nZ() {
-       return uZ(), QZ.e(160).then((() => QZ(44920))).catch((() => {})), vZ().then((() => {
-         (0, NZ.d)("phase_chunk")
-       }))
-     }
- 
-     function JZ() {
-       return vZ().then((ZZ => {
-         ZZ.startWasmPreviews(), ZZ.prefetchWasmPreviews()
-       }))
-     }
+     Bh.d(bh, {
+       c: () => kh,
+       f: () => Vh,
+       h: () => Oh,
+       i: () => xh
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/233.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/233.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925)

#### 1. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L2)

```diff
- export const ids = [232, 233];
+ export const ids = [233];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L4)

```diff
-   13593: (ZZ, fZ, QZ) => {
+   39982: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L6-L8) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L6-L7)

```diff
-       b: () => GZ,
-       d: () => yZ
+       e: () => Ch,
+       i: () => Yh,
+       m: () => ih
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L9-L24` → after: `L10-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L10-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L10-L85) · [Before (L9-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L9-L24)

```diff
-     var aZ = QZ(904),
-       sZ = QZ(2206);
-     class GZ {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(ZZ) || this.marks.set(ZZ, fZ)
-       }
-       markAnswer(ZZ, fZ) {
-         this.mark("ahead" === ZZ ? "phase_ahead_answered" : "phase_own_answered", fZ.at);
-         const QZ = "ahead" === ZZ ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === fZ.askedAt || this.asks.has(QZ) || this.asks.set(QZ, {
-           sentAtMs: fZ.askedAt,
-           readAtMs: fZ.at
+     var xh = Bh(52),
+       Vh = Bh(429),
+       kh = Bh(4869),
+       Oh = Bh(1546),
+       vh = Bh(1924),
+       Zh = Bh(1835),
+       Rh = Bh(1467),
+       nh = Bh(19),
+       oh = Bh(1342),
+       Wh = Bh(39988),
+       Th = Bh(10680),
+       Hh = Bh(39993);
+     const th = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
+ 
+     function fh(hh, bh) {
+       const Bh = 0 === hh.kills ? null : bh(1 === hh.kills && hh.finalKill ? "postMatch:potgFinalKill" : th[Math.min(hh.kills, th.length - 1)]);
+ ... (60 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L26-L44` → after: `L87-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L87-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L87-L92) · [Before (L26-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L26-L44)

```diff
-       }
-       arrivals() {
-         return aZ.lb.flatMap((ZZ => {
-           const fZ = this.asks.get(ZZ),
-             QZ = void 0 === fZ ? void 0 : (0, sZ.g)(fZ.sentAtMs, fZ.readAtMs);
-           return void 0 === QZ ? [] : [
-             [ZZ, QZ]
-           ]
-         }))
-       }
-       marked() {
-         return aZ.lb.flatMap((ZZ => {
-           var fZ;
-           const QZ = null !== (fZ = this.marks.get(ZZ)) && void 0 !== fZ ? fZ : pZ.marks.get(ZZ);
-           return void 0 === QZ ? [] : [
-             [ZZ, QZ]
- ... (3 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function ih() {
+       const hh = (0, kh.h)("matchReplay");
+       return null !== hh && (0, Th.e)(hh.key) ? null : hh
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L49` → after: `L96-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L96-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L96-L136) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L49)

```diff
-       pZ.mark(ZZ)
+       let {
+         offer: bh,
+         close: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, Rh.D)();
+       return (0, Kh.jsxs)(Oh.c, {
+         level: 2,
+         surface: "hud",
+         className: "MatchReplayCard",
+         children: [null !== bh.play && (0, Kh.jsxs)("div", {
+           className: "MatchReplayCardText",
+           children: [(0, Kh.jsx)("div", {
+             className: "MatchReplayCardTitle SmallTextBold",
+             children: xh("postMatch:playOfTheGame", {
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L52` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L139) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L52)

```diff
-   13604: (ZZ, fZ, QZ) => {
+   39995: (hh, bh, Bh) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L55-L58` → after: `L142-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L142-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L142-L146) · [Before (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L55-L58)

```diff
-       f: () => GZ,
-       i: () => yZ,
-       m: () => pZ,
-       o: () => rZ
+       e: () => Xh,
+       h: () => Zh,
+       k: () => nh,
+       o: () => Wh,
+       p: () => th
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L60-L61` → after: `L148-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L148-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L148-L152) · [Before (L60-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L60-L61)

```diff
-     let aZ = null,
-       sZ = 0;
+     var xh = Bh(52),
+       Vh = Bh(1587),
+       kh = Bh(19);
+     let Oh = !1;
+     const vh = new Vh.b;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L63-L64` → after: `L154-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L154-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L154-L156) · [Before (L63-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L63-L64)

```diff
-     function GZ(ZZ, fZ) {
-       return `${fZ}\n${null!==ZZ&&void 0!==ZZ?ZZ:""}`
+     function Zh() {
+       const [hh, bh] = (0, xh.useState)(Oh);
+       return (0, xh.useEffect)((() => (bh(Oh), vh.add(bh))), []), hh
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L68` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L161) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L68)

```diff
-       null === ZZ && sZ++, aZ = ZZ
+       return mh(hh + Rh)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L71-L72` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L165-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L165-L166) · [Before (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L71-L72)

```diff
-     function yZ() {
-       return sZ
+     function Wh(hh) {
+       return mh(hh + oh)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L76-L77` → after: `L172-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L172-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L172-L176) · [Before (L76-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L76-L77)

```diff
-       const fZ = aZ;
-       return aZ = null, null !== fZ && fZ.key === ZZ ? fZ.settled : null
+       (0, xh.useEffect)((() => {
+         if (hh) return Kh(Th + 1, Hh), () => {
+           Kh(Th - 1, Hh)
+         }
+       }), [hh])
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L80-L87` → after: `L179-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L179-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L179-L188) · [Before (L80-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L80-L87)

```diff
-     function NZ(ZZ, fZ, QZ, aZ) {
-       let sZ = !1;
-       const GZ = () => {
-         null !== fZ && !sZ && aZ() && (sZ = !0, fZ())
-       };
-       null !== fZ && setTimeout(GZ, 0), ZZ.then((ZZ => {
-         GZ(), QZ(ZZ)
-       }))
+     function fh(hh) {
+       (0, xh.useEffect)((() => {
+         if (hh) return kh.d.set({
+           isChatFoldedByPostMatch: !0
+         }), () => {
+           kh.d.set({
+             isChatFoldedByPostMatch: !1
+           })
+         }
+       }), [hh])
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L108-L109` → after: `L191-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L191-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L191-L196) · [Before (L108-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L108-L109)

```diff
-     function KZ() {
-       return Promise.all([QZ.e(105), QZ.e(121), QZ.e(304), QZ.e(151), QZ.e(171), QZ.e(122), QZ.e(312), QZ.e(313), QZ.e(204), QZ.e(311), QZ.e(83)]).then((() => QZ(44548)))
+     function Xh(hh) {
+       (0, xh.useEffect)((() => {
+         if (hh) return Kh(Th, Hh + 1), () => {
+           Kh(Th, Hh - 1)
+         }
+       }), [hh])
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L112-L113` → after: `L199-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L199-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L199-L206) · [Before (L112-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L112-L113)

```diff
-     function vZ() {
-       return Promise.all([QZ.e(102), QZ.e(105), QZ.e(121), QZ.e(165), QZ.e(304), QZ.e(151), QZ.e(171), QZ.e(122), QZ.e(312), QZ.e(313), QZ.e(308), QZ.e(288), QZ.e(204), QZ.e(346), QZ.e(332), QZ.e(307), QZ.e(319), QZ.e(311), QZ.e(125), QZ.e(90)]).then((() => QZ(44599)))
+     function Kh(hh, bh) {
+       Th = hh, Hh = bh, kh.d.set({
+         isUiHiddenByPostMatch: hh > 0
+       });
+       const Bh = hh + bh > 0;
+       Bh !== Oh && (Oh = Bh, vh.forEach((hh => {
+         hh(Bh)
+       })))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L116-L117` → after: `L209-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L209-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L209-L220) · [Before (L116-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L116-L117)

```diff
-     function uZ() {
-       Promise.all([QZ.e(101), QZ.e(103), QZ.e(102), QZ.e(104), QZ.e(100), QZ.e(121), QZ.e(344), QZ.e(345), QZ.e(308), QZ.e(110), QZ.e(332), QZ.e(123), QZ.e(303), QZ.e(125), QZ.e(64)]).then((() => QZ(44851))).catch((() => {}))
+     function mh(hh) {
+       const [bh, Bh] = (0, xh.useState)(null);
+       return (0, xh.useEffect)((() => {
+         const bh = hh - performance.now();
+         if (bh <= 0) return void Bh(hh);
+         const xh = window.setTimeout((() => {
+           Bh(hh)
+         }), bh);
+         return () => {
+           window.clearTimeout(xh)
+         }
+       }), [hh]), bh === hh || performance.now() >= hh
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L119-L120` → after: `L222-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L222-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L222-L231) · [Before (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L119-L120)

```diff
-     let qZ = null,
-       zZ = !1;
+   },
+   39993: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => kh,
+       e: () => vh,
+       f: () => Oh
+     });
+     var xh = Bh(1804),
+       Vh = Bh(10688);
+     const kh = "Failed to load recording";
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L122-L127` → after: `L233-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L233-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L233-L239) · [Before (L122-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L122-L127)

```diff
-     function hZ() {
-       QZ.e(348).then((() => QZ(44908))).then((ZZ => {
-         ZZ.loadIconPack()
-       }), (ZZ => {
-         console.warn("[bloxd-wasm-client] the packed icon files did not load", ZZ)
-       }))
+     function Oh(hh, bh, Bh) {
+       var kh;
+       console.error(bh), xh.NotificationProvider.showAlertPopup({
+         title: hh,
+         subtitle: null !== (kh = (0, Vh.l)(bh)) && void 0 !== kh ? kh : Bh,
+         confirmText: "OK"
+       })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L130-L151` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L242-L243) · [Before (L130-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L130-L151)

```diff
-     function oZ() {
-       return pZ.c.cancelDownloadForJoin(), (0, yZ.c)(), (0, sZ.f)(), (0, rZ.f)(), (0, GZ.o)(), qZ = null, (0, gZ.m)() && (0, GZ.B)(hZ), (0, gZ.k)() && (zZ || (zZ = !0, IZ.l.subscribe("gameJoined", (() => {
-         qZ = null
-       })), IZ.l.subscribe("gamePlayable", (() => {
-         qZ = performance.now()
-       }))), QZ.e(53).then((() => QZ(44911))).then((ZZ => {
-         let {
-           startJsHeapCutReport: fZ
-         } = ZZ;
-         fZ(qZ)
-       })).catch((ZZ => {
-         console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", ZZ)
-       }))), uZ(), KZ().then((ZZ => {
-         let {
-           startJoinLoad: fZ
-         } = ZZ;
- ... (6 more removed lines; see GitHub link above)
+     function vh(hh) {
+       Oh(kh, hh, Vh.d.cantOpen.text)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L155-L157` → after: `L254-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L254-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L254-L274) · [Before (L155-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L155-L157)

```diff
-       return uZ(), QZ.e(160).then((() => QZ(44920))).catch((() => {})), vZ().then((() => {
-         (0, NZ.d)("phase_chunk")
-       }))
+       const hh = (0, Vh.i)(),
+         bh = (0, xh.j)("replay", (hh => null !== hh));
+       return hh || bh
+     }
+   },
+   42886: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
+     });
+     var xh = Bh(52),
+       Vh = Bh(13467),
+       kh = Bh(2706);
+ 
+     function Oh(hh) {
+       (0, kh.e)("shotDamageToShow", hh);
+       const bh = (0, xh.useRef)(hh);
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L161-L163` → after: `L288-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L288-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L288-L297) · [Before (L161-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L161-L163)

```diff
-       return vZ().then((ZZ => {
-         ZZ.startWasmPreviews(), ZZ.prefetchWasmPreviews()
-       }))
+       const hh = (0, vh.useNavigatePreserveSearch)(),
+         {
+           gameNameWithVariation: bh,
+           review: Bh
+         } = (0, kh.m)("connectedGame");
+       return () => {
+         Bh ? (0, vh.navigateToHomePage)() : (0, Oh.bb)((() => {
+           (0, Vh.l)("inGameReplay"), hh((0, xh.d)(bh))
+         }), "video_start")
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L166` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L300) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L166)

```diff
-   13601: (ZZ, fZ, QZ) => {
+   13616: (hh, bh, Bh) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L171-L176` → after: `L304-L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L304-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L304-L355) · [Before (L171-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L171-L176)

```diff
-     var aZ = QZ(459),
-       sZ = QZ(2379),
-       GZ = QZ(6675),
-       pZ = QZ(7143),
-       yZ = QZ(2325);
-     const rZ = new WeakSet;
+     var xh = Bh(19),
+       Vh = Bh(3046),
+       kh = Bh(1804),
+       Oh = Bh(1851),
+       vh = Bh(7191);
+     const Zh = async () => {
+       if ((0, Oh.i)()) {
+         if (!0 !== await kh.NotificationProvider.showPromptPopup({
+             title: "controller:menusLeaveGameTitle",
+             confirmText: "controller:menusLeaveGameLeave",
+             cancelText: "controller:menusLeaveGameStay",
+             tone: "destructive"
+           }).getResult() || "inGame" !== xh.d.get("gameState")) return
+       }
+       const hh = await (0, vh.b)();
+       "stay" !== hh && "inGame" === xh.d.get("gameState") && ("save" === hh && (0, vh.g)(), (0, Vh.f)())
+ ... (36 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L178-L179` → after: `L357-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L357-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L357-L367) · [Before (L178-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L178-L179)

```diff
-     function NZ(ZZ) {
-       return !0 !== ZZ.GZ && !(0, yZ.d)(ZZ.error)
+     function dh(hh, bh) {
+       return hh(ph["player" === bh ? "other" : bh])
+     }
+ 
+     function Ih(hh, bh) {
+       const [, Bh, xh, Vh, kh] = bh;
+       return "spectated" === Bh ? "" === Vh ? hh(`${Lh}matchOver`) : hh(`${Lh}teamWins`, {
+         team: (0, Yh.o)(hh, Vh)
+       }) : "win" === Bh ? hh(`${Lh}victory`) : 0 === xh || kh.length <= 2 ? hh(`${Lh}defeat`) : hh(`${Lh}placeTitle`, {
+         place: String(xh)
+       })
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L183` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L371-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L371-L372) · [Before (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L183)

```diff
-       const fZ = ZZ.asError(),
+       var bh;
+       const Bh = null === (bh = (0, ih.e)(hh, "hud").wire) || void 0 === bh ? void 0 : bh[0],
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L185-L190` → after: `L374-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L374-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L374-L426) · [Before (L185-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L185-L190)

```diff
-           debugResult: QZ
-         } = fZ;
-       if (rZ.has(QZ) || !NZ(QZ)) return;
-       rZ.add(QZ), console.log("Failed to join lobby:", fZ.message);
-       const yZ = "timedOut" === QZ.gameServerUnreachable;
-       (0, sZ.reportClientError)("matchmake_failed", fZ.message, yZ ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : aZ.n[fZ.code]);
+           wire: xh,
+           lobbyAt: Vh
+         } = (0, ih.e)(hh, "roundEnd"),
+         kh = (0, Ch.i)(Vh) > 0;
+       return "ended" === Bh && "roundEnd" === xh[0] && "spectated" !== xh[1] && kh ? xh : null
+     }
+ 
+     function Sh(hh) {
+       let {
+         result: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Kh.D)(), xh = bh[3];
+       return (0, Qh.jsxs)("div", {
+         className: Zh()("BedwarsResultHeading", {
+ ... (37 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L192` → after: `L428-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L428-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L428-L485) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L192)

```diff
-         error: gZ
+         t: Vh
+       } = (0, Kh.D)(), Oh = (0, ih.e)(Bh, "leaderboard"), vh = (0, ih.e)(Bh, "spectators"), nh = (0, wh.o)(), [, oh = "", Hh = "", fh = "", , lh = []] = null !== (bh = (0, ih.e)(Bh, "hud").wire) && void 0 !== bh ? bh : [], Ch = lh.filter((hh => hh[3] > 0)), ph = (0, Yh.E)(Ch, fh) … [truncated]
+       return (0, Qh.jsx)(mh.g, {
+         titleId: "bedwarsBoardTitle",
+         title: Vh(`${Lh}${xh}`),
+         className: Zh()("BedwarsBoard", {
+           BedwarsBoardCols3: Fh(lh.length)
+         }),
+         leading: (0, Qh.jsxs)(Xh.R, {
+           className: "BedwarsBoardLeave",
+           onClick: () => {
+             (0, Th.d)()
+           },
+           children: [(0, Qh.jsx)(th.b, {
+             name: "arrow-left"
+           }), " ", Vh(`${Lh}leave`)]
+ ... (42 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L194-L196` → after: `L487-L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L487-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L487-L690) · [Before (L194-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L194-L196)

```diff
-       if (gZ instanceof GZ.k && "default" !== gZ.packSource) {
-         const ZZ = (0, pZ.g)("js", "game" === gZ.packSource ? "game" : "page", (0, pZ.h)(gZ));
-         (0, sZ.reportClientError)("texture_pack", gZ, ZZ)
+       const {
+         t: vh
+       } = (0, Kh.D)(), Rh = (0, wh.o)(), nh = (0, wh.j)(), oh = (0, Hh.m)("lobbyLeaderboardRows"), Wh = (0, Hh.m)("players"), Th = [{
+         key: "name",
+         header: (0, Qh.jsxs)("span", {
+           className: "MatchBoardTeam",
+           children: [(0, Qh.jsxs)("span", {
+             className: "BedwarsBoardTeamName",
+             children: [(0, Qh.jsx)(ah, {
+               team: bh,
+               gone: "gone" === Bh
+             }), (0, Yh.o)(vh, bh), kh && (0, Qh.jsxs)("span", {
+               className: "MatchBoardYou",
+               children: [" \xb7 ", vh(`${Lh}you`)]
+             })]
+           }), (0, Qh.jsxs)("span", {
+ ... (188 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L199-L211` → after: `L693-L963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L693-L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L693-L963) · [Before (L199-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L199-L211)

```diff
-   },
-   13607: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => CZ,
-       g: () => rZ,
-       i: () => NZ,
-       l: () => IZ,
-       p: () => KZ
-     });
-     var aZ = QZ(459),
-       sZ = QZ(1552),
-       GZ = QZ(2374);
-     const pZ = 5e3;
+     var eh = Bh(66096),
+       Gh = Bh(66100),
+       yh = Bh(66119);
+ 
+     function Ph(hh) {
+       let {
+         store: bh,
+         votes: Bh,
+         mode: xh
+       } = hh;
+       const Vh = (0, ih.e)(bh, "lobby");
+       if ("lobby" !== Vh.wire[0]) return null;
+       const kh = Vh.wire;
+       return (0, Qh.jsx)(eh.c, {
+         status: (0, Qh.jsx)(rh, {
+           wire: kh,
+ ... (255 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L214` → after: `L966-L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L966-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L966-L1130) · [Before (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L214)

```diff
-       return ZZ.code !== aZ.n.REQUEST_TO_MATCHMAKING || !0 === ZZ.debugResult.GZ ? null : void 0 !== ZZ.debugResult.error ? (0, GZ.b)(ZZ.debugResult.error) ? "unreachable" : null : ZZ.message === aZ.o || ZZ.message === aZ.k ? "noServer" : null
+       let {
+         phase: bh,
+         endsAt: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, Kh.D)(), Vh = (0, Ch.i)(Bh), kh = (0, Yh.A)(bh);
+       return (0, Qh.jsxs)(uh.c, {
+         level: 3,
+         surface: "hud",
+         className: Zh()("BedwarsPhaseChip SmallTextBold", {
+           Red: "bedsGone" === bh,
+           Pulse: Vh <= 10
+         }),
+         children: [null !== kh && (0, Qh.jsx)("span", {
+           className: "BedwarsPhaseItem",
+ ... (149 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L218-L222` → after: `L1263-L1711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R1263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L1263-L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L1263-L1711) · [Before (L218-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L218-L222)

```diff
-       return sZ.d.errorWithCode(ZZ, aZ.n.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== fZ && Number.isFinite(fZ) ? {
-           retryAfterMs: fZ
-         } : {}
+       var Bh, Vh;
+       const {
+         t: kh
+       } = (0, Kh.D)(), Oh = (0, wh.o)(), vh = (0, wh.j)(), [Zh, Rh] = (0, xh.useState)(pb), nh = (0, xh.useRef)(0), oh = (0, xh.useRef)(0);
+       (0, xh.useEffect)((() => {
+         if (bh) return () => {
+           oh.current = performance.now()
+         }
+       }), [bh]);
+       const [, Wh] = (0, xh.useReducer)((hh => hh + 1), 0), [Th, th] = (0, xh.useState)(new Map), [fh, Xh] = (0, xh.useState)(null), [mh, lh] = (0, xh.useState)(null), Ch = (0, xh.useRef)(null);
+       Ch.current ??= Sb(hh.get("hud"));
+       const ih = hh => {
+         const bh = performance.now();
+         Rh((Bh => function(hh, bh) {
+           return {
+             ...hh,
+ ... (433 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L227-L229` → after: `L1723-L1748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R1723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L1723-L1748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L1723-L1748) · [Before (L227-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L227-L229)

```diff
-       return sZ.d.errorWithCode(String(ZZ), aZ.n.REQUEST_TO_MATCHMAKING, {
-         error: ZZ,
-         severity: "medium"
+       var bh;
+       let {
+         store: Bh
+       } = hh;
+       const Vh = (0, ih.e)(Bh, "roundEnd"),
+         [kh, , , Oh = ""] = null !== (bh = (0, ih.e)(Bh, "hud").wire) && void 0 !== bh ? bh : [],
+         vh = (0, Hh.m)("localPlayerAlive"),
+         Zh = (0, Ch.i)(Vh.lobbyAt),
+         Rh = (0, wh.k)(),
+         [nh, oh] = (0, xh.useState)(0),
+         {
+           isUiHidden: Wh
+         } = (0, Mh.m)(["isUiHidden"]),
+         Th = !1 === (0, jb.k)(),
+         th = "roundEnd" === Vh.wire[0] && "ended" === kh && vh && Zh > 0 && !Rh && nh !== Vh.lobbyAt && !Wh && Th;
+       return (0, gb.p)(th), (0, Qh.jsx)(Gb.b, {
+ ... (10 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L235` → after: `L1753-L1840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R1753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L1753-L1840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L1753-L1840) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L235)

```diff
-       gZ.add(ZZ)
+       let {
+         wire: bh,
+         myTeam: Bh,
+         secondsLeft: Vh,
+         close: kh
+       } = hh;
+       const {
+         t: Oh
+       } = (0, Kh.D)(), vh = (0, eb.d)(), Rh = (0, Db.m)(), [nh] = (0, xh.useState)((() => performance.now())), oh = (0, gb.k)(nh), [, Wh, , Th, Hh, fh, mh, lh, Ch, ih] = bh;
+       return (0, Qh.jsx)(yb.c, {
+         close: kh,
+         togglePointerLock: !1,
+         closeOnPressBackground: !1,
+         className: "BedwarsResultsScreen MatchResultsScreen",
+         children: (0, Qh.jsxs)("section", {
+           className: Zh()("BedwarsResults", "win" === Wh ? "Won" : "Lost"),
+ ... (72 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L238-L239` → after: `L1947-L1948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R1947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L1947-L1948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L1947-L1948) · [Before (L238-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L238-L239)

```diff
-       constructor(ZZ, fZ) {
-         this.joinSignal = ZZ, this.onWaiting = fZ, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, gZ.has(ZZ) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
+       constructor(hh) {
+         this.mode = hh, this.store = new jh, this.votes = null, this.unregisterUi = null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L241` → after: `L1950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R1950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L1950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L1950) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L241)

```diff
-       async waitToAskAgain(ZZ) {
+       open(hh) {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L243-L265` → after: `L1952-L2002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R1952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L1952-L2002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L1952-L2002) · [Before (L243-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L243-L265)

```diff
-         if (this.joinSignal.aborted) return "left";
-         const QZ = function(ZZ, fZ) {
-             let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-             const aZ = Math.min(Math.max(ZZ * 2 ** fZ, 2e3), 15e3);
-             return Math.round(aZ * (.75 + .5 * QZ()))
-           }(ZZ, null === fZ ? this.restartWaits : this.transientWaits),
-           aZ = performance.now();
-         let sZ;
-         return null === fZ ? (this.deadline ??= aZ + 18e4, sZ = this.deadline) : (this.transientDeadline ??= fZ + 6e4, sZ = this.transientDeadline), aZ + QZ > sZ ? "over" : (null === fZ ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, a … [truncated]
-           function(ZZ, fZ) {
-             if (fZ.aborted) return Promise.resolve(!1);
-             return new Promise((QZ => {
-               const aZ = () => {
-                   clearTimeout(sZ), QZ(!1)
-                 },
-                 sZ = setTimeout((() => {
- ... (7 more removed lines; see GitHub link above)
+         document.body.classList.add(hB);
+         const Bh = (0, Oh.f)(hh);
+         this.votes = Bh, this.unregisterUi = (0, kh.U)((0, xh.createElement)(xh.Fragment, null, (0, xh.createElement)(ub, {
+           store: this.store,
+           votes: Bh,
+           mode: this.mode
+         }), bh), {
+           content: (0, xh.createElement)(Nh, {
+             store: this.store,
+             titleKey: this.mode.boardTitleKey
+           })
+         })
+       }
+       close() {
+         var hh, bh;
+         document.body.classList.remove(hB), null === (hh = this.unregisterUi) || void 0 === hh || hh.call(this), this.unregisterUi = null, null === (bh = this.votes) || void 0 === bh || bh.dispose(), this.votes = null
+ ... (35 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L267-L268` → after: `L2004-L2049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R2004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L2004-L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L2004-L2049) · [Before (L267-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L267-L268)

```diff
-       placed() {
-         this.shownWaiting && this.onWaiting(!1)
+     }
+ 
+     function vh(hh) {
+       return `${(0,xh.E)(hh)} Bed`
+     }
+ 
+     function Zh(hh) {
+       const bh = /^_?(\w+) Bed$/.exec(hh);
+       return bh ? (0, xh.w)(bh[1]) : null
+     }
+ 
+     function Rh(hh, bh) {
+       return hh(`${Vh}team_${bh}`)
+     }
+ 
+     function nh(hh, bh) {
+ ... (30 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L271-L274` → after: `L2052-L2081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R2052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L2052-L2081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L2052-L2081) · [Before (L271-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L271-L274)

```diff
-     async function KZ(ZZ, fZ, QZ) {
-       let aZ = ZZ,
-         GZ = !1;
-       for (;;) {
+ 
+     function Th(hh) {
+       return "slowerRespawns" === hh ? "hourglass" : "shield-halved"
+     }
+     const Hh = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);
+ 
+     function th(hh, bh, Bh) {
+       return Hh.has(bh) ? hh(`${Vh}upgrade_${bh}`, {
+         level: (0, xh.A)(Bh)
+       }) : hh("alarm" === bh && Bh >= 2 ? `${Vh}upgrade_recallAlarm` : `${Vh}upgrade_${bh}`)
+     }
+ 
+     function fh(hh) {
+       return hh.chest ? null : kh.map((bh => {
+         let Bh = 0;
+         for (const Vh of hh.player) {
+ ... (14 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L276-L295` → after: `L2083-L2117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R2083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L2083-L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/233.js#L2083-L2117) · [Before (L276-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/233.js#L276-L295)

```diff
-         if (!aZ.result.isError()) return QZ.placed(), aZ;
-         const ZZ = aZ.result.asError(),
-           {
-             retryAfterMs: NZ,
-             ...gZ
-           } = ZZ.debugResult,
-           IZ = void 0 === NZ ? yZ(ZZ) : null;
-         if (void 0 === NZ && null === IZ) return aZ;
-         const CZ = await QZ.waitToAskAgain(null !== NZ && void 0 !== NZ ? NZ : pZ, null === IZ ? null : null !== (rZ = aZ.askedAt) && void 0 !== rZ ? rZ : aZ.at);
-         if ("left" === CZ) return null;
-         if ("over" === CZ) {
-           if (null !== IZ && !GZ) return aZ;
-           return {
-             result: sZ.d.errorWithCode(ZZ.message, ZZ.code, {
-               ...gZ,
-               serverWaitEnded: !0
- ... (4 more removed lines; see GitHub link above)
+         const kh = hh[bh],
+           Oh = null !== (Vh = null === kh || void 0 === kh ? void 0 : kh.amount) && void 0 !== Vh ? Vh : 0,
+           vh = null === kh || void 0 === kh ? void 0 : kh.inventoryAmount;
+         return [bh, Bh && void 0 !== vh ? Math.max(0, Oh + Bh[xh] - vh) : Oh]
+       })))
+     }
+ 
+     function mh(hh, bh) {
+       const Bh = Xh(bh);
+       return kh.every(((bh, xh) => {
+         var Vh;
+         return (null === (Vh = hh[bh]) || void 0 === Vh ? void 0 : Vh.inventoryAmount) === Bh[xh]
+       }))
+     }
+   },
+   66061: (hh, bh, Bh) => {
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/234.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/234.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89)

#### 1. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L4` → after: `L4-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L4-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/234.js#L4-L52) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/234.js#L4)

```diff
-   13628: (ZZ, fZ, QZ) => {
+   13719: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => kh,
+       d: () => vh
+     });
+     var xh = Bh(886),
+       Vh = Bh(2208);
+     class kh {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(hh) || this.marks.set(hh, bh)
+       }
+       markAnswer(hh, bh) {
+ ... (33 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L6` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L54-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/234.js#L54-L57) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/234.js#L6)

```diff
-       pageBody: () => aZ
+       importClientLoad: () => Th,
+       loadWasmPlay: () => mh,
+       loadWasmPlayAhead: () => wh,
+       loadWasmPreviews: () => lh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L8-L41` → after: `L59-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L59-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/234.js#L59-L125) · [Before (L8-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/234.js#L8-L41)

```diff
-     const aZ = {
-       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
-       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
-       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
-       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
-       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
-       faq: [{
-         question: "What is Bedwars?",
-         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
-       }, {
-         question: "How do you win Bedwars?",
-         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
-       }, {
-         question: "What happens after your bed is destroyed?",
-         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
-       }, {
- ... (18 more removed lines; see GitHub link above)
+     var xh = Bh(6654),
+       Vh = Bh(3607),
+       kh = Bh(3052),
+       Oh = Bh(7672),
+       vh = Bh(5793),
+       Zh = Bh(7696),
+       Rh = Bh(13719),
+       nh = Bh(6408),
+       oh = Bh(23);
+     let Wh = null;
+ 
+     function Th() {
+       return Promise.all([Bh.e(106), Bh.e(122), Bh.e(308), Bh.e(152), Bh.e(172), Bh.e(123), Bh.e(316), Bh.e(305), Bh.e(205), Bh.e(315), Bh.e(84)]).then((() => Bh(44473)))
+     }
+ 
+     function Hh() {
+ ... (51 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/235.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/235.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248)

#### 1. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/235.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/235.js#L2)

```diff
- export const ids = [235];
+ export const ids = [234, 235];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L4` → after: `L4-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L4-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/235.js#L4-L90) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/235.js#L4)

```diff
-   13636: (ZZ, fZ, QZ) => {
+   13719: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => kh,
+       d: () => vh
+     });
+     var xh = Bh(886),
+       Vh = Bh(2208);
+     class kh {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(hh) || this.marks.set(hh, bh)
+       }
+       markAnswer(hh, bh) {
+ ... (71 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L6-L32` → after: `L92-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L92-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/235.js#L92-L298) · [Before (L6-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/235.js#L6-L32)

```diff
-       pageBody: () => aZ
-     });
-     const aZ = {
-       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
-       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
-       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
-       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skywars"],
-       faq: [{
-         question: "What is Bloxd Lucky Bedwars?",
-         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
-       }, {
-         question: "How do you play Lucky Bedwars?",
-         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
-       }, {
-         question: "How is Lucky Bedwars different from normal Bedwars?",
- ... (11 more removed lines; see GitHub link above)
+       importClientLoad: () => Th,
+       loadWasmPlay: () => mh,
+       loadWasmPlayAhead: () => wh,
+       loadWasmPreviews: () => lh
+     });
+     var xh = Bh(6654),
+       Vh = Bh(3607),
+       kh = Bh(3052),
+       Oh = Bh(7672),
+       vh = Bh(5793),
+       Zh = Bh(7696),
+       Rh = Bh(13719),
+       nh = Bh(6408),
+       oh = Bh(23);
+     let Wh = null;
+ 
+ ... (191 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/236.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/236.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/236.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/236.js#L4)

```diff
-   13639: (ZZ, fZ, QZ) => {
+   13765: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/236.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/236.js#L9-L13)

```diff
-       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
-       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
-       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
-       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
+       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
+       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
+       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
+       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
+       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/236.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/236.js#L15-L16)

```diff
-         question: "What is Bloxd Skywars?",
-         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
+         question: "What is Bedwars?",
+         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/236.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/236.js#L18-L19)

```diff
-         question: "How do you win in Skywars?",
-         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
+         question: "How do you win Bedwars?",
+         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/236.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/236.js#L21-L22)

```diff
-         question: "Can I play Skywars in my browser?",
-         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
+         question: "What happens after your bed is destroyed?",
+         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/236.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/236.js#L24-L25)

```diff
-         question: "What are the best Skywars kits?",
-         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
+         question: "What do the Bedwars generators do?",
+         answer: "Your island's generators drop Coal, Iron Bars and Diamond for items and upgrades. The generators in the centre drop Diamond and Moonstone for the most powerful items."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/236.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/236.js#L27-L28)

```diff
-         question: "What do perks do in Bloxd Skywars?",
-         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
+         question: "What modes can I play in Bloxd Bedwars?",
+         answer: "Solos, Duos, Trios, 4v4, 4v4v4v4 and 1v1. There's also a Ranked Bedwars lobby if you want to climb the leaderboards."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/236.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/236.js#L30-L31)

```diff
-         question: "How do I get Gold in Skywars?",
-         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
+         question: "What are match modifiers?",
+         answer: "Some matches add a twist. In Supercharged, every generator starts at Level 2. In Boom, explosives are half price. Weapon Roulette gives you a new random weapon every respawn, and in Specialists you pick a role with special perks."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/236.js#L33-L34) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/236.js#L33-L34)

```diff
-         question: "How many players fit in one Skywars match?",
-         answer: "Up to 12 players fight it out in each free-for-all match."
+         question: "Can I attack my teammates?",
+         answer: "No, you can't attack players on your own team."
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L36-L37` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/236.js#L36-L40) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/236.js#L36-L37)

```diff
-         question: "What does the compass do in Skywars?",
-         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
+         question: "How many Bedwars maps are there?",
+         answer: "Dozens, including Scary Hollow, Wood Factory, Ahoy!, Colosseum and Rooftops."
+       }, {
+         question: "What's the difference between Bedwars and Lucky Bedwars?",
+         answer: "In Bedwars you collect Coal, Iron Bars, Diamond and Moonstone from generators and choose what to buy. Lucky Bedwars hands out gear through Lucky Blocks instead, so no two matches play out the same."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/237.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/237.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/237.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/237.js#L4)

```diff
-   13648: (ZZ, fZ, QZ) => {
+   13768: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/237.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/237.js#L9-L13)

```diff
-       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
-       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
-       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
-       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
-       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
+       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
+       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
+       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
+       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skywars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/237.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/237.js#L15-L16)

```diff
-         question: "What is Lucky Towers?",
-         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
+         question: "What is Bloxd Lucky Bedwars?",
+         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/237.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/237.js#L18-L19)

```diff
-         question: "How do you win in Bloxd Lucky Towers?",
-         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
+         question: "How do you play Lucky Bedwars?",
+         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/237.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/237.js#L21-L22)

```diff
-         question: "How often do you get items in Lucky Towers?",
-         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
+         question: "How is Lucky Bedwars different from normal Bedwars?",
+         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/237.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/237.js#L24-L25)

```diff
-         question: "What items can you get in Lucky Towers?",
-         answer: "Blocks, seedlings, beds, food, potions, weapons, arrows, armour and explosives. There are special items too, like the Bouncy Bomb, Respawn Totem, Floor Creator, SnowDash, Updraft, Steal Ball, Chaos Potion and Moonstone Remote Explosive."
+         question: "What are Clovers in Lucky Bedwars?",
+         answer: "Clovers are the in-game currency. Earn them by opening Lucky Blocks, getting kills, breaking beds, recycling loot and surviving events. Spend them at the Lucky Trader or on team upgrades."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/237.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/237.js#L27-L28)

```diff
-         question: "Which random events can happen in Lucky Towers?",
-         answer: "Chest Drop, Jump Boost, Double Speed, Lava Rise and Bombardment. You'll get an announcement when each one starts."
+         question: "What's inside Evil Lucky Blocks?",
+         answer: "Bad luck! The Bed Trap upgrade puts Evil Lucky Blocks around your bed. Anyone who opens one could get trapped in obsidian, dropped in lava, webbed, poisoned, blinded, chased by guard dogs or sent home."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L30-L34` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/237.js#L30-L31) · [Before (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/237.js#L30-L34)

```diff
-         question: "Which maps are in Lucky Towers?",
-         answer: "The OG, Desert, Icy, Space and Forest. There's also a Spooky map in October and a Holiday map in December and January."
-       }, {
-         question: "How is Lucky Towers different from Lucky Blocks Battlegrounds?",
-         answer: "Lucky Towers is last player standing. Items arrive on their own, and once you're knocked out you spectate. Lucky Blocks Battlegrounds is a kills race in a shared arena where you open Lucky Blocks, and the top player wins when it resets."
+         question: "What are the Lucky Bedwars events?",
+         answer: "Twice a match a random event starts: Blood Moon, Lucky Crown, Masquerade, Simon Says, Lucky Storm or Tiny Titans. You get a 30-second warning, and beds can't be broken while an event runs."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/238.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/238.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/238.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/238.js#L4)

```diff
-   13650: (ZZ, fZ, QZ) => {
+   13775: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/238.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/238.js#L9-L13)

```diff
-       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
-       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
-       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
-       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
-       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
+       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
+       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
+       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
+       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/238.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/238.js#L15-L16)

```diff
-         question: "What is Lucky Blocks Battlegrounds?",
-         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
+         question: "What is Bloxd Skywars?",
+         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/238.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/238.js#L18-L19)

```diff
-         question: "How do you win Lucky Blocks Battlegrounds?",
-         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
+         question: "How do you win in Skywars?",
+         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/238.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/238.js#L21-L22)

```diff
-         question: "How do I get Lucky Blocks?",
-         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
+         question: "Can I play Skywars in my browser?",
+         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/238.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/238.js#L24-L25)

```diff
-         question: "What is the Ultra Lucky Block?",
-         answer: "An extra-special Lucky Block. One shows up in the middle of the arena every 90 seconds for everyone to race for, and you get your own in your base every 5 minutes as well."
+         question: "What are the best Skywars kits?",
+         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/238.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/238.js#L27-L28)

```diff
-         question: "What's inside Bloxd lucky blocks?",
-         answer: "Pretty much anything, from weapons and armour to pets and funny surprises. Weapon Lucky Blocks and Pet Lucky Blocks give you a better chance of a weapon or a pet."
+         question: "What do perks do in Bloxd Skywars?",
+         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/238.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/238.js#L30-L31)

```diff
-         question: "Can other players attack me in my base?",
-         answer: "Nope. Other players can't get into your base, break its blocks or open its chests."
+         question: "How do I get Gold in Skywars?",
+         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L33-L34` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L33-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/238.js#L33-L37) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/238.js#L33-L34)

```diff
-         question: "Do I lose my items when the Lucky Block Battlegrounds arena resets?",
-         answer: "No, your inventory stays with you. Everyone's kills go back to zero for the new round, though."
+         question: "How many players fit in one Skywars match?",
+         answer: "Up to 12 players fight it out in each free-for-all match."
+       }, {
+         question: "What does the compass do in Skywars?",
+         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/239.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/239.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034)

#### 1. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/239.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/239.js#L4)

```diff
-   13655: (ZZ, fZ, QZ) => {
+   13783: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/239.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/239.js#L9-L13)

```diff
-       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
-       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
-       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
-       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
-       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
+       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
+       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
+       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
+       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
+       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/239.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/239.js#L15-L16)

```diff
-         question: "What is Bloxd Survival?",
-         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
+         question: "What is Lucky Towers?",
+         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/239.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/239.js#L18-L19)

```diff
-         question: "How do I protect my base in Bloxd Survival?",
-         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
+         question: "How do you win in Bloxd Lucky Towers?",
+         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/239.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/239.js#L21-L22)

```diff
-         question: "Why did my build disappear?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area. Private lobbies reset only if their owner turns on Enable Spawn Reset."
+         question: "How often do you get items in Lucky Towers?",
+         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/239.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/239.js#L24-L25)

```diff
-         question: "Is stealing and griefing allowed in Bloxd Survival?",
-         answer: "It is. Raiding, stealing and griefing are all part of the game, so protect your chests and only share your base with people you trust."
+         question: "What items can you get in Lucky Towers?",
+         answer: "Blocks, seedlings, beds, food, potions, weapons, arrows, armour and explosives. There are special items too, like the Bouncy Bomb, Respawn Totem, Floor Creator, SnowDash, Updraft, Steal Ball, Chaos Potion and Moonstone Remote Explosive."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/239.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/239.js#L27-L28)

```diff
-         question: "Can I make a private server in Bloxd Survival?",
-         answer: "Yes. You can make a private server for free, invite your friends and use owner commands to run it however you like."
+         question: "Which random events can happen in Lucky Towers?",
+         answer: "Chest Drop, Jump Boost, Double Speed, Lava Rise and Bombardment. You'll get an announcement when each one starts."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/239.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/239.js#L30-L31)

```diff
-         question: "What happens if I log out during a fight?",
-         answer: "Log out with less than 80 health within 8 seconds of being hit by a player and you'll lose your items. Get somewhere safe and heal up before you leave."
+         question: "Which maps are in Lucky Towers?",
+         answer: "The OG, Desert, Icy, Space and Forest. There's also a Spooky map in October and a Holiday map in December and January."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L33-L37` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/239.js#L33-L34) · [Before (L33-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/239.js#L33-L37)

```diff
-         question: "Will my world still be there tomorrow?",
-         answer: "Yes. Survival worlds are persistent and keep running while you're gone. Signing in to an account keeps your progress safe even if your browser data gets cleared."
-       }, {
-         question: "Which Bloxd survival mode should I play?",
-         answer: "Survival is the classic one, with mobs, PvP and raiding. Peaceful is much calmer: no hostile mobs, no PvP and no health bar. Day & Night Survival is all about the day-night cycle and a Days Survived leaderboard. Survival with Guns adds craftable guns and armed mo … [truncated]
+         question: "How is Lucky Towers different from Lucky Blocks Battlegrounds?",
+         answer: "Lucky Towers is last player standing. Items arrive on their own, and once you're knocked out you spectate. Lucky Blocks Battlegrounds is a kills race in a shared arena where you open Lucky Blocks, and the top player wins when it resets."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/240.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/240.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/240.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/240.js#L4)

```diff
-   13659: (ZZ, fZ, QZ) => {
+   13791: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/240.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/240.js#L9-L13)

```diff
-       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
-       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
-       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
-       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
-       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
+       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
+       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
+       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
+       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
+       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/240.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/240.js#L15-L16)

```diff
-         question: "What is Bloxd Peaceful?",
-         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
+         question: "What is Lucky Blocks Battlegrounds?",
+         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/240.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/240.js#L18-L19)

```diff
-         question: "Can you die in Bloxd Peaceful?",
-         answer: "No. There's no health bar, so mobs and other players can't hurt you."
+         question: "How do you win Lucky Blocks Battlegrounds?",
+         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/240.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/240.js#L21-L22)

```diff
-         question: "Is there PvP in Bloxd Peaceful?",
-         answer: "There isn't. Players can't attack each other in Peaceful."
+         question: "How do I get Lucky Blocks?",
+         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/240.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/240.js#L24-L25)

```diff
-         question: "Are there mobs in Bloxd Peaceful?",
-         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
+         question: "What is the Ultra Lucky Block?",
+         answer: "An extra-special Lucky Block. One shows up in the middle of the arena every 90 seconds for everyone to race for, and you get your own in your base every 5 minutes as well."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/240.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/240.js#L27-L28)

```diff
-         question: "What's the difference between Peaceful and Survival in Bloxd?",
-         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
+         question: "What's inside Bloxd lucky blocks?",
+         answer: "Pretty much anything, from weapons and armour to pets and funny surprises. Weapon Lucky Blocks and Pet Lucky Blocks give you a better chance of a weapon or a pet."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/240.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/240.js#L30-L31)

```diff
-         question: "Is Bloxd Peaceful good for beginners?",
-         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
+         question: "Can other players attack me in my base?",
+         answer: "Nope. Other players can't get into your base, break its blocks or open its chests."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L33-L40` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/240.js#L33-L34) · [Before (L33-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/240.js#L33-L40)

```diff
-         question: "Can I play Bloxd Peaceful with friends?",
-         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
-       }, {
-         question: "How do I keep my builds safe in Peaceful?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
-       }, {
-         question: "How do I save my progress in Bloxd Peaceful?",
-         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
+         question: "Do I lose my items when the Lucky Block Battlegrounds arena resets?",
+         answer: "No, your inventory stays with you. Everyone's kills go back to zero for the new round, though."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/241.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/241.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774)

#### 1. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/241.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/241.js#L4)

```diff
-   13661: (ZZ, fZ, QZ) => {
+   13798: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/241.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/241.js#L9-L13)

```diff
-       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
-       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
-       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
-       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
-       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
+       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
+       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
+       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
+       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
+       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/241.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/241.js#L15-L16)

```diff
-         question: "What is Bloxd Day and Night Survival?",
-         answer: "A survival mode on Bloxd.io with a day-night cycle. You build and explore during the day, then use torches to protect your base from the monsters that come out at night."
+         question: "What is Bloxd Survival?",
+         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/241.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/241.js#L18-L19)

```diff
-         question: "How do I stop monsters spawning near my base in Bloxd?",
-         answer: "Torches. Hostile mobs won't spawn near light, so light up your base and the area around it before night falls."
+         question: "How do I protect my base in Bloxd Survival?",
+         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/241.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/241.js#L21-L22)

```diff
-         question: "How do I skip the night in Day & Night Survival?",
-         answer: "Sleep in a bed. By default the night gets skipped once more than half the players are asleep. Private-server owners can change that or turn sleeping off."
+         question: "Why did my build disappear?",
+         answer: "Blocks near spawn reset every few hours, so build outside that area. Private lobbies reset only if their owner turns on Enable Spawn Reset."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/241.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/241.js#L24-L25)

```diff
-         question: "What happens to monsters when the sun comes up?",
-         answer: "Hostile mobs standing in direct sunlight start to burn. Mobs in caves or under cover are safe, so stay alert if you're underground."
+         question: "Is stealing and griefing allowed in Bloxd Survival?",
+         answer: "It is. Raiding, stealing and griefing are all part of the game, so protect your chests and only share your base with people you trust."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/241.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/241.js#L27-L28)

```diff
-         question: "How are Days Survived counted?",
-         answer: "One day is a full cycle of day, dusk, night and dawn. Days Survived is how many days in a row you've stayed alive, and it resets when you die. Days Played keeps going no matter what. You'll see both on the lobby leaderboard."
+         question: "Can I make a private server in Bloxd Survival?",
+         answer: "Yes. You can make a private server for free, invite your friends and use owner commands to run it however you like."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L30-L31` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L30-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/241.js#L30-L37) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/241.js#L30-L31)

```diff
-         question: "Can I change the day and night settings on my own server?",
-         answer: "Yes. On your free private server you can pause the cycle, set the time, pick how many players need to sleep and turn the leaderboard on or off, plus a few other options."
+         question: "What happens if I log out during a fight?",
+         answer: "Log out with less than 80 health within 8 seconds of being hit by a player and you'll lose your items. Get somewhere safe and heal up before you leave."
+       }, {
+         question: "Will my world still be there tomorrow?",
+         answer: "Yes. Survival worlds are persistent and keep running while you're gone. Signing in to an account keeps your progress safe even if your browser data gets cleared."
+       }, {
+         question: "Which Bloxd survival mode should I play?",
+         answer: "Survival is the classic one, with mobs, PvP and raiding. Peaceful is much calmer: no hostile mobs, no PvP and no health bar. Day & Night Survival is all about the day-night cycle and a Days Survived leaderboard. Survival with Guns adds craftable guns and armed mo … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/242.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/242.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/242.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/242.js#L4)

```diff
-   13669: (ZZ, fZ, QZ) => {
+   13805: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/242.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/242.js#L9-L13)

```diff
-       whatIs: ["What if the mobs had guns, and so did you? Bloxd Survival with Guns takes the classic Bloxd Survival world and adds craftable guns and armed mobs. You still mine, craft and build in a shared multiplayer world. The difference is you can also craft guns and vehicles … [truncated]
-       howToPlay: ["Start off by gathering wood. Your first gun, the M1911, only takes 10 Maple Wood Planks. Mine Messy Stone, iron, gold, diamonds and moonstone to craft stronger Bloxd guns, like the AK-47, the Striker-12, the AWP and even the Minigun.", "Be careful, because the  … [truncated]
-       features: ["17 Craftable Guns, from the M1911 to the Minigun", "Armed Mobs That Fight Back", "Tame Pets That Fight with Guns", "Craftable Vehicles: Cars, Karts, Speedboats and Hovercraft", "Salvage Guns Back into Materials", "Gunfights on Top of Mining, Crafting and Base Bu … [truncated]
-       tips: ["Make an M1911 from 10 Maple Wood Planks as soon as you spawn", "Mine iron and gold early on to unlock better guns", "Feed a Sheep an Apple to tame it and get your first armed pet", "Save up Diamonds and Gold Bars for a Deagle", "Got guns you don't use anymore? Salva … [truncated]
-       similarGames: ["classic_survival", "shooting", "classic_survivalDayNight", "classic"],
+       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
+       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
+       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
+       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
+       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/242.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/242.js#L15-L16)

```diff
-         question: "What is Bloxd Survival with Guns?",
-         answer: "It's Bloxd Survival, but with craftable guns and armed mobs. You mine, craft, build and team up or battle in a shared multiplayer world."
+         question: "What is Bloxd Peaceful?",
+         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/242.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/242.js#L18-L19)

```diff
-         question: "How do you make a gun in Bloxd Survival with Guns?",
-         answer: "Craft an M1911 from 10 Maple Wood Planks. Stronger guns need materials like Iron Bars, Gold Bars, Diamonds and Moonstone."
+         question: "Can you die in Bloxd Peaceful?",
+         answer: "No. There's no health bar, so mobs and other players can't hurt you."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/242.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/242.js#L21-L22)

```diff
-         question: "How many guns are there in Survival with Guns?",
-         answer: "17 craftable guns, ranging from the M1911 and MP40 up to the AWP and the Minigun."
+         question: "Is there PvP in Bloxd Peaceful?",
+         answer: "There isn't. Players can't attack each other in Peaceful."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/242.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/242.js#L24-L25)

```diff
-         question: "Do mobs carry guns in Bloxd?",
-         answer: "They do. Each type of hostile mob carries its own guns. Draugr Skeletons have AK-47s and MP40s, for example, and Magma Golems carry a Minigun."
+         question: "Are there mobs in Bloxd Peaceful?",
+         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/242.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/242.js#L27-L28)

```diff
-         question: "Can my pets use guns?",
-         answer: "Yes. Tamed pets get guns and fight by your side. They won't hurt you or your other pets."
+         question: "What's the difference between Peaceful and Survival in Bloxd?",
+         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/242.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/242.js#L30-L31)

```diff
-         question: "Can I turn guns on in a private server?",
-         answer: "Yes. Private servers have a setting that turns on gun crafting and using. When it's on, mobs and pets get guns too."
+         question: "Is Bloxd Peaceful good for beginners?",
+         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L33-L34` → after: `L33-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L33-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/242.js#L33-L40) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/242.js#L33-L34)

```diff
-         question: "How is Survival with Guns different from regular Survival?",
-         answer: "The world, mining and building all work the same. On top of that you can craft 17 guns and vehicles, mobs carry guns, and tamed pets fight alongside you with guns of their own."
+         question: "Can I play Bloxd Peaceful with friends?",
+         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
+       }, {
+         question: "How do I keep my builds safe in Peaceful?",
+         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
+       }, {
+         question: "How do I save my progress in Bloxd Peaceful?",
+         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/243.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/243.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/243.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/243.js#L4)

```diff
-   13674: (ZZ, fZ, QZ) => {
+   13808: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/243.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/243.js#L9-L13)

```diff
-       whatIs: ["Infinite blocks, custom tools and no limits on what you build. Bloxd Creative is the free building mode where you can get creating straight away. Build in a shared world with players from all over, or set up your own free build server and create with your friends  … [truncated]
-       howToPlay: ["Open the creative menu and grab any block or item you want. It's all sorted into categories like Building Blocks, Coloured Blocks, Nature, Decoration, Utility, Tools and Vehicles, and World Tools. Place as many as you like, fly around your build and make anythi … [truncated]
-       features: ["Infinite Blocks and Items from the Creative Menu", "Fly Freely Around Your Builds", "Superflat Worlds for Big Builds", "Teleport To Fresh Land for Uninterrupted Building", "Free Private Build Servers to Create with Friends", "Extra Tools for Server Owners, Inclu … [truncated]
-       tips: ["Teleport To Fresh Land is the quickest way to find some empty space", "In public lobbies, build away from spawn, because blocks near spawn reset every few hours", "Put down a Protector so other players can't change your build or open your chests", "Use /tp to get ar … [truncated]
-       similarGames: ["classic", "classic_survival", "plots", "skyblock", "oneBlock"],
+       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
+       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
+       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
+       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
+       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/243.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/243.js#L15-L16)

```diff
-         question: "What is Bloxd Creative?",
-         answer: "Bloxd Creative is the creative building mode in Bloxd.io. You get infinite blocks and custom tools to build whatever you like, on your own or with friends."
+         question: "What is Bloxd Day and Night Survival?",
+         answer: "A survival mode on Bloxd.io with a day-night cycle. You build and explore during the day, then use torches to protect your base from the monsters that come out at night."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/243.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/243.js#L18-L19)

```diff
-         question: "Can you fly in Bloxd Creative?",
-         answer: "Yes, you can fly in Creative, so you can reach every bit of your build."
+         question: "How do I stop monsters spawning near my base in Bloxd?",
+         answer: "Torches. Hostile mobs won't spawn near light, so light up your base and the area around it before night falls."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/243.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/243.js#L21-L22)

```diff
-         question: "What is Superflat in Bloxd?",
-         answer: "A Creative world made of endless flat grass. It gives you a clean canvas for your biggest projects."
+         question: "How do I skip the night in Day & Night Survival?",
+         answer: "Sleep in a bed. By default the night gets skipped once more than half the players are asleep. Private-server owners can change that or stop sleeping from skipping the night."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/243.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/243.js#L24-L25)

```diff
-         question: "How do I make a free build server in Bloxd?",
-         answer: "Start your own private lobby for free and invite your friends. As the owner you also get extra tools like WorldBuilder."
+         question: "What happens to monsters when the sun comes up?",
+         answer: "Hostile mobs standing in direct sunlight start to burn. Mobs in caves or under cover are safe, so stay alert if you're underground."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/243.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/243.js#L27-L28)

```diff
-         question: "Can you use TNT in Bloxd Creative?",
-         answer: "Not in public Creative worlds. You can't take explosives from the menu or craft them, so nobody can blow up other people's builds."
+         question: "How are Days Survived counted?",
+         answer: "One day is a full cycle of day, dusk, night and dawn. Days Survived is how many days in a row you've stayed alive, and it resets when you die. Days Played keeps going no matter what. You'll see both on the lobby leaderboard."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L30-L34` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/243.js#L30-L31) · [Before (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/243.js#L30-L34)

```diff
-         question: "Why did my build disappear in Bloxd Creative?",
-         answer: "In public lobbies, blocks near spawn reset every few hours; a message shows when you cross the edge of that area. Build further away, use Teleport To Fresh Land, or start a private build server, where nothing resets unless its owner turns on Enable Spawn Reset."
-       }, {
-         question: "What's the difference between Creative and Plots?",
-         answer: "Creative is an open shared world. You build wherever you want and guard areas with Protectors. In Plots you claim your own 91\xd791 plot that only you and the players you add can change, and it's saved for good once you've changed 500 blocks."
+         question: "Can I change the day and night settings on my own server?",
+         answer: "Yes. On your free private server you can pause the cycle, set the time, pick how many players need to sleep and turn the leaderboard on or off, plus a few other options."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/244.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/244.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/244.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/244.js#L4)

```diff
-   13677: (ZZ, fZ, QZ) => {
+   13813: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/244.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/244.js#L9-L13)

```diff
-       whatIs: ["Your own little slice of the world to shape, share and show off. Bloxd Plots gives every player their own plot in a shared creative world. Each plot starts out completely blank, so you can build whatever you like with whoever you like. It's different from the open … [truncated]
-       howToPlay: ["Join Plots and claim a plot. Each one is a 91\xd791 block build area, with 5-block-wide roads between the plots. There's no height limit, so build as tall as you dare. You're in creative mode, which means no health to worry about and nothing stopping you from b … [truncated]
-       features: ["Your Own 91\xd791 Plot to Build On", "Own Up to 5 Plots", "No Height Limit", "Add Friends to Build Together", "Teleport to Any Plot with Coordinates", "Plots Saved Forever Once You've Built Enough", "Spawn Mobs on Your Own Plot"],
-       tips: ["Get to 500 changed blocks quickly, because unsaved plots can be reset", "Add Player to Plot lets a friend build with you", "If you don't want someone editing anymore, use Remove Player from Plot", "Starting something new? Get New Plot gives you a fresh one without l … [truncated]
-       similarGames: ["classic_creative", "greenville", "classic", "parkourPlace"],
+       whatIs: ["What if the mobs had guns, and so did you? Bloxd Survival with Guns takes the classic Bloxd Survival world and adds craftable guns and armed mobs. You still mine, craft and build in a shared multiplayer world. The difference is you can also craft guns and vehicles … [truncated]
+       howToPlay: ["Start off by gathering wood. Your first gun, the M1911, only takes 10 Maple Wood Planks. Mine Messy Stone, iron, gold, diamonds and moonstone to craft stronger Bloxd guns, like the AK-47, the Striker-12, the AWP and even the Minigun.", "Be careful, because the  … [truncated]
+       features: ["17 Craftable Guns, from the M1911 to the Minigun", "Armed Mobs That Fight Back", "Tame Pets That Fight with Guns", "Craftable Vehicles: Cars, Karts, Speedboats and Hovercraft", "Salvage Guns Back into Materials", "Gunfights on Top of Mining, Crafting and Base Bu … [truncated]
+       tips: ["Make an M1911 from 10 Maple Wood Planks as soon as you spawn", "Mine iron and gold early on to unlock better guns", "Feed a Sheep an Apple to tame it and get your first armed pet", "Save up Diamonds and Gold Bars for a Deagle", "Got guns you don't use anymore? Salva … [truncated]
+       similarGames: ["classic_survival", "shooting", "classic_survivalDayNight", "classic"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/244.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/244.js#L15-L16)

```diff
-         question: "What is Bloxd Plots?",
-         answer: "A building mode where you get your own 91\xd791 plot and can build anything you like in creative mode."
+         question: "What is Bloxd Survival with Guns?",
+         answer: "It's Bloxd Survival, but with craftable guns and armed mobs. You mine, craft, build and team up or battle in a shared multiplayer world."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/244.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/244.js#L18-L19)

```diff
-         question: "How do I save my plot in Bloxd Plots?",
-         answer: "Change at least 500 blocks on it. From then on your plot is saved permanently. Plots that haven't been saved yet can be reset."
+         question: "How do you make a gun in Bloxd Survival with Guns?",
+         answer: "Craft an M1911 from 10 Maple Wood Planks. Stronger guns need materials like Iron Bars, Gold Bars, Diamonds and Moonstone."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/244.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/244.js#L21-L22)

```diff
-         question: "How do I build with friends in Bloxd Plots?",
-         answer: "Use Add Player to Plot to give a friend access. They can find it with Go To Shared Plot, and you can remove them whenever you want."
+         question: "How many guns are there in Survival with Guns?",
+         answer: "17 craftable guns, ranging from the M1911 and MP40 up to the AWP and the Minigun."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/244.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/244.js#L24-L25)

```diff
-         question: "Can other players break my build?",
-         answer: "No. Only you and the players you've added can change blocks on your plot. Changed your mind about someone? Use Remove Player from Plot."
+         question: "Do mobs carry guns in Bloxd?",
+         answer: "They do. Each type of hostile mob carries its own guns. Draugr Skeletons have AK-47s and MP40s, for example, and Magma Golems carry a Minigun."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/244.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/244.js#L27-L28)

```diff
-         question: "How big is a plot in Bloxd Plots?",
-         answer: "Each plot is a 91\xd791 block build area with no height limit. Roads 5 blocks wide run between them."
+         question: "Can my pets use guns?",
+         answer: "Yes. Tamed pets get guns and fight by your side. They won't hurt you or your other pets."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L30-L31` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/244.js#L30-L34) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/244.js#L30-L31)

```diff
-         question: "How many plots can one player own?",
-         answer: "Up to 5 each."
+         question: "Can I turn guns on in a private server?",
+         answer: "Yes. Private servers have a setting that turns on gun crafting and using. When it's on, mobs and pets get guns too."
+       }, {
+         question: "How is Survival with Guns different from regular Survival?",
+         answer: "The world, mining and building all work the same. On top of that you can craft 17 guns and vehicles, mobs carry guns, and tamed pets fight alongside you with guns of their own."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/245.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/245.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/245.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/245.js#L4)

```diff
-   13686: (ZZ, fZ, QZ) => {
+   13822: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/245.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/245.js#L9-L13)

```diff
-       whatIs: ["It all starts on one tiny island floating high in the sky. In Bloxd Skyblock, that little island becomes a full RPG. You'll level up skills, take on quests, beat dungeon bosses and trade at the auction house, and bit by bit your island turns into something special … [truncated]
-       howToPlay: ["Your first quest is an easy one. Gather logs on your island, craft a bridge and cross to the portal to get to the Hub. That's where everyone hangs out. Up Dog the auctioneer runs the Open Market, so you can buy and sell items with other players there. The Banke … [truncated]
-       features: ["Your Own Private Sky Island to Grow and Decorate", "5 Skills to Level Up: Foraging, Combat, Mining, Farming and Fishing", "Quests That Give You an Axe, Sword, Pickaxe, Hoe and Fishing Rod", "Explore the Hub, Manor Farm, Cragrock Mines and the Dungeons", "Timed D … [truncated]
-       tips: ["Do the skill starter quests early. The tools they give you make everything faster", "Level up Combat before you go into the Dungeons, since every level adds extra damage", "Start each dungeon on Easy and work your way up to Insane", "You can only trade in the Hub, s … [truncated]
-       similarGames: ["classic_survival", "oneBlock", "skyIslands", "survivalFactory"],
+       whatIs: ["Infinite blocks, custom tools and no limits on what you build. Bloxd Creative is the free building mode where you can get creating straight away. Build in a shared world with players from all over, or set up your own free build server and create with your friends  … [truncated]
+       howToPlay: ["Open the creative menu and grab any block or item you want. It's all sorted into categories like Building Blocks, Coloured Blocks, Nature, Decoration, Utility, Tools and Vehicles, and World Tools. Place as many as you like, fly around your build and make anythi … [truncated]
+       features: ["Infinite Blocks and Items from the Creative Menu", "Fly Freely Around Your Builds", "Superflat Worlds for Big Builds", "Teleport To Fresh Land for Uninterrupted Building", "Free Private Build Servers to Create with Friends", "Extra Tools for Server Owners, Inclu … [truncated]
+       tips: ["Teleport To Fresh Land is the quickest way to find some empty space", "In public lobbies, build away from spawn, because blocks near spawn reset every few hours", "Put down a Protector so other players can't change your build or open your chests", "Use /tp to get ar … [truncated]
+       similarGames: ["classic", "classic_survival", "plots", "skyblock", "oneBlock"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/245.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/245.js#L15-L16)

```diff
-         question: "What is Bloxd Skyblock?",
-         answer: "It's a Skyblock RPG. You grow your own private sky island, level up skills, do quests, trade at the auction house and fight dungeon bosses."
+         question: "What is Bloxd Creative?",
+         answer: "Bloxd Creative is the creative building mode in Bloxd.io. You get infinite blocks and custom tools to build whatever you like, on your own or with friends."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/245.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/245.js#L18-L19)

```diff
-         question: "How do you play Bloxd Skyblock?",
-         answer: "Gather some logs, craft a bridge and cross to the portal to reach the Hub. After that, follow the quests, level your skills and go exploring in Manor Farm, Cragrock Mines and the Dungeons."
+         question: "Can you fly in Bloxd Creative?",
+         answer: "Yes, you can fly in Creative, so you can reach every bit of your build."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/245.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/245.js#L21-L22)

```diff
-         question: "What skills are in Bloxd Skyblock?",
-         answer: "Five of them: Foraging, Combat, Mining, Farming and Fishing. You level each one just by doing it, so breaking ores levels Mining and catching fish levels Fishing."
+         question: "What is Superflat in Bloxd?",
+         answer: "A Creative world made of endless flat grass. It gives you a clean canvas for your biggest projects."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/245.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/245.js#L24-L25)

```diff
-         question: "What are the Dungeons in Bloxd Skyblock?",
-         answer: "Timed challenges like the Crumbling Crypt and the Frozen Hollow. You fight through the rooms and then face a boss, such as the Gravewarden or the Frostbound Knight. You can play each dungeon on Easy, Medium, Hard or Insane, and your best times are saved."
+         question: "How do I make a free build server in Bloxd?",
+         answer: "Start your own private lobby for free and invite your friends. As the owner you also get extra tools like WorldBuilder."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/245.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/245.js#L27-L28)

```diff
-         question: "How do I trade in Bloxd Skyblock?",
-         answer: "Find Up Dog the auctioneer in the Hub and open the Open Market. That's where you buy and sell items with other players, and it only works in the Hub."
+         question: "Can you use TNT in Bloxd Creative?",
+         answer: "Not in public Creative worlds. You can't take explosives from the menu or craft them, so nobody can blow up other people's builds."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/245.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/245.js#L30-L31)

```diff
-         question: "Can I visit other players' islands?",
-         answer: "You can. Type /visit and a player's name, as long as they're in the same game and their island is open. Owners pick who's allowed in, and /home brings you back to your own island."
+         question: "Why did my build disappear in Bloxd Creative?",
+         answer: "In public lobbies, blocks near spawn reset every few hours; a message shows when you cross the edge of that area. Build further away, use Teleport To Fresh Land, or start a private build server, where nothing resets unless its owner turns on Enable Spawn Reset."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L33-L37` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/245.js#L33-L34) · [Before (L33-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/245.js#L33-L37)

```diff
-         question: "What happened at Cragrock Mines?",
-         answer: "A huge meteor crashed into it, and the dwarves who live there need your help. Take the portal from the Hub, explore the mines and dig for ores."
-       }, {
-         question: "Does my island save between sessions?",
-         answer: "Yep. Your island, skills, Gold Coins, quests and dungeon progress all save. Log in to an account so nothing gets lost if your browser data is cleared."
+         question: "What's the difference between Creative and Plots?",
+         answer: "Creative is an open shared world. You build wherever you want and guard areas with Protectors. In Plots you claim your own 91\xd791 plot that only you and the players you add can change, and it's saved for good once you've changed 500 blocks."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/246.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/246.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768)

#### 1. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/246.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/246.js#L4)

```diff
-   13689: (ZZ, fZ, QZ) => {
+   13830: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/246.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/246.js#L9-L13)

```diff
-       whatIs: ["One block, floating in the sky, with a nametag that says \"I'm your One Block, break me!\" That's how every Bloxd One Block island starts. Break it and it comes straight back as something new, so you keep getting blocks, items and chests. Survive up there, unlock  … [truncated]
-       howToPlay: ["Break your One Block. Then break it again. And again. The more blocks you mine, the more phases you unlock, from the Forest and Plains right up to the Moon and beyond. Each phase changes what your block turns into, so there's always something new popping up. On … [truncated]
-       features: ["19 Phases to Unlock, from Forest to the Abyss", "Super Mining, Super Digging and Mega Chop Skills", "One Village Hub with Shops, a Bank and Treasure Chests", "Daily and Weekly Quests", "Painter's, Monster Hunter's and Farmer's Guilds", "Chat Events like Trivia,  … [truncated]
-       tips: ["Open every chest you find. That's where your Gold Coins come from.", "Put your coins in the bank, where your balance stays safe forever.", "Save 1,000, 50,000 or 1,000,000 coins in the bank to unlock gold portal skins.", "Level up your skills, then right click to us … [truncated]
-       similarGames: ["skyblock", "skyIslands", "classic_survival"],
+       whatIs: ["Your own little slice of the world to shape, share and show off. Bloxd Plots gives every player their own plot in a shared creative world. Each plot starts out completely blank, so you can build whatever you like with whoever you like. It's different from the open … [truncated]
+       howToPlay: ["Join Plots and claim a plot. Each one is a 91\xd791 block build area, with 5-block-wide roads between the plots. There's no height limit, so build as tall as you dare. You're in creative mode, which means no health to worry about and nothing stopping you from b … [truncated]
+       features: ["Your Own 91\xd791 Plot to Build On", "Own Up to 5 Plots", "No Height Limit", "Add Friends to Build Together", "Teleport to Any Plot with Coordinates", "Plots Saved Forever Once You've Built Enough", "Spawn Mobs on Your Own Plot"],
+       tips: ["Get to 500 changed blocks quickly, because unsaved plots can be reset", "Add Player to Plot lets a friend build with you", "If you don't want someone editing anymore, use Remove Player from Plot", "Starting something new? Get New Plot gives you a fresh one without l … [truncated]
+       similarGames: ["classic_creative", "greenville", "classic", "parkourPlace"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/246.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/246.js#L15-L16)

```diff
-         question: "What is Bloxd One Block?",
-         answer: "A sky challenge where you start on a single floating block. Break it to get new blocks, items and chests, unlock phases and grow your island into an empire."
+         question: "What is Bloxd Plots?",
+         answer: "A building mode where you get your own 91\xd791 plot and can build anything you like in creative mode."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/246.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/246.js#L18-L19)

```diff
-         question: "Is Bloxd One Block a skyblock game?",
-         answer: "Sort of. You start with one block in the sky and build everything from there. Bloxd Skyblock is a different mode, though: that one's an RPG with skills, quests and dungeons, while One Block is all about breaking your block to unlock 19 phases."
+         question: "How do I save my plot in Bloxd Plots?",
+         answer: "Change at least 500 blocks on it. From then on your plot is saved permanently. Plots that haven't been saved yet can be reset."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/246.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/246.js#L21-L22)

```diff
-         question: "How many phases are in Bloxd One Block?",
-         answer: "19, from Forest and Plains through Ocean, Desert and Dungeon to the Moon, the Canyon and the Abyss. Mine enough blocks to unlock each one. When you've got them all, you can change phase."
+         question: "How do I build with friends in Bloxd Plots?",
+         answer: "Use Add Player to Plot to give a friend access. They can find it with Go To Shared Plot, and you can remove them whenever you want."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/246.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/246.js#L24-L25)

```diff
-         question: "How do I get to the Hub in One Block?",
-         answer: "Grab 3 Gold Coins from chests, bridge over to the portal island nearby and walk into your portal. Type /home to come back."
+         question: "Can other players break my build?",
+         answer: "No. Only you and the players you've added can change blocks on your plot. Changed your mind about someone? Use Remove Player from Plot."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/246.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/246.js#L27-L28)

```diff
-         question: "Where do One Block coins come from?",
-         answer: "Chests from your One Block and the Hub treasure chests, daily and weekly quests, or watching an ad for coins."
+         question: "How big is a plot in Bloxd Plots?",
+         answer: "Each plot is a 91\xd791 block build area with no height limit. Roads 5 blocks wide run between them."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L30-L34` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/246.js#L30-L31) · [Before (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/246.js#L30-L34)

```diff
-         question: "How do I open my portal in One Block?",
-         answer: "Type /open in chat. You can also add visitors in your island access settings, even if your portal is closed."
-       }, {
-         question: "Can I have more than one island?",
-         answer: "Yes. The Island Manager lets you create new islands, rename them, load another save or delete one, up to a maximum number of islands."
+         question: "How many plots can one player own?",
+         answer: "Up to 5 each."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/247.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/247.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/247.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/247.js#L4)

```diff
-   13691: (ZZ, fZ, QZ) => {
+   13837: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/247.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/247.js#L9-L13)

```diff
-       whatIs: ["Claim an island, grab the loot and fight for every diamond you can get. Bloxd Sky Islands is a scored PvP match across floating islands, where you explore, mine resources and battle for diamonds and glory. Each phase brings better loot, and whoever has the highest … [truncated]
-       howToPlay: ["Place your Protector on an island to claim it. Other players can't change blocks or open chests there, and you'll always respawn on it. You only get one island at a time, but you can release it and claim another later. Then off you go to explore, mine and grab  … [truncated]
-       features: ["Solo, Teams, Blitz and PvE Modes", "Claim Your Own Island with a Protector", "4 Phases: Gather, Arms Race, Escalation and Chaos", "Bows, Explosives, Guns, Rockets and Diamond Gear", "Loot Drops, Diamond Surges and Diamond Bounties", "Quests, Perks and Buried Tre … [truncated]
-       tips: ["Claim an island early so you've got a safe base to respawn on", "Grab tools and resources during Gather, before the big fights kick off", "Hang on to your diamonds. They count towards your score", "Watch the loot timer and get to new drops first", "Don't camp on the … [truncated]
-       similarGames: ["skywars", "bedwars", "skyblock", "oneBlock"],
+       whatIs: ["It all starts on one tiny island floating high in the sky. In Bloxd Skyblock, that little island becomes a full RPG. You'll level up skills, take on quests, beat dungeon bosses and trade at the auction house, and bit by bit your island turns into something special … [truncated]
+       howToPlay: ["Your first quest is an easy one. Gather logs on your island, craft a bridge and cross to the portal to get to the Hub. That's where everyone hangs out. Up Dog the auctioneer runs the Open Market, so you can buy and sell items with other players there. The Banke … [truncated]
+       features: ["Your Own Private Sky Island to Grow and Decorate", "5 Skills to Level Up: Foraging, Combat, Mining, Farming and Fishing", "Quests That Give You an Axe, Sword, Pickaxe, Hoe and Fishing Rod", "Explore the Hub, Manor Farm, Cragrock Mines and the Dungeons", "Timed D … [truncated]
+       tips: ["Do the skill starter quests early. The tools they give you make everything faster", "Level up Combat before you go into the Dungeons, since every level adds extra damage", "Start each dungeon on Easy and work your way up to Insane", "You can only trade in the Hub, s … [truncated]
+       similarGames: ["classic_survival", "oneBlock", "skyIslands", "survivalFactory"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/247.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/247.js#L15-L16)

```diff
-         question: "What is Bloxd Sky Islands?",
-         answer: "A round-based PvP mode. You claim a floating island, gear up through four phases and battle other players for the top score."
+         question: "What is Bloxd Skyblock?",
+         answer: "It's a Skyblock RPG. You grow your own private sky island, level up skills, do quests, trade at the auction house and fight dungeon bosses."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/247.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/247.js#L18-L19)

```diff
-         question: "How is the winner decided in Bloxd Sky Islands?",
-         answer: "Whoever has the highest score when time runs out. Score is your kills plus the diamonds you're holding, and in Teams the highest-scoring team takes it."
+         question: "How do you play Bloxd Skyblock?",
+         answer: "Gather some logs, craft a bridge and cross to the portal to reach the Hub. After that, follow the quests, level your skills and go exploring in Manor Farm, Cragrock Mines and the Dungeons."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/247.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/247.js#L21-L22)

```diff
-         question: "How do I claim an island in Sky Islands?",
-         answer: "Put your Protector down on an island. Nobody else can change its blocks or open its chests, and you'll always respawn there."
+         question: "What skills are in Bloxd Skyblock?",
+         answer: "Five of them: Foraging, Combat, Mining, Farming and Fishing. You level each one just by doing it, so breaking ores levels Mining and catching fish levels Fishing."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/247.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/247.js#L24-L25)

```diff
-         question: "Which modes does Sky Islands have?",
-         answer: "Solo, Teams, Blitz (a faster match) and PvE. In PvE your score comes from mob kills instead of player kills, so you claim an island and go after mobs."
+         question: "What are the Dungeons in Bloxd Skyblock?",
+         answer: "Timed challenges like the Crumbling Crypt and the Frozen Hollow. You fight through the rooms and then face a boss, such as the Gravewarden or the Frostbound Knight. You can play each dungeon on Easy, Medium, Hard or Insane, and your best times are saved."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/247.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/247.js#L27-L28)

```diff
-         question: "Where do you find diamonds in Sky Islands?",
-         answer: "Mine them, grab them from loot drops and Diamond Surges, or win fights for them. Players drop some of their diamonds when they're knocked out."
+         question: "How do I trade in Bloxd Skyblock?",
+         answer: "Find Up Dog the auctioneer in the Hub and open the Open Market. That's where you buy and sell items with other players, and it only works in the Hub."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L30-L31` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L30-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/247.js#L30-L37) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/247.js#L30-L31)

```diff
-         question: "What is a diamond bounty?",
-         answer: "If you're one of the top three scorers and you stay on the diamond island too long, you get a bounty and hunters can see you. Move to another island to get rid of it."
+         question: "Can I visit other players' islands?",
+         answer: "You can. Type /visit and a player's name, as long as they're in the same game and their island is open. Owners pick who's allowed in, and /home brings you back to your own island."
+       }, {
+         question: "What happened at Cragrock Mines?",
+         answer: "A huge meteor crashed into it, and the dwarves who live there need your help. Take the portal from the Hub, explore the mines and dig for ores."
+       }, {
+         question: "Does my island save between sessions?",
+         answer: "Yep. Your island, skills, Gold Coins, quests and dungeon progress all save. Log in to an account so nothing gets lost if your browser data is cleared."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/248.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/248.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016)

#### 1. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/248.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/248.js#L4)

```diff
-   13698: (ZZ, fZ, QZ) => {
+   13841: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/248.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/248.js#L9-L13)

```diff
-       whatIs: ["The world is ending, and the only way out is up. Bloxd Build a Factory is the original factory mode on Bloxd. You automate a factory, build a rocket and launch it to escape before time runs out. It's a race against everyone else in your world, the fastest launches … [truncated]
-       howToPlay: ["Place your first Chest (or bed) and you'll get an Auto Miner and, in public lobbies, a Protector. Craft some Pipes and hook the Auto Miner up to the Chest. Open the Auto Miner, put some Coal in to fuel it, and now it mines for you.", "Next up, craft an Extracto … [truncated]
-       features: ["Factory Automation with a Rocket Race at the End", "Auto Miners, Auto Crafters and Auto Harvesters", "Pipes, Extractor, Splitter, Filter and Merger Pipes", "Solar Panels and Wire for Power", "Leaderboard for Best Launch Time and Rocket Stage", "Fresh World Every … [truncated]
-       tips: ["Follow the tutorial and you'll have your first Auto Miner running in no time", "Keep your Auto Miners topped up with Coal so they never stop", "Use Extractor Pipes to feed Chests into your Auto Crafters", "Filter and Splitter Pipes sort items into the right machines … [truncated]
-       similarGames: ["buildAFactory2", "skyblock", "oneBlock", "classic_survival"],
+       whatIs: ["One block, floating in the sky, with a nametag that says \"I'm your One Block, break me!\" That's how every Bloxd One Block island starts. Break it and it comes straight back as something new, so you keep getting blocks, items and chests. Survive up there, unlock  … [truncated]
+       howToPlay: ["Break your One Block. Then break it again. And again. The more blocks you mine, the more phases you unlock, from the Forest and Plains right up to the Moon and beyond. Each phase changes what your block turns into, so there's always something new popping up. On … [truncated]
+       features: ["19 Phases to Unlock, from Forest to the Abyss", "Super Mining, Super Digging and Mega Chop Skills", "One Village Hub with Shops, a Bank and Treasure Chests", "Daily and Weekly Quests", "Painter's, Monster Hunter's and Farmer's Guilds", "Chat Events like Trivia,  … [truncated]
+       tips: ["Open every chest you find. That's where your Gold Coins come from.", "Put your coins in the bank, where your balance stays safe forever.", "Save 1,000, 50,000 or 1,000,000 coins in the bank to unlock gold portal skins.", "Level up your skills, then right click to us … [truncated]
+       similarGames: ["skyblock", "skyIslands", "classic_survival"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/248.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/248.js#L15-L16)

```diff
-         question: "What is Bloxd Build a Factory?",
-         answer: "A factory automation race. You automate your factory, build a rocket and try to escape the dying world as fast as you can."
+         question: "What is Bloxd One Block?",
+         answer: "A sky challenge where you start on a single floating block. Break it to get new blocks, items and chests, unlock phases and grow your island into an empire."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/248.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/248.js#L18-L19)

```diff
-         question: "How do you build a rocket in Bloxd Build a Factory?",
-         answer: "Place your Rocket Ship from your inventory, then feed it resources from your factory to upgrade it stage by stage. Once it's finished, launch it to beat the game."
+         question: "Is Bloxd One Block a skyblock game?",
+         answer: "Sort of. You start with one block in the sky and build everything from there. Bloxd Skyblock is a different mode, though: that one's an RPG with skills, quests and dungeons, while One Block is all about breaking your block to unlock 19 phases."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/248.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/248.js#L21-L22)

```diff
-         question: "What's the goal in Build a Factory?",
-         answer: "Launch a rocket and escape the dying world. Your final time gets saved, and the quickest launches end up on the leaderboard."
+         question: "How many phases are in Bloxd One Block?",
+         answer: "19, from Forest and Plains through Ocean, Desert and Dungeon to the Moon, the Canyon and the Abyss. Mine enough blocks to unlock each one. When you've got them all, you can change phase."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/248.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/248.js#L24-L25)

```diff
-         question: "How often does the Build a Factory world reset?",
-         answer: "Every 6 hours. After you launch, you can jump into another lobby and play again, or hang around until your world resets."
+         question: "How do I get to the Hub in One Block?",
+         answer: "Grab 3 Gold Coins from chests, bridge over to the portal island nearby and walk into your portal. Type /home to come back."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/248.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/248.js#L27-L28)

```diff
-         question: "What is the Persistent world in Build a Factory?",
-         answer: "It's a Build a Factory world that never resets. You can build up to 5 Auto Miners, 5 Auto Crafters and 5 Auto Harvesters per chunk, and you launch rockets to climb the leaderboard and reach the Moon."
+         question: "Where do One Block coins come from?",
+         answer: "Chests from your One Block and the Hub treasure chests, daily and weekly quests, or watching an ad for coins."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/248.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/248.js#L30-L31)

```diff
-         question: "How do you get to the Moon in Build a Factory?",
-         answer: "In the Persistent world, launch a rocket. You'll land on the Moon, where you can mine Lunite. No rocket to get back? Open the shop to return home."
+         question: "How do I open my portal in One Block?",
+         answer: "Type /open in chat. You can also add visitors in your island access settings, even if your portal is closed."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L33-L37` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/248.js#L33-L34) · [Before (L33-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/248.js#L33-L37)

```diff
-         question: "What does Lunite do?",
-         answer: "You use it to craft Lunite Auto Miners, Auto Crafters and Auto Harvesters. They run 1.5\xd7 faster, and the Lunite Auto Crafter and Auto Harvester can sometimes give you extra items."
-       }, {
-         question: "What's the difference between Build a Factory and Build a Factory 2?",
-         answer: "Build a Factory is a race to launch a rocket in a shared world that resets. In Build a Factory 2 you get your own floating factory island that you grow at your own pace."
+         question: "Can I have more than one island?",
+         answer: "Yes. The Island Manager lets you create new islands, rename them, load another save or delete one, up to a maximum number of islands."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/249.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/249.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/249.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/249.js#L4)

```diff
-   13707: (ZZ, fZ, QZ) => {
+   13847: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/249.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/249.js#L9-L13)

```diff
-       whatIs: ["Build machines on your own floating island and watch them work! That's Bloxd Build a Factory 2 in one line. You mine ore, link your machines up with conveyor belts and turn a couple of drills into a massive, fully automated factory. Never played a factory game bef … [truncated]
-       howToPlay: ["Use your Workbench to make a Machine Bench. Build a Burner Drill, stick it on an ore Deposit and give it fuel, and it starts mining by itself. Belt the ore into a Crusher to turn it into Grit (that's crushed ore), then into a Smelter to make bars. From there yo … [truncated]
-       features: ["Your Own Floating Factory Island", "Conveyor Belts, Fast Belts, Splitters, Sorting Gates, Belt Lifts and Tunnels", "Drills, Crushers, Smelters, Presses, Wire Mills, Assemblers and More", "Tier Up Your Core to Unlock New Machines, Then Build the Star Spire", "Pow … [truncated]
-       tips: ["Use Deposit Seeds to grow Deposits that never run out", "Crush ore into Grit before you smelt it and you'll get twice the bars", "Teach a Sorting Gate an item and it'll send that item down its own belt", "A Power Coupler makes Crushers, Smelters and Alloy Kilns twic … [truncated]
-       similarGames: ["survivalFactory", "skyblock", "oneBlock", "classic_survival"],
+       whatIs: ["Claim an island, grab the loot and fight for every diamond you can get. Bloxd Sky Islands is a scored PvP match across floating islands, where you explore, mine resources and battle for diamonds and glory. Each phase brings better loot, and whoever has the highest … [truncated]
+       howToPlay: ["Place your Protector on an island to claim it. Other players can't change blocks or open chests there, and you'll always respawn on it. You only get one island at a time, but you can release it and claim another later. Then off you go to explore, mine and grab  … [truncated]
+       features: ["Solo, Teams, Blitz and PvE Modes", "Claim Your Own Island with a Protector", "4 Phases: Gather, Arms Race, Escalation and Chaos", "Bows, Explosives, Guns, Rockets and Diamond Gear", "Loot Drops, Diamond Surges and Diamond Bounties", "Quests, Perks and Buried Tre … [truncated]
+       tips: ["Claim an island early so you've got a safe base to respawn on", "Grab tools and resources during Gather, before the big fights kick off", "Hang on to your diamonds. They count towards your score", "Watch the loot timer and get to new drops first", "Don't camp on the … [truncated]
+       similarGames: ["skywars", "bedwars", "skyblock", "oneBlock"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/249.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/249.js#L15-L16)

```diff
-         question: "What is Build a Factory 2 on Bloxd?",
-         answer: "An idle factory builder. You build machines on your own floating island, connect them with conveyor belts and let them make everything for you."
+         question: "What is Bloxd Sky Islands?",
+         answer: "A round-based PvP mode. You claim a floating island, gear up through four phases and battle other players for the top score."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/249.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/249.js#L18-L19)

```diff
-         question: "Is Build a Factory 2 an idle factory game?",
-         answer: "Partly. Once it's set up, your factory runs by itself while you explore the Wilds or plan your next build. It pauses while you're offline and carries on where it stopped when you come back."
+         question: "How is the winner decided in Bloxd Sky Islands?",
+         answer: "Whoever has the highest score when time runs out. Score is your kills plus the diamonds you're holding, and in Teams the highest-scoring team takes it."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/249.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/249.js#L21-L22)

```diff
-         question: "How do I unlock new machines in Build a Factory 2?",
-         answer: "Tier up your Core by giving it the parts it asks for, like Motors and, later on, Logic Boards. Every new tier unlocks more machines and items."
+         question: "How do I claim an island in Sky Islands?",
+         answer: "Put your Protector down on an island. Nobody else can change its blocks or open its chests, and you'll always respawn there."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/249.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/249.js#L24-L25)

```diff
-         question: "What's the best way to power my factory?",
-         answer: "You've got a few options. Burn Coal or Charcoal in a Generator, build Solar Panels (they keep running at night at half power), or run Volt Engines on Voltite Cells for loads of power. Add Charge Vaults to store more."
+         question: "Which modes does Sky Islands have?",
+         answer: "Solo, Teams, Blitz (a faster match) and PvE. In PvE your score comes from mob kills instead of player kills, so you claim an island and go after mobs."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/249.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/249.js#L27-L28)

```diff
-         question: "What are the Wilds?",
-         answer: "The land below your island. Drop down to mine rare ore, loot ruin chests for Salvage, explore the Old Works and break fallen comets for Comet Cores."
+         question: "Where do you find diamonds in Sky Islands?",
+         answer: "Mine them, grab them from loot drops and Diamond Surges, or win fights for them. Players drop some of their diamonds when they're knocked out."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/249.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/249.js#L30-L31)

```diff
-         question: "Can friends help build my factory?",
-         answer: "Definitely. Invite friends to a shared co-op island, or use /visit to have a look around other players' islands."
+         question: "What is a diamond bounty?",
+         answer: "If you're one of the top three scorers and you stay on the diamond island too long, you get a bounty and hunters can see you. Move to another island to get rid of it."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/250.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/250.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/250.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/250.js#L4)

```diff
-   13710: (ZZ, fZ, QZ) => {
+   13855: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/250.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/250.js#L9-L13)

```diff
-       whatIs: ["Build a home, earn some gold and take life at your own pace. Bloxd Greenville is a chill social sandbox and life sim set in a busy little town. You work jobs around town, buy a car, do up your house and hang out with other players, and there's no rush to do any of … [truncated]
-       howToPlay: ["You start with a free house on your own plot in town. Then pick a job: drill for ore at the Quarry and sell it to Nugget, blast buildings at the Demolition Yard, harvest crops for Tillie at Greenville Farm or chop trees for Timbertooth at the Lumber Mill. At Gr … [truncated]
-       features: ["Unlock and Switch Between Houses on Your Own Plot", "Build Your Own House on an Empty Plot", "5 Jobs to Level Up: Market, Demolition, Mining, Woodcutting and Farming", "Buy Cars at the Dealership and Call Them to You", "Fast Travel to Every Job You've Visited",  … [truncated]
-       tips: ["Rest in your bed when your energy drops. Low energy means lower earnings.", "A better bed means bigger earnings, so upgrade it when you can", "At the Quarry, press F when your backpack's full to go straight back to Nugget", "Golden crops are worth far more than plai … [truncated]
-       similarGames: ["plots", "classic_creative", "fishing", "classic"],
+       whatIs: ["The world is ending, and the only way out is up. Bloxd Build a Factory is the original factory mode on Bloxd. You automate a factory, build a rocket and launch it to escape before time runs out. It's a race against everyone else in your world, the fastest launches … [truncated]
+       howToPlay: ["Place your first Chest (or bed) and you'll get an Auto Miner and, in public lobbies, a Protector. Craft some Pipes and hook the Auto Miner up to the Chest. Open the Auto Miner, put some Coal in to fuel it, and now it mines for you.", "Next up, craft an Extracto … [truncated]
+       features: ["Factory Automation with a Rocket Race at the End", "Auto Miners, Auto Crafters and Auto Harvesters", "Pipes, Extractor, Splitter, Filter and Merger Pipes", "Solar Panels and Wire for Power", "Leaderboard for Best Launch Time and Rocket Stage", "Fresh World Every … [truncated]
+       tips: ["Follow the tutorial and you'll have your first Auto Miner running in no time", "Keep your Auto Miners topped up with Coal so they never stop", "Use Extractor Pipes to feed Chests into your Auto Crafters", "Filter and Splitter Pipes sort items into the right machines … [truncated]
+       similarGames: ["buildAFactory2", "skyblock", "oneBlock", "classic_survival"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/250.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/250.js#L15-L16)

```diff
-         question: "What is Bloxd Greenville?",
-         answer: "A town life sim where you build a home, earn gold from jobs around town and hang out with other players."
+         question: "What is Bloxd Build a Factory?",
+         answer: "A factory automation race. You automate your factory, build a rocket and try to escape the dying world as fast as you can."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/250.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/250.js#L18-L19)

```diff
-         question: "How do I earn gold in Greenville?",
-         answer: "Work a job: sell ore to Nugget at the Quarry, blast buildings at the Demolition Yard, fill orders for Tillie and Timbertooth, or help out at Greenville Grocers. Keep your energy up as well, because low energy cuts your earnings."
+         question: "How do you build a rocket in Bloxd Build a Factory?",
+         answer: "Place your Rocket Ship from your inventory, then feed it resources from your factory to upgrade it stage by stage. Once it's finished, launch it to beat the game."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/250.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/250.js#L21-L22)

```diff
-         question: "Can I build my own house in Greenville?",
-         answer: "Yes! Pick one of the ready-made houses in the shop, or unlock an Empty Plot and build from scratch."
+         question: "What's the goal in Build a Factory?",
+         answer: "Launch a rocket and escape the dying world. Your final time gets saved, and the quickest launches end up on the leaderboard."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/250.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/250.js#L24-L25)

```diff
-         question: "How do I change my house in Bloxd Greenville?",
-         answer: "Unlock new houses in the Houses section of the shop, then switch to whichever one you like."
+         question: "How often does the Build a Factory world reset?",
+         answer: "Every 6 hours. After you launch, you can jump into another lobby and play again, or hang around until your world resets."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/250.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/250.js#L27-L28)

```diff
-         question: "Can my friends visit my house?",
-         answer: "Sure. Turn on Allow Entry, add friends to your whitelist, or host a party to invite everyone over. You also get to choose who's allowed to edit your home."
+         question: "What is the Persistent world in Build a Factory?",
+         answer: "It's a Build a Factory world that never resets. You can build up to 5 Auto Miners, 5 Auto Crafters and 5 Auto Harvesters per chunk, and you launch rockets to climb the leaderboard and reach the Moon."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L30-L31` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L30-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/250.js#L30-L37) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/250.js#L30-L31)

```diff
-         question: "What is the Isle of Grove?",
-         answer: "A hidden island with its own woods and fields, and only the Professor knows the way. Find him, then track down all 7 of his keepsakes for a reward you can't get anywhere else in Greenville."
+         question: "How do you get to the Moon in Build a Factory?",
+         answer: "In the Persistent world, launch a rocket. You'll land on the Moon, where you can mine Lunite. No rocket to get back? Open the shop to return home."
+       }, {
+         question: "What does Lunite do?",
+         answer: "You use it to craft Lunite Auto Miners, Auto Crafters and Auto Harvesters. They run 1.5\xd7 faster, and the Lunite Auto Crafter and Auto Harvester can sometimes give you extra items."
+       }, {
+         question: "What's the difference between Build a Factory and Build a Factory 2?",
+         answer: "Build a Factory is a race to launch a rocket in a shared world that resets. In Build a Factory 2 you get your own floating factory island that you grow at your own pace."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/251.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/251.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/251.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/251.js#L4)

```diff
-   13718: (ZZ, fZ, QZ) => {
+   13864: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/251.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/251.js#L9-L13)

```diff
-       whatIs: ["A string of unique islands, a mysterious land and 114 fish just waiting to be caught. Bloxd Fishing is a relaxing fishing simulator where you explore, catch fish and slowly uncover the secrets of the islands. Take it at your own pace. It's free, there's nothing to … [truncated]
-       howToPlay: ["Cast your line and wait for a bite. When something bites, a catch minigame kicks in. Some fish need a well-timed click, while others use a progress bar or a gravity bar. Win the minigame and the fish is yours. Every fish has its own weight and rarity, going fro … [truncated]
-       features: ["5 Islands and Lots of Fishing Spots to Explore", "114 Fish Species to Catch", "7 Rarities, from Common to Mythic", "3 Different Catch Minigames", "16 Fishing Rods, from the Rusty Rod to the Mythic Rod", "Boats, plus Luck Potions in Four Strengths", "A Bestiary t … [truncated]
-       tips: ["Sell your early catches and save up for a better rod", "Check the rod shops on each island for new rods", "Some spots don't allow every rod, so check before you cast", "Drink a Luck Potion before you fish if you're after rare catches", "Wait untill a luck event to g … [truncated]
-       similarGames: ["greenville", "skyblock", "oneBlock", "classic"],
+       whatIs: ["Build machines on your own floating island and watch them work! That's Bloxd Build a Factory 2 in one line. You mine ore, link your machines up with conveyor belts and turn a couple of drills into a massive, fully automated factory. Never played a factory game bef … [truncated]
+       howToPlay: ["Use your Workbench to make a Machine Bench. Build a Burner Drill, stick it on an ore Deposit and give it fuel, and it starts mining by itself. Belt the ore into a Crusher to turn it into Grit (that's crushed ore), then into a Smelter to make bars. From there yo … [truncated]
+       features: ["Your Own Floating Factory Island", "Conveyor Belts, Fast Belts, Splitters, Sorting Gates, Belt Lifts and Tunnels", "Drills, Crushers, Smelters, Presses, Wire Mills, Assemblers and More", "Tier Up Your Core to Unlock New Machines, Then Build the Star Spire", "Pow … [truncated]
+       tips: ["Use Deposit Seeds to grow Deposits that never run out", "Crush ore into Grit before you smelt it and you'll get twice the bars", "Teach a Sorting Gate an item and it'll send that item down its own belt", "A Power Coupler makes Crushers, Smelters and Alloy Kilns twic … [truncated]
+       similarGames: ["survivalFactory", "skyblock", "oneBlock", "classic_survival"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/251.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/251.js#L15-L16)

```diff
-         question: "What is Bloxd Fishing?",
-         answer: "A relaxing fishing game. You explore 5 islands, win catch minigames to reel in fish and fill your Bestiary with rare species."
+         question: "What is Build a Factory 2 on Bloxd?",
+         answer: "An idle factory builder. You build machines on your own floating island, connect them with conveyor belts and let them make everything for you."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/251.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/251.js#L18-L19)

```diff
-         question: "How many fish are in Bloxd Fishing?",
-         answer: "114 fish species, spread across 5 islands, in 7 rarities from Common to Mythic."
+         question: "Is Build a Factory 2 an idle factory game?",
+         answer: "Partly. Once it's set up, your factory runs by itself while you explore the Wilds or plan your next build. It pauses while you're offline and carries on where it stopped when you come back."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/251.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/251.js#L21-L22)

```diff
-         question: "How do I catch Mythic fish in Bloxd Fishing?",
-         answer: "Use a better rod, drink a Luck Potion and fish during luck events. Then cross your fingers!"
+         question: "How do I unlock new machines in Build a Factory 2?",
+         answer: "Tier up your Core by giving it the parts it asks for, like Motors and, later on, Logic Boards. Every new tier unlocks more machines and items."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/251.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/251.js#L24-L25)

```diff
-         question: "Where can I get better rods?",
-         answer: "Sell your fish for coins, then buy new rods from the rod shops on the islands."
+         question: "What's the best way to power my factory?",
+         answer: "You've got a few options. Burn Coal or Charcoal in a Generator, build Solar Panels (they keep running at night at half power), or run Volt Engines on Voltite Cells for loads of power. Add Charge Vaults to store more."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/251.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/251.js#L27-L28)

```diff
-         question: "How do I travel between islands?",
-         answer: "You start on Sunhaven. Spend coins to unlock Gloomtide, Eldermire, Embertide and Frostfell, and once an island's unlocked, use the shop to travel there."
+         question: "What are the Wilds?",
+         answer: "The land below your island. Drop down to mine rare ore, loot ruin chests for Salvage, explore the Old Works and break fallen comets for Comet Cores."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/251.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/251.js#L30-L31)

```diff
-         question: "What are the catch minigames?",
-         answer: "There are three: a timed click, a progress bar and a gravity bar. Each fish uses one of them."
+         question: "Can friends help build my factory?",
+         answer: "Definitely. Invite friends to a shared co-op island, or use /visit to have a look around other players' islands."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/252.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/252.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/252.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/252.js#L4)

```diff
-   13721: (ZZ, fZ, QZ) => {
+   13867: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/252.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/252.js#L9-L13)

```diff
-       whatIs: ["Sharp aim and quick feet are what separate top frag from instant respawn. Bloxd Cube Warfare is a fast, free block FPS where the firefights don't stop. You can play Free-For-All, Team Deathmatch or Gun Game, and you'll unlock over 15 guns along the way. If you'd r … [truncated]
-       howToPlay: ["Join a match and vote on the map. In Free-For-All it's every player for themselves. Team Deathmatch puts you on a side, and your team has to outscore the other one. Rounds last 10 minutes. Get taken down and you'll respawn with 8 seconds of invincibility, thoug … [truncated]
-       features: ["Free-For-All, Team Deathmatch and Gun Game", "Over 15 Guns, Including the AK-47, AWP, Deagle, Striker-12 and GPMG", "Killstreak Rewards Across 3 Tiers", "Place Blocks for Cover with Killstreak Rewards", "Match Modifiers: Collect Diamonds and Explosives", "Maps I … [truncated]
-       tips: ["Keep moving. Standing still makes you an easy target", "Go for headshots, especially once you've got the Goodaimer killstreak", "Use those 8 seconds of respawn invincibility to get back into position", "Stay alive to keep your killstreak going, because it resets whe … [truncated]
-       similarGames: ["frontline", "classic_survivalGuns", "infection", "skywars"],
+       whatIs: ["Build a home, earn some gold and take life at your own pace. Bloxd Greenville is a chill social sandbox and life sim set in a busy little town. You work jobs around town, buy a car, do up your house and hang out with other players, and there's no rush to do any of … [truncated]
+       howToPlay: ["You start with a free house on your own plot in town. Then pick a job: drill for ore at the Quarry and sell it to Nugget, blast buildings at the Demolition Yard, harvest crops for Tillie at Greenville Farm or chop trees for Timbertooth at the Lumber Mill. At Gr … [truncated]
+       features: ["Unlock and Switch Between Houses on Your Own Plot", "Build Your Own House on an Empty Plot", "5 Jobs to Level Up: Market, Demolition, Mining, Woodcutting and Farming", "Buy Cars at the Dealership and Call Them to You", "Fast Travel to Every Job You've Visited",  … [truncated]
+       tips: ["Rest in your bed when your energy drops. Low energy means lower earnings.", "A better bed means bigger earnings, so upgrade it when you can", "At the Quarry, press F when your backpack's full to go straight back to Nugget", "Golden crops are worth far more than plai … [truncated]
+       similarGames: ["plots", "classic_creative", "fishing", "classic"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/252.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/252.js#L15-L16)

```diff
-         question: "What is Cube Warfare?",
-         answer: "A fast block shooter with 10-minute rounds, killstreak rewards and over 15 guns to unlock."
+         question: "What is Bloxd Greenville?",
+         answer: "A town life sim where you build a home, earn gold from jobs around town and hang out with other players."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/252.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/252.js#L18-L19)

```diff
-         question: "What modes are in Cube Warfare?",
-         answer: "Free-For-All, Team Deathmatch and Gun Game. You'll be in Free-For-All by default."
+         question: "How do I earn gold in Greenville?",
+         answer: "Work a job: sell ore to Nugget at the Quarry, blast buildings at the Demolition Yard, fill orders for Tillie and Timbertooth, or help out at Greenville Grocers. Keep your energy up as well, because low energy cuts your earnings."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/252.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/252.js#L21-L22)

```diff
-         question: "How does team deathmatch work in Cube Warfare?",
-         answer: "Pick Team Deathmatch and work with your team to outscore the other side before the 10-minute round is up."
+         question: "Can I build my own house in Greenville?",
+         answer: "Yes! Pick one of the ready-made houses in the shop, or unlock an Empty Plot and build from scratch."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/252.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/252.js#L24-L25)

```diff
-         question: "What is Gun Game in Bloxd Cube Warfare?",
-         answer: "It's a mode with its own queue. Each elimination upgrades your weapon, and a final takedown with the sword wins it."
+         question: "How do I change my house in Bloxd Greenville?",
+         answer: "Unlock new houses in the Houses section of the shop, then switch to whichever one you like."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/252.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/252.js#L27-L28)

```diff
-         question: "How do I unlock new guns in Cube Warfare?",
-         answer: "Through the shop. Once they're unlocked you can take them into Free-For-All or Team Deathmatch, and Gun Game lets you try the lot."
+         question: "Can my friends visit my house?",
+         answer: "Sure. Turn on Allow Entry, add friends to your whitelist, or host a party to invite everyone over. You also get to choose who's allowed to edit your home."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L30-L43` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/252.js#L30-L31) · [Before (L30-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/252.js#L30-L43)

```diff
-         question: "How many guns are in Cube Warfare?",
-         answer: "Over 15. That includes the AK-47, AWP, M16, MP40, SKAR, Deagle and Striker-12."
-       }, {
-         question: "What are killstreaks in Cube Warfare?",
-         answer: "Rewards for taking down opponents without being eliminated, like Healthup, Hitem, Speedy and Autoblocks. There are 3 tiers, and your streak resets when you go down."
-       }, {
-         question: "What is Collect Diamonds?",
-         answer: "A match modifier for Free-For-All and Team Deathmatch. You need 30 diamonds to win in FFA, or 100 as a team. When someone's taken down they drop all their diamonds, so you can steal theirs. Shoot the diamonds placed around the map and they'll drop too. Those resp … [truncated]
-       }, {
-         question: "What is the Explosives modifier?",
-         answer: "You keep getting explosives all match, and every takedown gives you more."
-       }, {
-         question: "What maps are in Cube Warfare?",
-         answer: "Snowbase, Sienna and Cabins, among others. You get to vote for the next one."
+         question: "What is the Isle of Grove?",
+         answer: "A hidden island with its own woods and fields, and only the Professor knows the way. Find him, then track down all 7 of his keepsakes for a reward you can't get anywhere else in Greenville."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/253.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/253.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/253.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/253.js#L4)

```diff
-   13728: (ZZ, fZ, QZ) => {
+   13876: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/253.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/253.js#L9-L13)

```diff
-       whatIs: ["Capture the points, hold the line, win the fight. Bloxd Frontline is a 12v12 FPS where Red and Blue go head to head in fast domination rounds. It's free to play online and there's nothing to install. Gear up at the Armorer, pick one of 17 kits, jump in a vehicle a … [truncated]
-       howToPlay: ["You'll join Red or Blue and spawn at your base. Head to the Armorer to choose a kit, then get out there and capture the lettered points on the map. Every point you hold earns your team tickets. First team to 100 tickets takes the round. There's a timer as well, … [truncated]
-       features: ["Domination Rounds: Capture Points and Race to 100 Tickets", "17 Unique Kits, Including Combat Medic, Ninja, Juggernaut, Wrecker and Marksman", "Vehicles to Drive into Battle", "Quartermaster Buffs: Fleet Footed, Rapid Deploy, Fast Hands and Sure Grip", "Shielded … [truncated]
-       tips: ["Capture points together and hold them so your tickets keep climbing", "Try a few kits at the Armorer until you find one that fits how you play", "Play Combat Medic to keep your team in the fight", "Buy buffs early. They stop selling in the last minute of a round", " … [truncated]
-       similarGames: ["shooting", "pirates", "bedwars", "skywars"],
+       whatIs: ["A string of unique islands, a mysterious land and 114 fish just waiting to be caught. Bloxd Fishing is a relaxing fishing simulator where you explore, catch fish and slowly uncover the secrets of the islands. Take it at your own pace. It's free, there's nothing to … [truncated]
+       howToPlay: ["Cast your line and wait for a bite. When something bites, a catch minigame kicks in. Some fish need a well-timed click, while others use a progress bar or a gravity bar. Win the minigame and the fish is yours. Every fish has its own weight and rarity, going fro … [truncated]
+       features: ["5 Islands and Lots of Fishing Spots to Explore", "114 Fish Species to Catch", "7 Rarities, from Common to Mythic", "3 Different Catch Minigames", "16 Fishing Rods, from the Rusty Rod to the Mythic Rod", "Boats, plus Luck Potions in Four Strengths", "A Bestiary t … [truncated]
+       tips: ["Sell your early catches and save up for a better rod", "Check the rod shops on each island for new rods", "Some spots don't allow every rod, so check before you cast", "Drink a Luck Potion before you fish if you're after rare catches", "Wait untill a luck event to g … [truncated]
+       similarGames: ["greenville", "skyblock", "oneBlock", "classic"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/253.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/253.js#L15-L16)

```diff
-         question: "What is Bloxd Frontline?",
-         answer: "A 12v12 team shooter on Bloxd.io. You capture points, pick kits and drive vehicles to win domination rounds."
+         question: "What is Bloxd Fishing?",
+         answer: "A relaxing fishing game. You explore 5 islands, win catch minigames to reel in fish and fill your Bestiary with rare species."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/253.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/253.js#L18-L19)

```diff
-         question: "How does a team win in Bloxd Frontline?",
-         answer: "By holding points to earn tickets. The first team to reach 100 tickets wins the round."
+         question: "How many fish are in Bloxd Fishing?",
+         answer: "114 fish species, spread across 5 islands, in 7 rarities from Common to Mythic."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/253.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/253.js#L21-L22)

```diff
-         question: "What do kits do in Bloxd Frontline?",
-         answer: "They decide your weapons and abilities. Combat Medic brings strong healing, the Ninja has smoke grenades and the Juggernaut carries a belt-fed GPMG."
+         question: "How do I catch Mythic fish in Bloxd Fishing?",
+         answer: "Use a better rod, drink a Luck Potion and fish during luck events. Then cross your fingers!"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/253.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/253.js#L24-L25)

```diff
-         question: "How do I unlock new kits?",
-         answer: "Spend gold on a mystery kit draw. Draw one you already own and you'll get gems instead, which you can use to buy a specific locked kit."
+         question: "Where can I get better rods?",
+         answer: "Sell your fish for coins, then buy new rods from the rod shops on the islands."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/253.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/253.js#L27-L28)

```diff
-         question: "Does Bloxd Frontline have vehicles?",
-         answer: "Yep. They spawn at each base and around the map. Guns and explosives can destroy them, so drive carefully."
+         question: "How do I travel between islands?",
+         answer: "You start on Sunhaven. Spend coins to unlock Gloomtide, Eldermire, Embertide and Frostfell, and once an island's unlocked, use the shop to travel there."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L30-L34` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/253.js#L30-L31) · [Before (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/253.js#L30-L34)

```diff
-         question: "How is Frontline different from Cube Warfare?",
-         answer: "Frontline is 12v12 objective play with points, kits and vehicles. Cube Warfare is quicker Free-For-All, Team Deathmatch and Gun Game fights where killstreaks matter most."
-       }, {
-         question: "Can I squad up with friends in Bloxd Frontline?",
-         answer: "Yes. Party up with your friends and you'll play together as a squad."
+         question: "What are the catch minigames?",
+         answer: "There are three: a timed click, a progress bar and a gravity bar. Each fish uses one of them."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/254.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/254.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/254.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/254.js#L4)

```diff
-   13737: (ZZ, fZ, QZ) => {
+   13882: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/254.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/254.js#L9-L13)

```diff
-       whatIs: ["Set sail for messy sea fights where good timing and teamwork decide who rules the waves. In Bloxd Pirates your crew fires cannons, grabs loot and races to destroy the other team's spawn blocks. It doesn't cost a thing and it loads straight in your browser."],
-       howToPlay: ["You'll join a team, usually Red or Blue, though Classic (4 Teams) and Treasure Island have 4. Each team has spawn blocks to protect. Break the enemy's spawn blocks and they can't respawn any more, then use your Compass to hunt down the rest of their crew. Last  … [truncated]
-       features: ["Team Cannon Battles on the High Seas", "Destroy Spawn Blocks to Stop the Enemy Respawning", "26 Kits, from Swashbuckler and Pegleg to Ghost and Portalmaster", "Perks like Bridger, Leech and Inferno", "11 Maps, Including 4-Team Classic and Treasure Island", "Loot … [truncated]
-       tips: ["Fire your cannons early, then get moving while they reload", "Break the enemy's cannons and they can't fire back for a while", "Guard your spawn blocks. Once they're all gone, you can't respawn", "Switch your Compass between Nearest Player and Nearest Spawn", "Don't … [truncated]
-       similarGames: ["bedwars", "skywars", "shooting", "luckyBedwars"],
+       whatIs: ["Sharp aim and quick feet are what separate top frag from instant respawn. Bloxd Cube Warfare is a fast, free block FPS where the firefights don't stop. You can play Free-For-All, Team Deathmatch or Gun Game, and you'll unlock over 15 guns along the way. If you'd r … [truncated]
+       howToPlay: ["Join a match and vote on the map. In Free-For-All it's every player for themselves. Team Deathmatch puts you on a side, and your team has to outscore the other one. Rounds last 10 minutes. Get taken down and you'll respawn with 8 seconds of invincibility, thoug … [truncated]
+       features: ["Free-For-All, Team Deathmatch and Gun Game", "Over 15 Guns, Including the AK-47, AWP, Deagle, Striker-12 and GPMG", "Killstreak Rewards Across 3 Tiers", "Place Blocks for Cover with Killstreak Rewards", "Match Modifiers: Collect Diamonds and Explosives", "Maps I … [truncated]
+       tips: ["Keep moving. Standing still makes you an easy target", "Go for headshots, especially once you've got the Goodaimer killstreak", "Use those 8 seconds of respawn invincibility to get back into position", "Stay alive to keep your killstreak going, because it resets whe … [truncated]
+       similarGames: ["frontline", "classic_survivalGuns", "infection", "skywars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/254.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/254.js#L15-L16)

```diff
-         question: "What is Bloxd Pirates?",
-         answer: "A team battle mode where pirate crews clash in chaotic sea fights, with cannons, kits and loot."
+         question: "What is Cube Warfare?",
+         answer: "A fast block shooter with 10-minute rounds, killstreak rewards and over 15 guns to unlock."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/254.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/254.js#L18-L19)

```diff
-         question: "How do you win in Bloxd Pirates?",
-         answer: "Destroy every one of the enemy team's spawn blocks so they can't respawn, then take down whoever's left. The last team standing wins."
+         question: "What modes are in Cube Warfare?",
+         answer: "Free-For-All, Team Deathmatch and Gun Game. You'll be in Free-For-All by default."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/254.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/254.js#L21-L22)

```diff
-         question: "How do cannons work in Bloxd Pirates?",
-         answer: "Click your team's coloured glass to fire. Each cannon takes 15 seconds to reload, and you can break enemy cannons to knock them out for a while."
+         question: "How does team deathmatch work in Cube Warfare?",
+         answer: "Pick Team Deathmatch and work with your team to outscore the other side before the 10-minute round is up."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/254.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/254.js#L24-L25)

```diff
-         question: "Which kits can I pick in Bloxd Pirates?",
-         answer: "There are 26, each with its own items or powers. The Scout can double jump, the Scoundrel can go invisible and the Portalmaster makes portals. You pick one in the lobby and unlock more with Gold or gems."
+         question: "What is Gun Game in Bloxd Cube Warfare?",
+         answer: "It's a mode with its own queue. Each elimination upgrades your weapon, and a final takedown with the sword wins it."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/254.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/254.js#L27-L28)

```diff
-         question: "How do I get Gold in Bloxd Pirates?",
-         answer: "A win is worth 25 Gold. You also get 5 Gold for every spawn block you break and every final kill."
+         question: "How do I unlock new guns in Cube Warfare?",
+         answer: "Through the shop. Once they're unlocked you can take them into Free-For-All or Team Deathmatch, and Gun Game lets you try the lot."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L30-L31` → after: `L30-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L30-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/254.js#L30-L43) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/254.js#L30-L31)

```diff
-         question: "What maps are in Bloxd Pirates?",
-         answer: "There are 11: Classic, Classic (4 Teams), Scurvy Shore, Cutthroat Cliffs, Treasure Island, Double Trouble, Stowaway Seas, Woesome Waters, Cannon Storm, Scorched Sails and Dynasty Docks."
+         question: "How many guns are in Cube Warfare?",
+         answer: "Over 15. That includes the AK-47, AWP, M16, MP40, SKAR, Deagle and Striker-12."
+       }, {
+         question: "What are killstreaks in Cube Warfare?",
+         answer: "Rewards for taking down opponents without being eliminated, like Healthup, Hitem, Speedy and Autoblocks. There are 3 tiers, and your streak resets when you go down."
+       }, {
+         question: "What is Collect Diamonds?",
+         answer: "A match modifier for Free-For-All and Team Deathmatch. You need 30 diamonds to win in FFA, or 100 as a team. When someone's taken down they drop all their diamonds, so you can steal theirs. Shoot the diamonds placed around the map and they'll drop too. Those resp … [truncated]
+       }, {
+         question: "What is the Explosives modifier?",
+         answer: "You keep getting explosives all match, and every takedown gives you more."
+       }, {
+         question: "What maps are in Cube Warfare?",
+         answer: "Snowbase, Sienna and Cabins, among others. You get to vote for the next one."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/255.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/255.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/255.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/255.js#L4)

```diff
-   13746: (ZZ, fZ, QZ) => {
+   13885: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/255.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/255.js#L9-L13)

```diff
-       whatIs: ["Don't get infected... or do. Bloxd Infection is a humans vs zombies game where the virus spreads fast and anyone could end up against you. As a human you're racing through obstacles to escape. As a zombie you're part of the horde trying to stop them getting away." … [truncated]
-       howToPlay: ["Everyone starts out human. After 15 seconds, 3 players turn into the first zombies. Humans follow the arrows and get through the obstacles before the zombies catch up. If a zombie takes you down, that's it, you're infected and on the zombie team now.", "Humans  … [truncated]
-       features: ["Up to 18 Players per Match", "Play as Humans or Zombies", "9 Human Kits, Including Veteran, Medic, Scout and Bombardier", "5 Zombie Kits, Including Sprinter, Tank, Puker and Bomber", "Unlock New Sections and Buy Guns with Points", "6 Maps: Hospital, Bunker, Subw … [truncated]
-       tips: ["Stick together as humans. Zombies find it much harder to pick you off", "Shoot the diamonds for extra points. They'll come back after a while", "Grab a gun at a gun station as soon as you can afford one", "The Medic kit lets you heal yourself and your teammates", "P … [truncated]
-       similarGames: ["murderMystery", "containmentBreach", "shooting", "hideseek"],
+       whatIs: ["Capture the points, hold the line, win the fight. Bloxd Frontline is a 12v12 FPS where Red and Blue go head to head in fast domination rounds. It's free to play online and there's nothing to install. Gear up at the Armorer, pick one of 17 kits, jump in a vehicle a … [truncated]
+       howToPlay: ["You'll join Red or Blue and spawn at your base. Head to the Armorer to choose a kit, then get out there and capture the lettered points on the map. Every point you hold earns your team tickets. First team to 100 tickets takes the round. There's a timer as well, … [truncated]
+       features: ["Domination Rounds: Capture Points and Race to 100 Tickets", "17 Unique Kits, Including Combat Medic, Ninja, Juggernaut, Wrecker and Marksman", "Vehicles to Drive into Battle", "Quartermaster Buffs: Fleet Footed, Rapid Deploy, Fast Hands and Sure Grip", "Shielded … [truncated]
+       tips: ["Capture points together and hold them so your tickets keep climbing", "Try a few kits at the Armorer until you find one that fits how you play", "Play Combat Medic to keep your team in the fight", "Buy buffs early. They stop selling in the last minute of a round", " … [truncated]
+       similarGames: ["shooting", "pirates", "bedwars", "skywars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/255.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/255.js#L15-L16)

```diff
-         question: "What is Bloxd Infection?",
-         answer: "A humans vs zombies mode for up to 18 players. Humans try to escape through maps full of obstacles, and zombies try to infect everyone before they do."
+         question: "What is Bloxd Frontline?",
+         answer: "A 12v12 team shooter on Bloxd.io. You capture points, pick kits and drive vehicles to win domination rounds."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/255.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/255.js#L18-L19)

```diff
-         question: "How does the infection spread in Bloxd Infection?",
-         answer: "Humans follow the arrows and get past the obstacles while zombies chase them. Anyone a zombie takes down becomes a zombie too."
+         question: "How does a team win in Bloxd Frontline?",
+         answer: "By holding points to earn tickets. The first team to reach 100 tickets wins the round."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/255.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/255.js#L21-L22)

```diff
-         question: "How do humans win?",
-         answer: "Get through all the obstacles and escape before you're infected."
+         question: "What do kits do in Bloxd Frontline?",
+         answer: "They decide your weapons and abilities. Combat Medic brings strong healing, the Ninja has smoke grenades and the Juggernaut carries a belt-fed GPMG."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/255.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/255.js#L24-L25)

```diff
-         question: "How do zombies win?",
-         answer: "By infecting every human before they escape."
+         question: "How do I unlock new kits?",
+         answer: "Spend gold on a mystery kit draw. Draw one you already own and you'll get gems instead, which you can use to buy a specific locked kit."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/255.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/255.js#L27-L28)

```diff
-         question: "How are points earned?",
-         answer: "Humans get 100 points for taking down a zombie and 25 for an assist, plus extra for shooting diamonds."
+         question: "Does Bloxd Frontline have vehicles?",
+         answer: "Yep. They spawn at each base and around the map. Guns and explosives can destroy them, so drive carefully."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/255.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/255.js#L30-L31)

```diff
-         question: "What kits are in Bloxd Infection?",
-         answer: "Humans can pick kits like Veteran, who starts with an AK-47, or Scout, who has a sniper rifle. On the zombie side there's Puker, who can puke acid, and Tank, who has more health. Win awards to earn gold for the kit shop."
+         question: "How is Frontline different from Cube Warfare?",
+         answer: "Frontline is 12v12 objective play with points, kits and vehicles. Cube Warfare is quicker Free-For-All, Team Deathmatch and Gun Game fights where killstreaks matter most."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/255.js#L33-L34) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/255.js#L33-L34)

```diff
-         question: "What's the player limit in Infection?",
-         answer: "18 players per match."
+         question: "Can I squad up with friends in Bloxd Frontline?",
+         answer: "Yes. Party up with your friends and you'll play together as a squad."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/256.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/256.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/256.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/256.js#L4)

```diff
-   13752: (ZZ, fZ, QZ) => {
+   13892: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/256.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/256.js#L9-L13)

```diff
-       whatIs: ["Trust no one. In Bloxd Murder Mystery friends go quiet, roles stay secret and every round turns into a guessing game full of twists and close calls. It's a social deduction game for up to 12 players. Can you work out who the Murderer is before it's too late?"],
-       howToPlay: ["When a round starts, everyone gets a secret role. Most of you will be Innocents, and your job is simply to stay alive as long as you can. One player is the Detective and gets a gun to find and stop the Murderer. And one player is the Murderer. They get their we … [truncated]
-       features: ["Up to 12 Players per Round", "Three Secret Roles: Innocent, Detective and Murderer", "Collect Moonstone to Earn a Gun", "4 Maps That Change Every Round: Mansion, Laboratory, Dinosaur and Water Park", "Map Secrets like Trapdoors, Poisoned Water, Reactor Doors and … [truncated]
-       tips: ["As an Innocent, keep moving and pick up Moonstone whenever you can", "Watch how people act. The Murderer will be trying to blend in", "As the Detective, only shoot when you're sure", "If the Detective goes down, grab that dropped gun", "As the Murderer, catch player … [truncated]
-       similarGames: ["hideseek", "infection", "horrorHotel", "ninetyNineNights"],
+       whatIs: ["Set sail for messy sea fights where good timing and teamwork decide who rules the waves. In Bloxd Pirates your crew fires cannons, grabs loot and races to destroy the other team's spawn blocks. It doesn't cost a thing and it loads straight in your browser."],
+       howToPlay: ["You'll join a team, usually Red or Blue, though Classic (4 Teams) and Treasure Island have 4. Each team has spawn blocks to protect. Break the enemy's spawn blocks and they can't respawn any more, then use your Compass to hunt down the rest of their crew. Last  … [truncated]
+       features: ["Team Cannon Battles on the High Seas", "Destroy Spawn Blocks to Stop the Enemy Respawning", "26 Kits, from Swashbuckler and Pegleg to Ghost and Portalmaster", "Perks like Bridger, Leech and Inferno", "11 Maps, Including 4-Team Classic and Treasure Island", "Loot … [truncated]
+       tips: ["Fire your cannons early, then get moving while they reload", "Break the enemy's cannons and they can't fire back for a while", "Guard your spawn blocks. Once they're all gone, you can't respawn", "Switch your Compass between Nearest Player and Nearest Spawn", "Don't … [truncated]
+       similarGames: ["bedwars", "skywars", "shooting", "luckyBedwars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/256.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/256.js#L15-L16)

```diff
-         question: "What is Bloxd Murder Mystery?",
-         answer: "A social deduction mode. One player is secretly the Murderer, one is the Detective, and everyone else tries to survive and work out who the Murderer is."
+         question: "What is Bloxd Pirates?",
+         answer: "A team battle mode where pirate crews clash in chaotic sea fights, with cannons, kits and loot."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/256.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/256.js#L18-L19)

```diff
-         question: "What are the roles in Murder Mystery?",
-         answer: "Innocents try to stay alive. The Detective tries to find and stop the Murderer. The Murderer tries to take out every other player."
+         question: "How do you win in Bloxd Pirates?",
+         answer: "Destroy every one of the enemy team's spawn blocks so they can't respawn, then take down whoever's left. The last team standing wins."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/256.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/256.js#L21-L22)

```diff
-         question: "Who wins a round of Murder Mystery?",
-         answer: "If the Murderer takes out all the Innocents, they win. Everyone else wins by stopping the Murderer or surviving until the 4-minute timer runs out."
+         question: "How do cannons work in Bloxd Pirates?",
+         answer: "Click your team's coloured glass to fire. Each cannon takes 15 seconds to reload, and you can break enemy cannons to knock them out for a while."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/256.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/256.js#L24-L25)

```diff
-         question: "How do I get a gun?",
-         answer: "Collect 10 Moonstone, or pick up the Detective's gun if it's been dropped. On the Dinosaur map the dino might hand you one too."
+         question: "Which kits can I pick in Bloxd Pirates?",
+         answer: "There are 26, each with its own items or powers. The Scout can double jump, the Scoundrel can go invisible and the Portalmaster makes portals. You pick one in the lobby and unlock more with Gold or gems."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/256.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/256.js#L27-L28)

```diff
-         question: "How long is a round?",
-         answer: "4 minutes."
+         question: "How do I get Gold in Bloxd Pirates?",
+         answer: "A win is worth 25 Gold. You also get 5 Gold for every spawn block you break and every final kill."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L30-L37` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/256.js#L30-L31) · [Before (L30-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/256.js#L30-L37)

```diff
-         question: "How many people do you need to play Murder Mystery?",
-         answer: "You need at least 2 to start, and a round can hold up to 12."
-       }, {
-         question: "Can I play Murder Mystery with friends?",
-         answer: "Yes. Jump into the same game and see which of you spots the Murderer first."
-       }, {
-         question: "How do I earn gold?",
-         answer: "Survive, collect Moonstone, stop the Murderer or win as the Murderer. Rewards only kick in when there are at least 5 players in the game."
+         question: "What maps are in Bloxd Pirates?",
+         answer: "There are 11: Classic, Classic (4 Teams), Scurvy Shore, Cutthroat Cliffs, Treasure Island, Double Trouble, Stowaway Seas, Woesome Waters, Cannon Storm, Scorched Sails and Dynasty Docks."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/257.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/257.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775)

#### 1. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/257.js#L4)

```diff
-   13754: (ZZ, fZ, QZ) => {
+   13895: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/257.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/257.js#L9-L13)

```diff
-       whatIs: ["Can your team last 99 nights of darkness? Bloxd Escape the Forest is a co-op horror survival game for teams of up to 6, and you can jump in for free straight from your browser. Make camp, keep the fire going, search for the missing children and watch out for whate … [truncated]
-       howToPlay: ["Your team starts around the campfire. During the day you'll gather wood, hunt Pigs and Cows for meat and explore the landmarks dotted around the forest. Throw fuel into the fire to level it up. Each new level unlocks crafting recipes and helps you find the lost … [truncated]
-       features: ["Co-op with Up to 6 Players", "Survive 99 Nights, Then See How Much Longer You Can Last", "Level Up the Campfire to Unlock New Recipes", "Rescue the Lost Kids and Send Them Home", "Quests from the Travelling Trader and Maverick the Wizard", "Explore Landmarks lik … [truncated]
-       tips: ["Keep the fire fuelled. It's your best protection at night", "Cook Raw Morsels and Steak on the fire before you eat them", 'Get back to camp as soon as you see "Night Approaches"', "Bring Monster Hearts to the fire to reach the higher levels", "Place your Radar near  … [truncated]
-       similarGames: ["horrorHotel", "containmentBreach", "classic_survivalDayNight", "backrooms"],
+       whatIs: ["Don't get infected... or do. Bloxd Infection is a humans vs zombies game where the virus spreads fast and anyone could end up against you. As a human you're racing through obstacles to escape. As a zombie you're part of the horde trying to stop them getting away." … [truncated]
+       howToPlay: ["Everyone starts out human. After 15 seconds, 3 players turn into the first zombies. Humans follow the arrows and get through the obstacles before the zombies catch up. If a zombie takes you down, that's it, you're infected and on the zombie team now.", "Humans  … [truncated]
+       features: ["Up to 18 Players per Match", "Play as Humans or Zombies", "9 Human Kits, Including Veteran, Medic, Scout and Bombardier", "5 Zombie Kits, Including Sprinter, Tank, Puker and Bomber", "Unlock New Sections and Buy Guns with Points", "6 Maps: Hospital, Bunker, Subw … [truncated]
+       tips: ["Stick together as humans. Zombies find it much harder to pick you off", "Shoot the diamonds for extra points. They'll come back after a while", "Grab a gun at a gun station as soon as you can afford one", "The Medic kit lets you heal yourself and your teammates", "P … [truncated]
+       similarGames: ["murderMystery", "containmentBreach", "shooting", "hideseek"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/257.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/257.js#L15-L16)

```diff
-         question: "What is Bloxd Escape the Forest?",
-         answer: "A co-op horror survival mode for up to 6 players. You team up, survive 99 nights, rescue the lost kids and send them home through the portal."
+         question: "What is Bloxd Infection?",
+         answer: "A humans vs zombies mode for up to 18 players. Humans try to escape through maps full of obstacles, and zombies try to infect everyone before they do."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/257.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/257.js#L18-L19)

```diff
-         question: "In Escape the Forest, how do you survive 99 nights?",
-         answer: "Keep the campfire fuelled and stay close to it at night, because monsters are scared of fire. Level the fire up, cook your food and stick with your team."
+         question: "How does the infection spread in Bloxd Infection?",
+         answer: "Humans follow the arrows and get past the obstacles while zombies chase them. Anyone a zombie takes down becomes a zombie too."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/257.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/257.js#L21-L22)

```diff
-         question: "How many players can team up in Escape the Forest?",
-         answer: "Up to 6 in each game, and others can join to spectate."
+         question: "How do humans win?",
+         answer: "Get through all the obstacles and escape before you're infected."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/257.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/257.js#L24-L25)

```diff
-         question: "Where are the lost kids?",
-         answer: "Out in the forest. Level up your fire to find more of them, then go searching. Every kid you find adds to your day count."
+         question: "How do zombies win?",
+         answer: "By infecting every human before they escape."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/257.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/257.js#L27-L28)

```diff
-         question: "What happens if you go down?",
-         answer: "A teammate can revive you with a Revive Splash Potion. You can fire a Call for Help flare too, and the Respawn Pod can bring back players who die."
+         question: "How are points earned?",
+         answer: "Humans get 100 points for taking down a zombie and 25 for an assist, plus extra for shooting diamonds."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/257.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/257.js#L30-L31)

```diff
-         question: "How do you escape the forest?",
-         answer: "Follow Maverick the wizard's guidance to the frozen forest, collect the portal keystones, open the portal and send the kids home."
+         question: "What kits are in Bloxd Infection?",
+         answer: "Humans can pick kits like Veteran, who starts with an AK-47, or Scout, who has a sniper rifle. On the zombie side there's Puker, who can puke acid, and Tank, who has more health. Win awards to earn gold for the kit shop."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/257.js#L33-L34) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/257.js#L33-L34)

```diff
-         question: "Is there anything after night 99?",
-         answer: "You've beaten the challenge by then, but how much longer can you survive? Your best number of nights survived shows on your nametag."
+         question: "What's the player limit in Infection?",
+         answer: "18 players per match."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/258.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/258.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44)

#### 1. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/258.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/258.js#L4)

```diff
-   13761: (ZZ, fZ, QZ) => {
+   13899: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/258.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/258.js#L9-L13)

```diff
-       whatIs: ["Something's broken loose in an abandoned research lab, and your squad has been sent in to deal with it. Bloxd Containment Breach is a co-op PvE survival horror shooter. You fight through the infested halls, contain the anomaly before the breach spreads, and then t … [truncated]
-       howToPlay: ["Get your squad together in the lobby and visit the Loadout NPC. That's where you choose a primary gun, a secondary, throwables, healing items, armour and a perk. Then step onto a queue pad: Normal takes up to 6 players and Hard takes up to 4. You need at least  … [truncated]
-       features: ["Normal (Up to 6 Players) and Hard (Up to 4 Players) Difficulties", "A New Chain of Lab Rooms Every Run", "9 Anomaly Bosses to Find and Contain", "Encounters That Adapt as You Play", "Loadouts with Guns, Throwables, Healing, Armour and Perks", "Upgrade Your Gear  … [truncated]
-       tips: ["Stick with your squad. Being alone in the dark is how you go down", "Carry splash healing potions so you can revive teammates", "Open every loot chest you come across", "Turned into a ghost? Use Open Path to help your team", "Contain anomalies to earn boss parts for … [truncated]
-       similarGames: ["ninetyNineNights", "horrorHotel", "infection", "backrooms"],
+       whatIs: ["Trust no one. In Bloxd Murder Mystery friends go quiet, roles stay secret and every round turns into a guessing game full of twists and close calls. It's a social deduction game for up to 12 players. Can you work out who the Murderer is before it's too late?"],
+       howToPlay: ["When a round starts, everyone gets a secret role. Most of you will be Innocents, and your job is simply to stay alive as long as you can. One player is the Detective and gets a gun to find and stop the Murderer. And one player is the Murderer. They get their we … [truncated]
+       features: ["Up to 12 Players per Round", "Three Secret Roles: Innocent, Detective and Murderer", "Collect Moonstone to Earn a Gun", "4 Maps That Change Every Round: Mansion, Laboratory, Dinosaur and Water Park", "Map Secrets like Trapdoors, Poisoned Water, Reactor Doors and … [truncated]
+       tips: ["As an Innocent, keep moving and pick up Moonstone whenever you can", "Watch how people act. The Murderer will be trying to blend in", "As the Detective, only shoot when you're sure", "If the Detective goes down, grab that dropped gun", "As the Murderer, catch player … [truncated]
+       similarGames: ["hideseek", "infection", "horrorHotel", "ninetyNineNights"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/258.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/258.js#L15-L16)

```diff
-         question: "What is Bloxd Containment Breach?",
-         answer: "A co-op PvE horror shooter. Your squad fights through an abandoned research lab to find and contain a dangerous anomaly."
+         question: "What is Bloxd Murder Mystery?",
+         answer: "A social deduction mode. One player is secretly the Murderer, one is the Detective, and everyone else tries to survive and work out who the Murderer is."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/258.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/258.js#L18-L19)

```diff
-         question: "How many players can play Containment Breach?",
-         answer: "Up to 6 on Normal, or up to 4 on Hard."
+         question: "What are the roles in Murder Mystery?",
+         answer: "Innocents try to stay alive. The Detective tries to find and stop the Murderer. The Murderer tries to take out every other player."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/258.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/258.js#L21-L22)

```diff
-         question: "Can I play Containment Breach solo?",
-         answer: "Not on your own, sorry. A run needs at least 2 players, so bring a friend or team up with someone in the lobby."
+         question: "Who wins a round of Murder Mystery?",
+         answer: "If the Murderer takes out all the Innocents, they win. Everyone else wins by stopping the Murderer or surviving until the 4-minute timer runs out."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/258.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/258.js#L24-L25)

```diff
-         question: "What happens when you go down in Containment Breach?",
-         answer: "You become a ghost until a teammate revives you with a splash healing potion. If everyone ends up as a ghost, the run is lost."
+         question: "How do I get a gun?",
+         answer: "Collect 10 Moonstone, or pick up the Detective's gun if it's been dropped. On the Dinosaur map the dino might hand you one too."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/258.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/258.js#L27-L28)

```diff
-         question: "How do I upgrade guns in Containment Breach?",
-         answer: "Go to the Loadout NPC and spend gold and boss parts there. Gold comes from kills, and your squad gets a boss part every time it contains an anomaly."
+         question: "How long is a round?",
+         answer: "4 minutes."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L30-L31` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L30-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/258.js#L30-L37) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/258.js#L30-L31)

```diff
-         question: "Can I choose which anomaly I fight?",
-         answer: "Yes. Buy a Locator from the Locator NPC and arm it before you deploy. It shatters after one use."
+         question: "How many people do you need to play Murder Mystery?",
+         answer: "You need at least 2 to start, and a round can hold up to 12."
+       }, {
+         question: "Can I play Murder Mystery with friends?",
+         answer: "Yes. Jump into the same game and see which of you spots the Murderer first."
+       }, {
+         question: "How do I earn gold?",
+         answer: "Survive, collect Moonstone, stop the Murderer or win as the Murderer. Rewards only kick in when there are at least 5 players in the game."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/259.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/259.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/259.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/259.js#L4)

```diff
-   13763: (ZZ, fZ, QZ) => {
+   13905: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/259.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/259.js#L9-L13)

```diff
-       whatIs: ["You might not be the only one checking in. Bloxd Horror Hotel sends you down an infinite hallway of hotel rooms, collecting items so you can level up and decorate a room of your own. Anyone can play for free, straight from a browser tab. Just be careful what's wai … [truncated]
-       howToPlay: ["Your stay starts in a tiny room, so first things first: go and complain to the manager. The first upgrade is free. After that, upgrades cost items, beginning with a red bed you'll have to \"borrow\" from someone else's room. Head down the corridor to find what  … [truncated]
-       features: ["An Infinite Hallway of Hotel Rooms to Explore", "Forest, Mining, Maze and Buried Treasure Rooms", "Quirky Guests Who Need Your Help", "Upgrade Your Room All the Way to Level 22", "Pick from a Range of Room Colours", "Invite Friends and Control PvP, Visitors and  … [truncated]
-       tips: ["Talk to the manager first and grab your free room upgrade", "Check what your next upgrade costs, then go looking for those items in other rooms", "Help guests with their requests, like the thirsty guest in the desert room", "Use the home button on the left to fast t … [truncated]
-       similarGames: ["ninetyNineNights", "containmentBreach", "backrooms", "murderMystery"],
+       whatIs: ["Can your team last 99 nights of darkness? Bloxd Escape the Forest is a co-op horror survival game for teams of up to 6, and you can jump in for free straight from your browser. Make camp, keep the fire going, search for the missing children and watch out for whate … [truncated]
+       howToPlay: ["Your team starts around the campfire. During the day you'll gather wood, hunt Pigs and Cows for meat and explore the landmarks dotted around the forest. Throw fuel into the fire to level it up. Each new level unlocks crafting recipes and helps you find the lost … [truncated]
+       features: ["Co-op with Up to 6 Players", "Survive 99 Nights, Then See How Much Longer You Can Last", "Level Up the Campfire to Unlock New Recipes", "Rescue the Lost Kids and Send Them Home", "Quests from the Travelling Trader and Maverick the Wizard", "Explore Landmarks lik … [truncated]
+       tips: ["Keep the fire fuelled. It's your best protection at night", "Cook Raw Morsels and Steak on the fire before you eat them", 'Get back to camp as soon as you see "Night Approaches"', "Bring Monster Hearts to the fire to reach the higher levels", "Place your Radar near  … [truncated]
+       similarGames: ["horrorHotel", "containmentBreach", "classic_survivalDayNight", "backrooms"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/259.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/259.js#L15-L16)

```diff
-         question: "What is Bloxd Horror Hotel?",
-         answer: "A spooky exploration game. You wander an endless hotel, collect items from other rooms and use them to upgrade and decorate your own."
+         question: "What is Bloxd Escape the Forest?",
+         answer: "A co-op horror survival mode for up to 6 players. You team up, survive 99 nights, rescue the lost kids and send them home through the portal."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/259.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/259.js#L18-L19)

```diff
-         question: "Does Horror Hotel really have infinite rooms?",
-         answer: "It does. The hallway just keeps going, with bedrooms, forests, mines, mazes and buried treasure rooms to find. There's even a secret room hidden somewhere."
+         question: "In Escape the Forest, how do you survive 99 nights?",
+         answer: "Keep the campfire fuelled and stay close to it at night, because monsters are scared of fire. Level the fire up, cook your food and stick with your team."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/259.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/259.js#L21-L22)

```diff
-         question: "How do I upgrade my room in Horror Hotel?",
-         answer: "Talk to the manager. The first upgrade's free, then each level costs items you find around the hotel, starting with a red bed."
+         question: "How many players can team up in Escape the Forest?",
+         answer: "Up to 6 in each game, and others can join to spectate."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/259.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/259.js#L24-L25)

```diff
-         question: "What is the max room level in Horror Hotel?",
-         answer: "Level 22. Once you hit it, your room is maxed out."
+         question: "Where are the lost kids?",
+         answer: "Out in the forest. Level up your fire to find more of them, then go searching. Every kid you find adds to your day count."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/259.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/259.js#L27-L28)

```diff
-         question: "Can friends visit my hotel room?",
-         answer: "Yes, as long as their room level is high enough. You can also choose whether to allow visitors, editors and PvP."
+         question: "What happens if you go down?",
+         answer: "A teammate can revive you with a Revive Splash Potion. You can fire a Call for Help flare too, and the Respawn Pod can bring back players who die."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L30-L31` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/259.js#L30-L34) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/259.js#L30-L31)

```diff
-         question: "Is Horror Hotel scary?",
-         answer: "A bit! It's spooky, with odd guests, eerie sounds and a skinwalker lurking about. It's creepy rather than gory, and you can explore at your own pace."
+         question: "How do you escape the forest?",
+         answer: "Follow Maverick the wizard's guidance to the frozen forest, collect the portal keystones, open the portal and send the kids home."
+       }, {
+         question: "Is there anything after night 99?",
+         answer: "You've beaten the challenge by then, but how much longer can you survive? Your best number of nights survived shows on your nametag."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/260.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/260.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/260.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/260.js#L4)

```diff
-   13827: (ZZ, fZ, QZ) => {
+   13911: (hh, bh, Bh) => {
```
