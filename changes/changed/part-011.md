# Changed — Bundle Modifications Report (Part 011 / 100)

- **Updated at**: `2026-12-30T01:02 JST`
- **Part**: `11 / 100` (**318** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/128.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/128.js` (142 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc)

#### 129. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18688-L18689` → after: `L2104-L2109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2104-L2109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/128.js#L2104-L2109) · [Before (L18688-L18689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/128.js#L18688-L18689)

```diff
-       setRemember: ZZ => {
-         JZ.setRemember(ZZ)
+       kh = {
+         "Wood Helmet": [163, 120, 69],
+         "Wood Chestplate": [163, 120, 69],
+         "Wood Leggings": [163, 120, 69],
+         "Wood Boots": [163, 120, 69],
+         "Wood Gauntlets": [163, 120, 69]
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18691-L18739` → after: `L2111-L2272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2111-L2272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/128.js#L2111-L2272) · [Before (L18691-L18739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/128.js#L18691-L18739)

```diff
-     }
-   }
-   async function bZ(ZZ, fZ) {
-     var QZ;
-     let {
-       provider: aZ,
-       key: sZ,
-       baseUrl: pZ,
-       modelName: yZ
-     } = ZZ;
-     const rZ = null !== (QZ = null === yZ || void 0 === yZ ? void 0 : yZ.trim()) && void 0 !== QZ ? QZ : "";
-     let NZ = [];
-     try {
-       NZ = (await CZ(aZ, sZ, pZ).check(fZ)).models
-     } catch (gZ) {
-       if (!("custom" === aZ && gZ instanceof GZ.b && ("failed" === gZ.problem || "noModel" === gZ.problem))) throw gZ
- ... (33 more removed lines; see GitHub link above)
+   },
+   10438: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh
+     });
+     const xh = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+ ... (146 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18757-L18769` → after: `L2275-L2290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2275-L2290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/128.js#L2275-L2290) · [Before (L18757-L18769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/128.js#L18757-L18769)

```diff
-     var NZ, gZ, IZ
-   }
- }, 10116: (ZZ, fZ, QZ) => {
-   QZ.d(fZ, {
-     b: () => IZ,
-     c: () => pZ,
-     g: () => yZ
-   });
-   QZ(10108);
-   var aZ = QZ(74),
-     sZ = QZ(8338),
-     GZ = QZ(1395);
-   const pZ = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
+   },
+   10266: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => fh,
+       g: () => Xh,
+       i: () => Hh,
+       j: () => oh,
+       n: () => Wh
+     });
+     var xh = Bh(10274),
+       Vh = Bh(10283),
+       kh = Bh(10281),
+       Oh = Bh(119);
+     const vh = new Set(["Air", "Unloaded", "temp"]),
+       Zh = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       Rh = new Set(xh.g);
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18771-L18773` → after: `L2292-L2295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2292-L2295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/128.js#L2292-L2295) · [Before (L18771-L18773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/128.js#L18771-L18773)

```diff
-   function yZ(ZZ, fZ) {
-     return ZZ === fZ ? ZZ : `${ZZ} (${fZ})`
-   }
+     function nh(hh) {
+       var bh;
+       return !vh.has(hh) && !Zh.test(hh) && (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.name) === hh
+     }
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18775-L18787` → after: `L2297-L2298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2297-L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/128.js#L2297-L2298) · [Before (L18775-L18787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/128.js#L18775-L18787)

```diff
-   function rZ(ZZ) {
-     const fZ = [];
-     let QZ = 0;
-     for (const aZ of ZZ.matchAll(pZ)) {
-       aZ.index > QZ && fZ.push(ZZ.slice(QZ, aZ.index));
-       const [, sZ, pZ, rZ, NZ, gZ, IZ] = aZ;
-       void 0 !== sZ ? fZ.push(yZ(sZ, pZ)) : void 0 !== rZ || void 0 !== NZ ? fZ.push((0, GZ.jsx)("strong", {
-         children: null !== rZ && void 0 !== rZ ? rZ : NZ
-       }, aZ.index)) : void 0 !== gZ ? fZ.push((0, GZ.jsx)("em", {
-         children: gZ
-       }, aZ.index)) : fZ.push((0, GZ.jsx)("code", {
-         children: IZ
-       }, aZ.index)), QZ = aZ.index + aZ[0].length
+     function oh(hh) {
+       return Rh.has(hh)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18792-L18803` → after: `L2301-L2304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2301-L2304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/128.js#L2301-L2304) · [Before (L18792-L18803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/128.js#L18792-L18803)

```diff
-   function NZ(ZZ, fZ) {
-     let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-     const aZ = ZZ.map(((ZZ, fZ) => (0, GZ.jsxs)("li", {
-       children: [rZ(ZZ.text), ZZ.children.length > 0 && NZ(ZZ.children, !1)]
-     }, fZ)));
-     return fZ ? (0, GZ.jsx)("ol", {
-       start: QZ,
-       children: aZ
-     }) : (0, GZ.jsx)("ul", {
-       children: aZ
-     })
-   }
+     function Wh(hh) {
+       return nh(hh) || oh(hh)
+     }
+     const Th = ["SuperGem", "MemberCore"];
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18805-L18852` → after: `L2306-L2307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2306-L2307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/128.js#L2306-L2307) · [Before (L18805-L18852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/128.js#L18805-L18852)

```diff
-   function gZ(ZZ, fZ) {
-     switch (ZZ.kind) {
-       case "heading":
-         return ZZ.level <= 2 ? (0, GZ.jsx)("h3", {
-           children: rZ(ZZ.text)
-         }, fZ) : (0, GZ.jsx)("h4", {
-           children: rZ(ZZ.text)
-         }, fZ);
-       case "paragraph":
-         return (0, GZ.jsx)("p", {
-           children: rZ(ZZ.text)
-         }, fZ);
-       case "list":
-         return (0, GZ.jsx)(aZ.Fragment, {
-           children: NZ(ZZ.items, ZZ.ordered)
-         }, fZ);
- ... (32 more removed lines; see GitHub link above)
+     function Hh(hh) {
+       return Th.includes(hh)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18854` → after: `L2309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/128.js#L2309) · [Before (L18854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/128.js#L18854)

```diff
-   }
+     let th = null;
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18856-L18888` → after: `L2311-L2313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2311-L2313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/128.js#L2311-L2313) · [Before (L18856-L18888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/128.js#L18856-L18888)

```diff
-   function IZ(ZZ) {
-     let {
-       markdown: fZ
-     } = ZZ, QZ = 0;
-     return (0, GZ.jsx)("div", {
-       className: "StudioAiAnswerText",
-       children: (0, sZ.A)(fZ).map(((ZZ, fZ) => {
-         if ("list" !== ZZ.kind || !ZZ.ordered) return QZ = 0, gZ(ZZ, fZ);
-         const sZ = QZ + 1;
-         return QZ += ZZ.items.length, (0, GZ.jsx)(aZ.Fragment, {
-           children: NZ(ZZ.items, !0, sZ)
-         }, fZ)
-       }))
-     })
-   }
- }, 8403: (ZZ, fZ, QZ) => {
- ... (17 more removed lines; see GitHub link above)
+     function fh() {
+       return null === th && (Vh.e.finish(), th = Object.keys(Vh.f).filter(nh).sort(((hh, bh) => Number(void 0 === Vh.f[hh].type) - Number(void 0 === Vh.f[bh].type)))), th
+     }
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18890-L18892` → after: `L2315-L2336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2315-L2336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/128.js#L2315-L2336) · [Before (L18890-L18892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/128.js#L18890-L18892)

```diff
-   function yZ(ZZ, fZ) {
-     return `${ZZ.url}${encodeURIComponent(fZ.toWellFormed())}`
-   }
+     function Xh(hh) {
+       var bh, Bh;
+       return ("GrayscaleArmour" === (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.type) || Object.hasOwn(kh.e, hh)) && null !== (Bh = (0, kh.g)(hh)) && void 0 !== Bh ? Bh : null
+     }
+   },
+   10251: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => Oh,
+       C: () => Zh,
+       E: () => xh,
+       I: () => Hh,
+       M: () => kh,
+       e: () => Th,
+       i: () => th,
+       m: () => Wh,
+       o: () => vh,
+ ... (6 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18894-L18901` → after: `L2338-L2339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2338-L2339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/128.js#L2338-L2339) · [Before (L18894-L18901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/128.js#L18894-L18901)

```diff
-   function rZ(ZZ) {
-     const fZ = yZ(sZ, ZZ);
-     return fZ.length <= 3e4 ? {
-       url: fZ,
-       sendsPrompt: !0
-     } : {
-       url: new URL(sZ.url).origin,
-       sendsPrompt: !1
+     function kh(hh) {
+       return "string" === typeof hh && Vh.test(hh)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18903-L18907` → after: `L2341-L2358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2341-L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/128.js#L2341-L2358) · [Before (L18903-L18907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/128.js#L18903-L18907)

```diff
-   }
- }, 8405: (ZZ, fZ, QZ) => {
-   function aZ(ZZ) {
-     return `#${[0,1,2].map((fZ=>Math.round(Math.min(255,Math.max(0,ZZ[fZ]))).toString(16).padStart(2,"0"))).join("")}`
-   }
+     const Oh = 40,
+       vh = 200,
+       Zh = {
+         product: {
+           min: 250,
+           max: 1e4
+         },
+         membership: {
+           min: 1,
+           max: 10
+         }
+       },
+       Rh = {
+         product: 30,
+         membership: 5
+       },
+ ... (2 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18909-L18929` → after: `L2360-L2362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2360-L2362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/128.js#L2360-L2362) · [Before (L18909-L18929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/128.js#L18909-L18929)

```diff
-   function sZ(ZZ) {
-     return [parseInt(ZZ.slice(1, 3), 16), parseInt(ZZ.slice(3, 5), 16), parseInt(ZZ.slice(5, 7), 16)]
-   }
-   QZ.d(fZ, {
-     b: () => sZ,
-     d: () => aZ
-   })
- }, 55408: (ZZ, fZ, QZ) => {
-   QZ.d(fZ, {
-     d: () => gZ,
-     g: () => yZ,
-     j: () => sZ,
-     n: () => aZ,
-     p: () => NZ
-   });
-   const aZ = 10,
- ... (5 more removed lines; see GitHub link above)
+     function Wh(hh) {
+       return void 0 !== hh.draft && null !== hh.draft && "rejected" !== hh.status
+     }
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18931-L18933` → after: `L2364-L2385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2364-L2385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/128.js#L2364-L2385) · [Before (L18931-L18933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/128.js#L18931-L18933)

```diff
-   function NZ(ZZ) {
-     var fZ, QZ, aZ, sZ, NZ, gZ, IZ;
-     return ZZ.messages.length > pZ || ZZ.messages.some((ZZ => ZZ.content.length > yZ)) || (null !== (fZ = null === (QZ = ZZ.toolsJson) || void 0 === QZ ? void 0 : QZ.length) && void 0 !== fZ ? fZ : 0) > rZ || (null !== (aZ = null === (sZ = ZZ.request) || void 0 === sZ ? void 0 :  … [truncated]
+     function Th(hh) {
+       return void 0 === hh.live || null === hh.live
+     }
+     const Hh = 50,
+       th = 50
+   },
+   10274: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh,
+       g: () => Vh
+     });
+     const xh = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       Vh = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   10422: (hh, bh, Bh) => {
+     Bh.d(bh, {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/129.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/129.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [129, 149];
+ export const ids = [129, 712];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L4)

```diff
-   13779: (ZZ, fZ, QZ) => {
+   55581: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L6)

```diff
-       b: () => nZ
+       c: () => Th,
+       g: () => Wh,
+       h: () => oh,
+       k: () => Rh,
+       o: () => Oh,
+       r: () => nh,
+       t: () => vh
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L8-L240` → after: `L14-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L14-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L14-L24) · [Before (L8-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L8-L240)

```diff
-     var aZ = QZ(1581),
-       sZ = QZ(1357),
-       GZ = QZ(1360),
-       pZ = QZ.n(GZ),
-       yZ = QZ(74),
-       rZ = QZ(1957),
-       NZ = QZ(5396),
-       gZ = QZ(1509),
-       IZ = QZ(4072),
-       CZ = QZ(1923),
-       KZ = QZ(5331),
-       vZ = QZ(4977),
-       uZ = QZ(5467),
-       qZ = QZ(1422),
-       zZ = QZ(1395);
-     const hZ = 15e3,
- ... (217 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(55541),
+       kh = Bh(55549);
+     const Oh = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new Vh.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (hh => {
+           this.setStatus(hh)
+         }), (() => {
+           this.setStatus(null)
+         })), this.getStatus = () => this.status, this.subscribe = hh => (this.listeners.add(hh), () => {
+           this.listeners.delete(hh)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L242-L243` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L26-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L26-L34) · [Before (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L242-L243)

```diff
-       })
-     }
+       }
+       setStatus(hh) {
+         this.status = hh;
+         for (const bh of this.listeners) bh()
+       }
+       refresh() {
+         return this.statusRequest.run()
+       }
+     };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L245-L290` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L36-L40) · [Before (L245-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L245-L290)

```diff
-     function JZ(ZZ) {
-       let {
-         event: fZ,
-         progress: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, gZ.J)(), sZ = null !== QZ && fZ.prizeGoals.some(((ZZ, fZ) => QZ[fZ] >= ZZ.target));
-       let GZ = 1 === fZ.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return sZ && (GZ = "gameEvents:prizeEarned"), (0, zZ.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, zZ.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: aZ(GZ)
-         }), (0, zZ.jsx)("div", {
-           className: "GameEventPanelGoalRow",
- ... (30 more removed lines; see GitHub link above)
+     function vh() {
+       const [hh, bh] = (0, xh.useState)(Oh.getStatus);
+       return (0, xh.useEffect)((() => (bh(Oh.getStatus()), Oh.subscribe((() => {
+         bh(Oh.getStatus())
+       })))), []), hh
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L331-L426` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L43-L45) · [Before (L331-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L331-L426)

```diff
-     function PZ(ZZ) {
-       let {
-         gameNameWithVariation: fZ
-       } = ZZ;
-       const QZ = (0, MZ.z)(fZ),
-         [aZ, sZ] = (0, zZ.useState)(null);
-       if ((0, zZ.useEffect)((() => {
-           if (!QZ) return;
-           let ZZ = !0;
-           return Promise.all([(0, XZ.e)(QZ), (0, EZ.c)()]).then((fZ => {
-             let [QZ] = fZ;
-             ZZ && sZ(QZ)
-           })).catch((ZZ => {
-             console.error(`Failed to load the page copy for ${QZ.name}`, ZZ)
-           })), () => {
-             ZZ = !1
- ... (80 more removed lines; see GitHub link above)
+     function Zh(hh, bh) {
+       const Bh = (0, kh.L)(hh.resetsAt, bh);
+       return null === Bh ? "" : ` ${Bh}.`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L490-L505` → after: `L48-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L48-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L48-L60) · [Before (L490-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L490-L505)

```diff
-     function DZ() {
-       const ZZ = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kZ].sort(((ZZ, fZ) => ZZ.mmr - fZ.mmr)),
-         fZ = [];
-       for (let GZ = 0; GZ < ZZ.length; GZ++) {
-         var QZ, aZ, sZ;
-         const pZ = null !== (QZ = ZZ[GZ].divisions) && void 0 !== QZ ? QZ : 1,
-           yZ = ZZ[GZ].mmr,
-           rZ = null !== (aZ = null === (sZ = ZZ[GZ + 1]) || void 0 === sZ ? void 0 : sZ.mmr) && void 0 !== aZ ? aZ : 1 / 0;
-         for (let QZ = 0; QZ < pZ; QZ++) fZ.push({
-           name: 1 === pZ ? ZZ[GZ].name : `${ZZ[GZ].name} ${VZ[QZ]}`,
-           shorthand: 1 === pZ ? "" : VZ[QZ],
-           color: ZZ[GZ].color,
-           icon: ZZ[GZ].icon,
-           min: 1 === pZ ? yZ : Math.round(yZ + (rZ - yZ) * QZ / pZ),
-           max: 1 === pZ ? rZ : Math.round(yZ + (rZ - yZ) * (QZ + 1) / pZ)
-         })
+     function Rh(hh) {
+       var bh;
+       let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (hh.availability) {
+         case "guest":
+           return "Sign in and play for a week to use Bot.xd.";
+         case "tooNew":
+           return `Bot.xd unlocks in ${(0,kh.e)((null!==(bh=hh.availableFrom)&&void 0!==bh?bh:Bh)-Bh)}.`;
+         case "noUsageLeft":
+           return `You've used this week's Bot.xd usage.${Zh(hh,Bh)}`;
+         case "ok":
+         case "unavailable":
+           return null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L510-L519` → after: `L64-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L64-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L64-L76) · [Before (L510-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L510-L519)

```diff
-     function YZ() {
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DZ();
-       const fZ = [];
-       for (const QZ of ZZ) {
-         const ZZ = "" === QZ.shorthand ? QZ.name : QZ.name.slice(0, -(QZ.shorthand.length + 1)),
-           aZ = fZ[fZ.length - 1];
-         (null === aZ || void 0 === aZ ? void 0 : aZ.name) === ZZ ? aZ.tiers.push(QZ) : fZ.push({
-           name: ZZ,
-           tiers: [QZ]
-         })
+     function nh(hh) {
+       var bh;
+       let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (hh.availability) {
+         case "guest":
+           return !0;
+         case "tooNew":
+           return (null !== (bh = hh.availableFrom) && void 0 !== bh ? bh : 0) > Bh;
+         case "noUsageLeft":
+           return hh.resetsAt > Bh;
+         case "ok":
+         case "unavailable":
+           return !1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L596-L603` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L81) · [Before (L596-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L596-L603)

```diff
-       let {
-         icon: fZ
-       } = ZZ;
-       return Object.hasOwn(gf, fZ) ? (0, HZ.jsx)(qf, {
-         icon: fZ
-       }, fZ) : (0, HZ.jsx)(zf, {
-         url: Nf[fZ]
-       })
+       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${Zh(hh,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L607-L633` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L85) · [Before (L607-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L607-L633)

```diff
-       let {
-         icon: fZ
-       } = ZZ;
-       const [QZ, aZ] = (0, zZ.useState)(null), [sZ, GZ] = (0, zZ.useState)(!1);
-       return (0, zZ.useEffect)((() => {
-         let ZZ = !0;
-         return function(ZZ) {
-           let fZ = Kf.get(ZZ);
-           return void 0 === fZ && (fZ = (0, jZ.e)().then((fZ => {
-             let {
-               drawBlockIcon: QZ
-             } = fZ;
-             return QZ(ZZ, If, Cf, (() => gf[ZZ]))
-           })).then((ZZ => ZZ.toDataURL())), Kf.set(ZZ, fZ), fZ.catch((() => {
-             Kf.delete(ZZ)
-           }))), fZ
- ... (11 more removed lines; see GitHub link above)
+       return "guest" === (null === hh || void 0 === hh ? void 0 : hh.availability) ? "Log in to use Bot.xd." : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L637-L649` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L89-L91) · [Before (L637-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L637-L649)

```diff
-       let {
-         url: fZ,
-         smooth: QZ = !1
-       } = ZZ;
-       return (0, HZ.jsx)("span", {
-         className: uZ()("RankedTierIcon", {
-           RankedTierIconSmooth: QZ
-         }),
-         style: void 0 === fZ ? void 0 : {
-           backgroundImage: `url("${fZ}")`
-         },
-         "aria-hidden": "true"
-       })
+       var bh, Bh;
+       const xh = null === hh ? "" : null !== (bh = Rh(hh)) && void 0 !== bh ? bh : "ok" === hh.availability ? (0, kh.v)(hh) : "";
+       return null !== (Bh = Wh(hh)) && void 0 !== Bh ? Bh : `Bloxd's own AI. ${xh}`.trim()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L653-L666` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L150-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L150-L156) · [Before (L653-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L653-L666)

```diff
-       let {
-         name: fZ,
-         color: QZ
-       } = ZZ;
-       const aZ = fZ === vf;
-       return (0, HZ.jsx)("span", {
-         className: uZ()("RankedTierName", {
-           RankedTierNameTop: aZ
-         }),
-         style: aZ ? void 0 : {
-           color: (0, wZ.e)(QZ)
-         },
-         children: fZ
-       })
+       return hh > 36e5
+     }
+ 
+     function Oh(hh, bh) {
+       var Bh;
+       const xh = null === (Bh = hh.headers.get(bh)) || void 0 === Bh ? void 0 : Bh.trim();
+       return void 0 !== xh && /^\d+$/.test(xh) ? Number(xh) : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L671-L675` → after: `L160-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L160-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L160-L162) · [Before (L671-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L671-L675)

```diff
-       let {
-         min: fZ,
-         max: QZ
-       } = ZZ;
-       return QZ === 1 / 0 ? `${fZ}+` : `${fZ}\u2013${QZ-1}`
+       var bh;
+       const Bh = null !== (bh = Oh(hh, "retry-after")) && void 0 !== bh ? bh : Oh(hh, "ratelimit-reset");
+       return null === Bh ? null : 1e3 * Bh
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L678-L733` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L165-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L165-L166) · [Before (L678-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L678-L733)

```diff
-     function bf() {
-       const {
-         t: ZZ
-       } = (0, NZ.J)();
-       return (0, HZ.jsxs)(HZ.Fragment, {
-         children: [(0, HZ.jsx)(nf.d, {
-           children: ZZ("homePage:rankGuide")
-         }), (0, HZ.jsx)("div", {
-           className: "RankGuideScroller",
-           children: (0, HZ.jsxs)("table", {
-             className: "RankGuide",
-             children: [(0, HZ.jsx)("thead", {
-               children: (0, HZ.jsxs)("tr", {
-                 children: [(0, HZ.jsx)("th", {
-                   scope: "col",
-                   children: ZZ("homePage:rankGuideRank")
- ... (40 more removed lines; see GitHub link above)
+     function Zh(hh, bh) {
+       return `${function(hh){var bh;if("string"===typeof hh)return hh;if(429!==hh.status)return`http-${hh.status}`;if(kh(null!==(bh=vh(hh))&&void 0!==bh?bh:0))return"yearly-limit";const Bh=Oh(hh,"retry-after");return null===Bh?"busy":`busy-ra${Bh}`}(bh)}__${hh.replace(/[^A-Za-z0- … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L735` → after: `L168-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L168-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L168-L188) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L735)

```diff
-     let Af = !1;
+     new class {
+       constructor(hh) {
+         this.loadReporter = hh, this.reportedCodes = new Set
+       }
+       report(hh, bh) {
+         const Bh = Zh(hh, bh);
+         "undefined" === typeof window || this.reportedCodes.has(Bh) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(Bh), this.loadReporter().then((bh => {
+           let {
+             reportCappedWasmFailure: xh
+           } = bh;
+           xh("ai_helper_failed", `World Code AI: ${hh} failed`, Bh)
+         })).catch((hh => {
+           console.error("World Code AI: couldn't report a failure", hh)
+         })))
+       }
+     }((() => Bh.e(304).then((() => Bh(41994)))));
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L737-L745` → after: `L190-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L190-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L190-L200) · [Before (L737-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L737-L745)

```diff
-     function Wf() {
-       if (Af) return;
-       Af = !0;
-       of.NotificationProvider.showCustomPopup({
-         body: (0, HZ.jsx)(bf, {}),
-         middleScreenPopupClassName: "RankGuidePopup"
-       }).getResult().then((() => {
-         Af = !1
-       }))
+     function Hh(hh) {
+       var bh;
+       return {
+         format: null !== (bh = hh.callFormat) && void 0 !== bh ? bh : "simple",
+         nativeTools: !0 === hh.nativeTools
+       }
+     }
+     class th extends Error {
+       constructor(hh, bh) {
+         super(`World Code AI ${hh}`), this.reason = hh, this.why = bh
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L750` → after: `L204-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L204-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L204-L218) · [Before (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L750)

```diff
-       return `rankedStandingLines:${ZZ}`
+       switch (hh) {
+         case "busy":
+           return "Bot.xd is busy right now.";
+         case "tooLarge":
+         case "failed":
+           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
+         case "timeout":
+           return "Bot.xd was thinking for too long and timed out.";
+         case "turnedAway":
+           return "Bot.xd was unable to answer.";
+         case "unavailable":
+           return "Bot.xd (free) can't answer for now.";
+         case "checkUnavailable":
+           return "The safety check isn't available right now."
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L754-L756` → after: `L222-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L222-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L222-L227) · [Before (L754-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L754-L756)

```diff
-       try {
-         localStorage.setItem(Lf(ZZ), String(fZ))
-       } catch {}
+       var Bh, xh, Vh, kh, Oh;
+       const vh = hh[null !== (Bh = bh.index) && void 0 !== Bh ? Bh : 0] ??= {
+         name: "",
+         args: ""
+       };
+       vh.name += null !== (xh = null === (Vh = bh.function) || void 0 === Vh ? void 0 : Vh.name) && void 0 !== xh ? xh : "", vh.args += null !== (kh = null === (Oh = bh.function) || void 0 === Oh ? void 0 : Oh.arguments) && void 0 !== kh ? kh : ""
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L760-L791` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L231) · [Before (L760-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L760-L791)

```diff
-       var fZ;
-       let {
-         standing: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, NZ.J)(), sZ = Sf.find((ZZ => {
-         let {
-           name: fZ
-         } = ZZ;
-         return fZ === QZ.tierName
-       }));
-       return (0, HZ.jsxs)("span", {
-         className: "RankedStanding",
-         children: [(0, HZ.jsx)(xZ.d, {
-           name: "pc" === QZ.inputClass ? "desktop" : "mobile-screen-button",
- ... (16 more removed lines; see GitHub link above)
+       return "mcp" === hh ? "simple" : hh
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L794-L837` → after: `L234-L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L234-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L234-L269) · [Before (L794-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L794-L837)

```diff
-     function Xf(ZZ) {
-       let {
-         gameNameWithVariation: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, NZ.J)(), {
-         userContext: aZ,
-         isUserContextUpdating: sZ
-       } = (0, cZ.d)(), GZ = (0, OZ.Fb)(fZ), pZ = (0, OZ.Lb)(fZ) === FZ && function(ZZ) {
-         return TZ.includes(ZZ)
-       }(GZ), [yZ, rZ] = (0, zZ.useState)(null), gZ = `${aZ.getPlayerName()}|${fZ}`;
-       (0, zZ.useEffect)((() => {
-         let ZZ = !0;
-         return pZ && !sZ && async function(ZZ, fZ) {
-           try {
- ... (28 more removed lines; see GitHub link above)
+     function mh(hh, bh, Bh, xh) {
+       let Vh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return wh(hh, bh, Bh, Kh(xh), Vh).answer
+     }
+ 
+     function wh(hh, bh, Bh, Vh, kh) {
+       const Oh = Bh.flatMap((hh => {
+         const bh = (0, Wh.i)(hh.name, hh.args);
+         return null === bh ? [] : [(0, Th.j)((0, xh.c)(Vh), bh.name, bh.args)]
+       }));
+       let vh = !1;
+       return 0 !== Oh.length || 0 !== (0, Wh.j)(hh, Vh).length || hh.includes("```") || (Oh.push(...kh ? [] : (0, Wh.e)(bh, Vh, Rh.v)), vh = Oh.length > 0), {
+         answer: [hh, ...Oh].join("\n\n").trim(),
+         hasCallsFromReasoning: vh
+       }
+     }
+ ... (20 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L839-L840` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L271) · [Before (L839-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L839-L840)

```diff
-             const fZ = Number(localStorage.getItem(Lf(ZZ)));
-             return Number.isInteger(fZ) && fZ >= 0 && fZ <= 2 ? fZ : 0
+             xh = JSON.parse(Bh)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L842` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L273) · [Before (L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L842)

```diff
-             return 0
+             continue
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L844-L850` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L275-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L275-L276) · [Before (L844-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L844-L850)

```diff
-         }(fZ);
-         return 0 === ZZ ? null : (0, HZ.jsx)("div", {
-           className: "RankedStandings",
-           style: {
-             "--ranked-standing-lines": ZZ
-           }
-         })
+           bh(xh)
+         }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L894-L913` → after: `L281-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L281-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L281-L351) · [Before (L894-L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L894-L913)

```diff
-       let {
-         preview: fZ,
-         isBroken: QZ
-       } = ZZ;
-       const aZ = null === fZ ? null : (0, pZ.d)(fZ, "small"),
-         sZ = (0, GZ.g)(null !== aZ && void 0 !== aZ ? aZ : pZ.p);
-       return null === fZ ? (0, HZ.jsx)("div", {
-         className: uZ()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: QZ
-         }),
-         children: (0, HZ.jsx)(xZ.d, {
-           name: QZ ? "triangle-exclamation" : "star"
-         })
-       }) : (0, HZ.jsx)("div", {
-         className: uZ()("FeaturedGamesPopupSlotThumbnail", rZ.i),
-         style: (0, rZ.e)(sZ),
- ... (4 more removed lines; see GitHub link above)
+       return hh.map((hh => ({
+         type: "function",
+         function: {
+           name: hh.name,
+           description: hh.description,
+           parameters: hh.inputSchema
+         }
+       })))
+     }
+ 
+     function ih(hh, bh, Bh, xh, Vh) {
+       var kh;
+       let Oh = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         vh = bh;
+       var Zh;
+       hh.nativeTools && Oh && (vh = null !== (Zh = function(hh) {
+ ... (55 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L919-L929` → after: `L455-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L455-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L455-L494) · [Before (L919-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L919-L929)

```diff
-       let {
-         schematicId: fZ,
-         gameName: QZ
-       } = ZZ;
-       const {
-         userContext: aZ
-       } = (0, cZ.d)(), GZ = (0, sQ.b)(), [pZ, yZ] = (0, zZ.useState)(null), [rZ, NZ] = (0, zZ.useState)(null), [gZ, IZ] = (0, zZ.useState)(!1), CZ = (0, zZ.useCallback)((() => {
-         NZ(null), tf.c.getFeaturedGames(aZ).then((ZZ => {
-           GZ.current && yZ(ZZ.slots)
-         })).catch((ZZ => {
-           console.error("Failed to get featured games", ZZ), GZ.current && NZ("Failed to load featured games")
+       if ("deepseek" !== hh) return !0;
+       try {
+         return "undefined" !== typeof window && "1" === window.localStorage.getItem(Wh)
+       } catch {
+         return !1
+       }
+     }
+ 
+     function Hh() {
+       try {
+         window.localStorage.setItem(Wh, "1")
+       } catch {}
+     }
+ 
+     function th() {
+       try {
+ ... (24 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L931-L1025` → after: `L496-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L496-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L496-L576) · [Before (L931-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L931-L1025)

```diff
-       }), [aZ, GZ]);
-       (0, zZ.useEffect)((() => {
-         CZ()
-       }), [CZ]);
-       const vZ = (ZZ, fZ) => {
-         gZ || (IZ(!0), tf.c.setFeaturedGame(aZ, ZZ, fZ).then((() => {
-           GZ.current && CZ()
-         })).catch((ZZ => {
-           console.error("Failed to set featured game", ZZ), GZ.current && NZ("Failed to update the featured slot")
-         })).finally((() => {
-           GZ.current && IZ(!1)
-         })))
-       };
-       return (0, HZ.jsxs)("div", {
-         className: "FeaturedGamesPopupBody",
-         children: [(0, HZ.jsx)(nf.d, {
- ... (79 more removed lines; see GitHub link above)
+       }
+       isAnswering() {
+         var hh;
+         return this.state.picked && "ok" === (null === (hh = this.state.status) || void 0 === hh ? void 0 : hh.availability)
+       }
+       AH() {
+         kh.m.select(null), this.update({
+           picked: !0
+         })
+       }
+       unpick() {
+         this.update({
+           picked: !1
+         })
+       }
+       setStatus(hh) {
+ ... (65 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1034-L1037` → after: `L586-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L586-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L586-L587) · [Before (L1034-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1034-L1037)

```diff
-         customLobbies: fZ,
-         favouriteLobbies: QZ,
-         toggleLikeLobby: aZ,
-         showReport: sZ
+         canBuySuperRank: xh,
+         holdsSuperGems: Vh
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1039-L1055` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L589) · [Before (L1039-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1039-L1055)

```diff
-       const [GZ, pZ] = (0, zZ.useState)(gQ);
-       return (0, zZ.useEffect)((() => {
-         if (GZ >= fZ.length) return;
-         let ZZ = !0;
-         return (0, EZ.c)().then((() => {
-           ZZ && pZ(GZ + IQ)
-         })), () => {
-           ZZ = !1
-         }
-       }), [GZ, fZ.length]), (0, HZ.jsx)(HZ.Fragment, {
-         children: fZ.slice(0, GZ).map((ZZ => (0, HZ.jsx)(NQ.c, {
-           customLobby: ZZ,
-           favouriteLobbies: QZ,
-           toggleLikeLobby: aZ,
-           showReport: sZ
-         }, ZZ.name)))
- ... (1 more removed lines; see GitHub link above)
+       return (!1 !== xh || !0 === Vh) && (null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.usagePointsPerGem) && void 0 !== Bh ? Bh : 0) > 0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1090-L1107` → after: `L593-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L593-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L593-L600) · [Before (L1090-L1107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1090-L1107)

```diff
-       const QZ = ZQ.i[ZZ.schematicId];
-       return {
-         listedVariations: [],
-         backgroundImage: (0, pZ.d)(ZZ, "large"),
-         badges: (0, IZ.filterBadges)(null === QZ || void 0 === QZ ? void 0 : QZ.badges),
-         category: ZZ.gameCategory,
-         title: void 0 !== (null === QZ || void 0 === QZ ? void 0 : QZ.title) ? fZ(QZ.title) : ZZ.name,
-         variationTitle: null,
-         description: void 0 !== (null === QZ || void 0 === QZ ? void 0 : QZ.description) ? fZ(QZ.description) : ZZ.description,
-         ownerSocialPreviewWithoutLocation: "owner" in ZZ ? ZZ.owner : null,
-         ccu: ZZ.ccu,
-         favourites: ZZ.favourites,
-         isFavourite: null,
-         useRejoinLastLobbyButton: "persistWorld" in ZZ ? ZZ.persistWorld : null,
-         showWorldsInsteadOfCustomLobbies: !1,
-         canCreateCustomLobbies: !0,
- ... (2 more removed lines; see GitHub link above)
+       return lh(hh, bh) && ("noUsageLeft" === hh.availability || "guest" === hh.availability || "tooNew" === hh.availability)
+     }
+ 
+     function ih(hh, bh) {
+       return "ok" === hh.availability || Ch(hh, {
+         ...bh,
+         holdsSuperGems: !1 !== bh.holdsSuperGems
+       }) || !1 !== bh.canBuySuperRank && wh(hh)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1111-L1118` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L604) · [Before (L1111-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1111-L1118)

```diff
-       var fZ, QZ, aZ;
-       return null !== (fZ = null !== (QZ = (0, cQ.m)() ? function(ZZ) {
-         for (const [fZ, QZ] of Object.entries(bQ)) {
-           const aZ = [fZ, ...QZ.map((ZZ => (0, OZ.Jb)(fZ, ZZ)))];
-           if (aZ.includes(ZZ)) return aZ
-         }
-         return null
-       }(ZZ) : null) && void 0 !== QZ ? QZ : null === (aZ = ZQ.e[ZZ]) || void 0 === aZ ? void 0 : aZ.listedVariations) && void 0 !== fZ ? fZ : null
+       return Ch(hh.status, hh) || !0 === hh.canBuySuperRank && wh(hh.status)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1122-L1130` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L607-L608) · [Before (L1122-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1122-L1130)

```diff
-     function MQ() {
-       const {
-         gameNameWithVariation: ZZ
-       } = (0, Uf.H)();
-       if ((0, zZ.useEffect)(qQ.r, []), ZZ && (0, Ff.s)(ZZ)) return (0, HZ.jsx)(XQ, {
-         urlId: ZZ
-       }, ZZ);
-       const fZ = ZZ && (0, Tf.l)(ZZ) ? ZZ : "firstParty";
-       return (0, HZ.jsx)(EQ, {}, fZ)
+     function Qh(hh) {
+       return Yh(hh) ? null : mh(hh.status)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1134-L1170` → after: `L612-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L612-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L612-L634) · [Before (L1134-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1134-L1170)

```diff
-       let {
-         urlId: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, NZ.J)(), {
-         userContext: aZ,
-         isUserContextUpdating: sZ
-       } = (0, cZ.d)(), GZ = (0, zZ.useMemo)((() => (0, Pf.k)(fZ)), [fZ]);
-       (0, zZ.useMemo)((() => {
-         if (null === GZ) return;
-         const ZZ = mZ.userContextManager.peekCurrentUserContext();
-         (null !== ZZ ? tf.c.getGame(ZZ, GZ.schematicId) : mZ.userContextManager.getCurrentUserContext().then((ZZ => tf.c.getGame(ZZ, GZ.schematicId)))).catch((ZZ => {
-           null === (0, tf.f)(ZZ) && console.error(`Failed to get the custom game ${GZ.schematicId}`, ZZ), (0, Pf.g)(fZ)
-         }))
-       }), [GZ, fZ]);
- ... (21 more removed lines; see GitHub link above)
+       const bh = Ch(hh.status, hh) ? null : mh(hh.status);
+       return null !== bh && void 0 !== bh ? bh : `Bloxd's better AI. ${hh.status?Sh(hh.status):""}`.trim()
+     }
+ 
+     function ph(hh) {
+       return null === hh.status || null === Qh(hh) ? hh.picked ? "Try again to ask Super Bot.xd." : "Pick Super Bot.xd in the AI model menu, then try again." : hh.status.isSuper || "unavailable" === hh.status.availability ? "Use your own API key to keep going." : "Get Hyper Rank  … [truncated]
+     }
+ 
+     function dh(hh) {
+       return hh.picked && null === Qh(hh)
+     }
+ 
+     function Ih(hh) {
+       return hh.picked && Yh(hh)
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1174` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L638) · [Before (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1174)

```diff
-       (0, kf.navigateToHomePage)(), (0, JQ.c)(ZZ, fZ)
+       return hh <= bh ? null : `Limit resets in ${(0,Oh.e)(Math.ceil((hh-bh)/6e4))}`
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1178-L1222` → after: `L642-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L642-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L642-L696) · [Before (L1178-L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1178-L1222)

```diff
-       var fZ, QZ, yZ, vZ, XZ, dZ, EZ, tZ;
-       let {
-         gameNameWithVariation: iZ,
-         knownCustomGame: UZ = null
-       } = ZZ;
-       const {
-         t: kZ
-       } = (0, NZ.J)();
-       (0, jf.i)();
-       const VZ = (0, jf.n)(),
-         {
-           userContext: DZ,
-           isUserContextUpdating: YZ
-         } = (0, cZ.d)(),
-         FZ = (0, uQ.f)(),
-         TZ = (0, kf.useNavigatePreserveSearch)(),
- ... (29 more removed lines; see GitHub link above)
+       const bh = Math.max(1, Math.ceil(hh / Vh.g));
+       return 1 === bh ? "1 day" : `${bh} days`
+     }
+     const gh = ["busy", "tooLong", "tooLarge"];
+ 
+     function Fh(hh) {
+       return gh.includes(hh)
+     }
+ 
+     function sh(hh) {
+       switch (hh) {
+         case "busy":
+           return "Super Bot.xd is busy right now.";
+         case "tooLong":
+           return "That message is too big for your Super Bot.xd usage.";
+         case "tooLarge":
+ ... (39 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1224-L1255` → after: `L698-L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L698-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L698-L747) · [Before (L1224-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1224-L1255)

```diff
-       BZ = lZ.gameNameWithVariation, (0, zZ.useEffect)((() => {
-         if (!oQ.i.has(BZ)) return nQ.e.setViewingGame(BZ), () => {
-           nQ.e.setViewingGame(null)
-         }
-       }), [BZ]);
-       const [Zf, ff] = (0, zZ.useState)(""), Qf = zZ.useRef(null), [af, sf] = (0, zZ.useState)(), Gf = (0, Tf.l)(wZ.gameNameWithVariation), pf = (0, zZ.useMemo)((() => Gf ? null : function(ZZ, fZ, QZ) {
-         var aZ, sZ;
-         const GZ = ZQ.e[ZZ];
-         return (0, AQ.I)(GZ) ? null : {
-           listedVariations: LQ(ZZ),
-           backgroundImage: (0, pZ.j)(ZZ, (0, pZ.c)(GZ)),
-           badges: (0, IZ.filterBadges)(GZ.badges),
-           category: GZ.type,
-           title: QZ(GZ.title),
-           variationTitle: GZ.variationTitle ? QZ(GZ.variationTitle) : null,
-           description: QZ(GZ.description),
- ... (16 more removed lines; see GitHub link above)
+       const xh = hh.getPropertiesOfType(hh.getNonNullableType(bh)),
+         Vh = null !== (Bh = xh.find((hh => "color" === hh.name))) && void 0 !== Bh ? Bh : xh[0];
+       if (!Vh) return;
+       const kh = hh.typeToString(hh.getNonNullableType(hh.getTypeOfSymbol(Vh))),
+         Oh = "color" === Vh.name ? '"red"' : kh.includes("number") ? "1" : "boolean" === kh ? "true" : '"..."';
+       return `{ ${Vh.name}: ${Oh} }`
+     }
+ 
+     function nh(hh) {
+       const bh = hh.replace(/\s+/g, " ");
+       return bh.length > 40 ? `${bh.slice(0,37)}...` : bh
+     }
+ 
+     function oh(hh) {
+       return hh.isUnion() ? hh.types.every((hh => 0 !== (hh.flags & Vh().TypeFlags.Object))) : 0 !== (hh.flags & Vh().TypeFlags.Object)
+     }
+ ... (34 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1257-L1399` → after: `L749-L906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L749-L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L749-L906) · [Before (L1257-L1399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1257-L1399)

```diff
-         const GZ = ZZ => {
-             const QZ = (0, Tf.v)(ZZ),
-               aZ = fZ.find((fZ => "custom" === fZ.type ? fZ.schematicId === QZ : fZ.gameNameWithVariation === ZZ));
-             return aZ ? [...aZ.recentLobbies] : []
-           },
-           pZ = (0, IZ.getRecentGameNameWithVariationLobbiesKey)(ZZ),
-           yZ = null !== (sZ = gZ.j.getItem(pZ)) && void 0 !== sZ ? sZ : [],
-           rZ = [...GZ(ZZ), ...yZ],
-           NZ = [];
-         for (const gZ of rZ)(0, QQ.F)(gZ) && !NZ.includes(gZ) && NZ.push(gZ);
-         let CZ = rZ;
-         if (QZ) {
-           const ZZ = GZ("classic_worlds"),
-             fZ = rZ.filter((fZ => !ZZ.includes(fZ)));
-           CZ = [...ZZ, ...fZ]
-         }
- ... (127 more removed lines; see GitHub link above)
+         if (hh.getTypeOfSymbol(bh).flags & Vh().TypeFlags.Undefined) return !0;
+         const Oh = Bh.getProperty(bh.name),
+           vh = Oh ? hh.getTypeOfSymbol(Oh) : null === (kh = hh.getIndexInfoOfType(Bh, Vh().IndexKind.String)) || void 0 === kh ? void 0 : kh.type;
+         return void 0 !== vh && xh(hh.getTypeOfSymbol(bh), vh)
+       })) : Bh.isNumberLiteral() && bh.flags === Vh().TypeFlags.Number || Bh.isStringLiteral() && bh.flags === Vh().TypeFlags.String))
+     }
+ 
+     function Hh(hh, bh) {
+       return Vh().isTypeReferenceNode(hh) && Vh().isIdentifier(hh.typeName) && bh.has(hh.typeName.text) || !!Vh().forEachChild(hh, (hh => Hh(hh, bh) || void 0))
+     }
+ 
+     function th(hh, bh) {
+       const Bh = new Set,
+         xh = kh => {
+           if (vh(kh, hh)) {
+             var Oh, Zh, Rh;
+ ... (142 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1401-L1404` → after: `L908-L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L908-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L908-L1020) · [Before (L1401-L1404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1401-L1404)

```diff
-         })).catch((fZ => {
-           console.error("Failed to get open custom lobbies", fZ), ZZ && nf(!1)
-         }))), () => {
-           ZZ = !1
+         },
+         Wh = Zh(kh, bh);
+       for (const Vh of Wh)
+         for (const hh of Vh.arguments) oh(hh, 0);
+       if (vh.length > 0) {
+         const bh = Math.min(...vh.map((hh => hh.depth)));
+         return (0, Oh.e)(hh, vh.flatMap((hh => hh.depth !== bh || hh.ZW ? [] : [hh.edit])))
+       }
+       const Th = Wh.flatMap((hh => {
+         const bh = hh.arguments.find((hh => Vh().isStringLiteral(hh) && hh.text === Bh));
+         return bh ? [Rh(bh, xh, kh)] : []
+       }));
+       return (0, Oh.e)(hh, Th)
+     }
+ 
+     function Wh(hh, bh, Bh) {
+ ... (97 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1406-L1414` → after: `L1022-L1087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1022-L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L1022-L1087) · [Before (L1406-L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1406-L1414)

```diff
-       }), [YZ, wZ, Sf, Kf.showWorldsInsteadOfCustomLobbies, Kf.canCreateCustomLobbies, DZ]);
-       const cQ = (0, zZ.useCallback)((async ZZ => {
-           try {
-             if (!Af) return;
-             Af.includes(ZZ) ? (tf.c.unfavouriteLobby(DZ, ZZ), Wf(Af.filter((fZ => fZ !== ZZ)))) : (tf.c.favouriteLobby(DZ, ZZ).catch((ZZ => {
-               console.error("Failed to favourite lobby", ZZ)
-             })), Wf([...Af, ZZ]))
-           } catch (fZ) {
-             console.error("Failed to like lobby", fZ)
+       return (0, Oh.e)(hh, kh)
+     }
+ 
+     function ph(hh) {
+       return mh.flatMap((bh => Zh(hh, bh).flatMap((hh => hh.arguments.flatMap((bh => {
+         if (!th(hh, bh)) return [];
+         const Bh = Vh().isObjectLiteralExpression(bh) ? bh.properties.filter(Vh().isPropertyAssignment) : [];
+         return [{
+           value: bh,
+           texts: Bh.filter((hh => {
+             var bh;
+             return ["content", "subtitle"].includes(null !== (bh = (0, Oh.q)(hh)) && void 0 !== bh ? bh : "")
+           }))
+         }]
+       }))))))
+     }
+ ... (50 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1416-L1829` → after: `L1089-L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1089-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L1089-L1114) · [Before (L1416-L1829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1416-L1829)

```diff
-         }), [DZ, Af]),
-         bQ = (null === af || void 0 === af ? void 0 : af.schematicId) === (0, Tf.v)(lZ.gameNameWithVariation) ? af : null,
-         MQ = bQ && (0, MZ.A)(lZ.gameNameWithVariation, (ZZ => kZ(ZZ)), bQ);
-       (0, Vf.i)(bQ && (0, MZ.x)(lZ.gameNameWithVariation, bQ));
-       const XQ = Ef.featureFlags.canUseCustomLobbies && !0 === Kf.canCreateCustomLobbies;
-       (0, zZ.useEffect)((() => {
-         XQ && (0, Yf.f)()
-       }), [XQ]);
-       const EQ = (0, HZ.jsx)("div", {
-         className: "GameInformationPageContentAnchor",
-         children: (0, HZ.jsx)(PZ, {
-           gameNameWithVariation: wZ.gameNameWithVariation
-         })
-       });
-       return (0, HZ.jsx)(HZ.Fragment, {
-         children: (0, HZ.jsxs)("article", {
- ... (398 more removed lines; see GitHub link above)
+           const vh = kh.parent;
+           return !(!Vh().isCallExpression(vh) || vh.expression.getText(bh) !== Bh) && (kh === xh ? !mh.includes(Bh) : th(vh, kh))
+         }(hh, xh, bh)));
+       return oh ? (0, Oh.e)(hh, nh.map((hh => ({
+         from: hh.parent.getStart(xh),
+         to: hh.parent.getEnd(),
+         text: hh.getText(xh)
+       })))) : hh
+     }
+     const Jh = new Map([
+       ["api.sendMessage", 1],
+       ["api.broadcastMessage", 0]
+     ]);
+ 
+     function Sh(hh, bh) {
+       return Vh().isIdentifier(hh) ? hh.text === bh : hh.elements.some((hh => !Vh().isOmittedExpression(hh) && Sh(hh.name, bh)))
+ ... (10 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1833-L1836` → after: `L1118-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1118-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L1118-L1119) · [Before (L1833-L1836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1833-L1836)

```diff
-       let {
-         variation: fZ,
-         isSelected: QZ,
-         children: sZ
+       const {
+         parent: bh
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1838-L1866` → after: `L1121-L1241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1121-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L1121-L1241) · [Before (L1838-L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1838-L1866)

```diff
-       const NZ = ZQ.e[fZ],
-         IZ = (0, pZ.j)(fZ, (0, pZ.l)(NZ)),
-         CZ = (0, GZ.g)(IZ),
-         KZ = (0, yZ.d)([(0, pZ.h)(fZ, (0, pZ.c)(NZ))]);
-       return (0, HZ.jsxs)(aZ.d, {
-         as: kf.LinkPreserveSearch,
-         level: 3,
-         surface: "raised",
-         to: (0, MZ.x)(fZ),
-         replace: !0,
-         className: uZ()("GameInformationVariation", rZ.i, {
-           SelectedGameInformationVariation: QZ
-         }),
-         onClick: ZZ => {
-           if (!(0, Df.d)(ZZ)) return;
-           const QZ = (0, oZ.j)(fZ);
- ... (13 more removed lines; see GitHub link above)
+       return (Vh().isPropertyAccessExpression(bh) || Vh().isPropertyAssignment(bh) || Vh().isPropertySignature(bh) || Vh().isMethodSignature(bh) || Vh().isEnumMember(bh) || Vh().isMethodDeclaration(bh) || Vh().isPropertyDeclaration(bh) || Vh().isGetAccessorDeclaration(bh) || Vh() … [truncated]
+     }
+ 
+     function gh(hh, bh, Bh, xh) {
+       let kh, Oh;
+       for (let th = hh; !kh; th = th.parent) {
+         if (Vh().isFunctionLike(th) || Vh().isSourceFile(th)) return;
+         const bh = Vh().isForStatement(th) || Vh().isForInStatement(th) || Vh().isForOfStatement(th) ? th.initializer : void 0;
+         if (void 0 !== bh && Vh().isVariableDeclarationList(bh) && bh.declarations.some((bh => Sh(bh.name, hh.text))) || Vh().isCatchClause(th) && void 0 !== th.variableDeclaration && Sh(th.variableDeclaration.name, hh.text)) return;
+         if (Vh().isBlock(th) || Vh().isCaseClause(th) || Vh().isDefaultClause(th)) {
+           const bh = ah(th.statements, hh.text);
+           if ("other" === bh || bh && !Vh().isBlock(th)) return;
+           bh && Vh().isBlock(th) && (kh = th, Oh = bh)
+         }
+       }
+       const vh = Oh;
+ ... (105 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1869` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L1244) · [Before (L1869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1869)

```diff
-   10638: (ZZ, fZ, QZ) => {
+   55483: (hh, bh, Bh) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1871-L1872` → after: `L1246-L1252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1246-L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L1246-L1252) · [Before (L1871-L1872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1871-L1872)

```diff
-       b: () => rZ,
-       e: () => NZ
+       c: () => Mh,
+       f: () => uh,
+       g: () => xb,
+       j: () => bb,
+       n: () => Bb,
+       p: () => hb,
+       s: () => Ah
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1874-L1878` → after: `L1254-L1317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1254-L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L1254-L1317) · [Before (L1874-L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1874-L1878)

```diff
-     var aZ = QZ(8405);
-     const sZ = "#35436e",
-       GZ = 3,
-       pZ = "#35436e",
-       yZ = 4.5;
+     var xh = Bh(747),
+       Vh = Bh(55328),
+       kh = Bh.n(Vh),
+       Oh = Bh(55431),
+       vh = Bh(55445),
+       Zh = Bh(55422),
+       Rh = Bh(889);
+     const nh = "inbuiltLevel",
+       oh = new Set(["magnitude", "strength", "power", "potency"]),
+       Wh = /^api\.applyEffect has no setting called "([^"]+)"\. It takes \{[^}]*\binbuiltLevel\?[^}]*\}\.$/;
+ 
+     function Th(hh) {
+       const bh = void 0 !== hh && kh().isNumericLiteral(hh) ? Number(hh.text) : 0;
+       return Number.isInteger(bh) && bh >= 1 && bh <= Rh.i
+     }
+ 
+ ... (48 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1881` → after: `L1320-L1336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1320-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L1320-L1336) · [Before (L1881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1881)

```diff
-       return gZ(ZZ, sZ, GZ)
+       var bh;
+       const [, Bh, xh, Vh] = null !== (bh = wh.exec(hh)) && void 0 !== bh ? bh : [];
+       if (void 0 === Bh || void 0 === xh || !Zh.O.includes(Bh)) return;
+       const kh = lh.test(xh) ? function(hh) {
+         const bh = ih(hh);
+         if (void 0 === bh) return;
+         const Bh = hh => {
+           const Bh = Math.abs(bh - hh);
+           return Math.min(Bh, 360 - Bh)
+         };
+         return Yh.reduce(((hh, bh) => Bh(bh.hue) < Bh(hh.hue) ? bh : hh)).name
+       }(xh) : Vh;
+       return void 0 !== kh && Object.hasOwn(Kh.r, kh) ? {
+         from: xh,
+         to: kh,
+         method: Bh
+ ... (1 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1884-L1885` → after: `L18573-L18579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18573-L18579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18573-L18579) · [Before (L1884-L1885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1884-L1885)

```diff
-     function NZ(ZZ) {
-       return gZ(ZZ, pZ, yZ)
+   function mh(hh) {
+     if ("custom" !== hh.provider) return !0;
+     try {
+       var bh;
+       return new URL(null !== (bh = hh.baseUrl) && void 0 !== bh ? bh : "").protocol.startsWith("http")
+     } catch {
+       return !1
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1888-L1900` → after: `L18583-L18587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18583-L18587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18583-L18587) · [Before (L1888-L1900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1888-L1900)

```diff
-     function gZ(ZZ, fZ, QZ) {
-       const sZ = IZ((0, aZ.b)(fZ)),
-         GZ = ZZ => {
-           return fZ = IZ(ZZ), aZ = sZ, (Math.max(fZ, aZ) + .05) / (Math.min(fZ, aZ) + .05) >= QZ;
-           var fZ, aZ
-         },
-         pZ = (0, aZ.b)(ZZ);
-       if (GZ(pZ)) return ZZ;
-       for (let yZ = 5; yZ < 100; yZ += 5) {
-         const ZZ = (0, aZ.b)((0, aZ.d)(pZ.map((ZZ => ZZ + (255 - ZZ) * yZ / 100))));
-         if (GZ(ZZ)) return (0, aZ.d)(ZZ)
-       }
-       return "#ffffff"
+   function wh(hh) {
+     try {
+       return "undefined" === typeof window ? null : window[hh]
+     } catch (bh) {
+       return console.warn(`AI Helper: no ${hh}`, bh), null
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1902-L1908` → after: `L18589-L18602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18589-L18602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18589-L18602) · [Before (L1902-L1908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1902-L1908)

```diff
- 
-     function IZ(ZZ) {
-       const [fZ, QZ, aZ] = ZZ.map((ZZ => {
-         const fZ = ZZ / 255;
-         return fZ <= .03928 ? fZ / 12.92 : ((fZ + .055) / 1.055) ** 2.4
-       }));
-       return .2126 * fZ + .7152 * QZ + .0722 * aZ
+   }
+   const lh = new class {
+     constructor(hh, bh) {
+       var Bh;
+       this.session = hh, this.local = bh, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = hh => (this.listeners.add(hh), () => {
+         this.listeners.delete(hh)
+       });
+       for (const kh of [hh, bh]) null !== kh && void 0 !== kh && kh.getItem(fh) && !this.read(kh) && kh.removeItem(fh);
+       const xh = this.read(hh),
+         Vh = this.read(bh);
+       this.state = null !== xh && void 0 !== xh && xh.remember ? null !== Vh && void 0 !== Vh && Vh.remember ? Vh : {
+         ...xh,
+         remember: !1
+       } : null !== (Bh = null !== xh && void 0 !== xh ? xh : Vh) && void 0 !== Bh ? Bh : Xh, this.ownsRemembered = this.state.remember && null !== Vh
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1910-L1969` → after: `L18604-L18658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18604-L18658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18604-L18658) · [Before (L1910-L1969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1910-L1969)

```diff
-   },
-   10149: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => oZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1909),
-       GZ = QZ(1957),
-       pZ = QZ(3040),
-       yZ = QZ(1422),
-       rZ = QZ(1923),
-       NZ = QZ(1794),
-       gZ = QZ(1829),
-       IZ = QZ(1360),
-       CZ = QZ.n(IZ),
-       KZ = QZ(10141),
- ... (44 more removed lines; see GitHub link above)
+     nextUsedAt() {
+       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
+     }
+     activeKey() {
+       const hh = this.state.selected,
+         bh = hh ? this.state.keys.find((bh => bh.id === hh.keyId)) : void 0,
+         Bh = null === bh || void 0 === bh ? void 0 : bh.models.find((bh => bh.id === (null === hh || void 0 === hh ? void 0 : hh.modelId)));
+       return bh && Bh ? {
+         ...bh,
+         model: Bh
+       } : null
+     }
+     addKey(hh, bh, Bh) {
+       var xh, Vh, kh;
+       const Oh = this.state.keys.find((bh => "custom" === bh.provider && bh.baseUrl === hh.baseUrl)),
+         vh = "custom" !== hh.provider ? hh.provider : null !== (xh = null === Oh || void 0 === Oh ? void 0 : Oh.id) && void 0 !== xh ? xh : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
+ ... (39 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1972-L1983` → after: `L18661-L18670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18661-L18670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18661-L18670) · [Before (L1972-L1983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1972-L1983)

```diff
-     var qZ = QZ(1509),
-       zZ = QZ(1782),
-       hZ = QZ(1599);
- 
-     function oZ(ZZ) {
-       zZ.NotificationProvider.showCustomPopup({
-         body: () => (0, vZ.jsx)(nZ, {
-           ...ZZ
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
+     select(hh) {
+       const bh = this.nextUsedAt(),
+         Bh = null === hh ? this.state.keys : this.state.keys.map((Bh => Bh.id === hh.keyId ? {
+           ...Bh,
+           usedAt: bh,
+           usedModelId: hh.modelId
+         } : Bh));
+       this.update({
+         keys: Bh,
+         selected: hh
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1986-L2001` → after: `L18673-L18713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18673-L18713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18673-L18713) · [Before (L1986-L2001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L1986-L2001)

```diff
- 
-     function nZ(ZZ) {
-       let {
-         schematicId: fZ,
-         canOverride: QZ,
-         onApprovalChanged: IZ
-       } = ZZ;
-       const {
-         t: CZ
-       } = (0, qZ.J)(), {
-         userContext: KZ
-       } = (0, yZ.d)(), zZ = (0, pZ.b)(), [oZ, nZ] = (0, aZ.useState)(null), [JZ, cZ] = (0, aZ.useState)(null), [bZ, AZ] = (0, aZ.useState)(!1), WZ = (0, aZ.useCallback)((() => {
-         cZ(null), GZ.c.getGameApprovalInfo(KZ, fZ).then((ZZ => {
-           zZ.current && nZ(ZZ)
-         })).catch((ZZ => {
-           console.error("Failed to get game approval info", ZZ), zZ.current && cZ(CZ("studio:approvalLoadFailed"))
+     refreshModels(hh, bh, Bh) {
+       const xh = this.state.keys.find((bh => bh.id === hh));
+       if (!xh || Bh && (xh.key !== Bh.key || xh.baseUrl !== Bh.baseUrl)) return !1;
+       const Vh = [...bh.map((hh => {
+           const bh = xh.models.find((bh => bh.id === hh.id));
+           return {
+             ...hh,
+             ...!1 === (null === bh || void 0 === bh ? void 0 : bh.nativeTools) ? {
+               nativeTools: !1
+             } : {},
+             ...null !== bh && void 0 !== bh && bh.typed ? {
+               typed: !0
+             } : {}
+           }
+         })), ...xh.models.filter((hh => hh.typed && !bh.some((bh => bh.id === hh.id))))],
+         kh = this.state.selected,
+ ... (25 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2080-L2155` → after: `L18717-L18739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18717-L18739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18717-L18739) · [Before (L2080-L2155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2080-L2155)

```diff
-   },
-   10141: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => yZ,
-       g: () => pZ
-     });
-     var aZ = QZ(167),
-       sZ = QZ(1509);
-     const GZ = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
- ... (60 more removed lines; see GitHub link above)
+     removeKey(hh) {
+       var bh;
+       const Bh = this.state,
+         xh = Bh.keys.findIndex((bh => bh.id === hh)),
+         Vh = Bh.keys[xh];
+       if (!Vh) return () => {};
+       const kh = Bh.keys.filter((bh => bh.id !== hh)),
+         Oh = (null === (bh = Bh.selected) || void 0 === bh ? void 0 : bh.keyId) === hh ? null : Bh.selected;
+       return this.update({
+         keys: kh,
+         selected: Oh,
+         remember: kh.length > 0 && Bh.remember
+       }), () => {
+         var bh;
+         if (this.state.keys.some((hh => Kh(hh, Vh)))) return;
+         const kh = [...this.state.keys];
+ ... (7 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2158-L2160` → after: `L18742-L18743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18742-L18743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18742-L18743) · [Before (L2158-L2160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2158-L2160)

```diff
- 
-     function yZ(ZZ) {
-       return null === ZZ.manualOverride && ZZ.rows.some((ZZ => "reportHold" === ZZ.kind && !ZZ.passed))
+     removeAll() {
+       this.update(Xh), this.local && null !== this.local.getItem(fh) && (this.local.setItem(fh, JSON.stringify(Xh)), this.local.removeItem(fh))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2162-L2213` → after: `L18745-L18752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18745-L18752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18745-L18752) · [Before (L2162-L2213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2162-L2213)

```diff
-   },
-   13577: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => qZ,
-       c: () => zZ
-     });
-     var aZ = QZ(459),
-       sZ = QZ(913),
-       GZ = QZ(164),
-       pZ = QZ(1331),
-       yZ = QZ(746),
-       rZ = QZ(2637),
-       NZ = QZ(3146),
-       gZ = QZ(1957),
-       IZ = QZ(1782),
-       CZ = QZ(1428),
- ... (36 more removed lines; see GitHub link above)
+     setRemember(hh) {
+       var bh;
+       const Bh = hh && !this.ownsRemembered ? this.read(this.local) : null,
+         xh = (null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.keys) && void 0 !== bh ? bh : []).filter((hh => this.state.keys.every((bh => !Kh(bh, hh)))));
+       this.update({
+         remember: hh,
+         keys: [...xh, ...this.state.keys]
+       })
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2215-L2219` → after: `L18754-L18761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18754-L18761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18754-L18761) · [Before (L2215-L2219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2215-L2219)

```diff
- 
-     function zZ(ZZ, fZ) {
-       !0 !== (null === fZ || void 0 === fZ ? void 0 : fZ.takenDown) ? JZ(ZZ, ZZ("general:cantJoinThisGame"), sZ.d.customGameTakenDown.text) : oZ(ZZ, "lock", ZZ("studio:gameTakenDownTitle", {
-         game: fZ.name
-       }), ZZ("studio:viewInStudio"), fZ.schematicId)
+     otherTabChanged(hh) {
+       var bh;
+       if (!this.state.remember) return;
+       const Bh = hh ? this.parse(hh) : null;
+       Bh ? (this.state = Bh, this.ownsRemembered = Bh.remember) : (this.ownsRemembered = !1, this.state = {
+         ...this.state,
+         remember: !1
+       }), null === (bh = this.session) || void 0 === bh || bh.setItem(fh, JSON.stringify(this.state)), this.notify()
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2221-L2223` → after: `L18763-L18764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18763-L18764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18763-L18764) · [Before (L2221-L2223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2221-L2223)

```diff
- 
-     function hZ() {
-       return (0, GZ.v)(rZ.gameBridge.latest("connectedGame").gameNameWithVariation)
+     notify() {
+       for (const hh of this.listeners) hh()
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2225-L2231` → after: `L18766-L18780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18766-L18780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18766-L18780) · [Before (L2225-L2231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2225-L2231)

```diff
-     async function oZ(ZZ, fZ, QZ, aZ, sZ) {
-       !0 === await IZ.NotificationProvider.showPromptPopup({
-         icon: fZ,
-         title: QZ,
-         confirmText: aZ,
-         cancelText: ZZ("general:cancel")
-       }).getResult() && (0, vZ.navigatePreserveSearch)((0, uZ.v)((0, pZ.c)(sZ), "manage"))
+     update(hh) {
+       var bh;
+       this.state = {
+         ...this.state,
+         ...hh
+       };
+       const Bh = JSON.stringify(this.state);
+       var xh;
+       if (null === (bh = this.session) || void 0 === bh || bh.setItem(fh, Bh), this.state.remember && this.state.keys.length > 0) null === (xh = this.local) || void 0 === xh || xh.setItem(fh, Bh), this.ownsRemembered = !0;
+       else if (this.ownsRemembered) {
+         var Vh, kh;
+         if (0 === this.state.keys.length) null === (kh = this.local) || void 0 === kh || kh.setItem(fh, JSON.stringify(Xh));
+         null === (Vh = this.local) || void 0 === Vh || Vh.removeItem(fh), this.ownsRemembered = !1
+       }
+       this.notify()
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2233` → after: `L18782-L18786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18782-L18786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18782-L18786) · [Before (L2233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2233)

```diff
-     async function nZ(ZZ) {
+     read(hh) {
+       const bh = null === hh || void 0 === hh ? void 0 : hh.getItem(fh);
+       return bh ? this.parse(bh) : null
+     }
+     parse(hh) {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2235` → after: `L18788-L18792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18788-L18792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18788-L18792) · [Before (L2235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2235)

```diff
-         return await gZ.c.getGame(await CZ.userContextManager.getCurrentUserContext(), ZZ, !0)
+         const bh = {
+           ...Xh,
+           ...JSON.parse(hh)
+         };
+         return Array.isArray(bh.keys) && bh.keys.every(mh) ? bh : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2237` → after: `L18794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18794) · [Before (L2237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2237)

```diff
-         return (0, gZ.e)(fZ) || console.error(`Failed to get game ${ZZ}`, fZ), null
+         return console.warn("AI Helper: saved keys couldn't be read", bh instanceof Error ? bh.name : "error"), null
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2241-L2248` → after: `L18799-L18823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18799-L18823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18799-L18823) · [Before (L2241-L2248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2241-L2248)

```diff
-     function JZ(ZZ, fZ, QZ) {
-       IZ.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: fZ,
-         subtitle: QZ,
-         confirmText: ZZ("general:ok"),
-         cancelText: ""
-       })
+   function Ch() {
+     const hh = function() {
+         const [hh, bh] = (0, xh.useState)(lh.getState);
+         return (0, xh.useEffect)((() => (bh(lh.getState()), lh.subscribe((() => {
+           bh(lh.getState())
+         })))), []), hh
+       }(),
+       bh = lh.activeKey();
+     return {
+       ...hh,
+       active: bh,
+       isSelected: Bh => {
+         return (xh = bh ? hh.selected : null) === (Vh = Bh) || null !== xh && null !== Vh && xh.keyId === Vh.keyId && xh.modelId === Vh.modelId;
+         var xh, Vh
+       },
+       select: hh => {
+ ... (9 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2250-L2253` → after: `L18825-L18839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18825-L18839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18825-L18839) · [Before (L2250-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2250-L2253)

```diff
-   },
-   8405: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return `#${[0,1,2].map((fZ=>Math.round(Math.min(255,Math.max(0,ZZ[fZ]))).toString(16).padStart(2,"0"))).join("")}`
+   }
+   async function ih(hh, bh) {
+     var Bh;
+     let {
+       provider: xh,
+       key: Vh,
+       baseUrl: Oh,
+       modelName: vh
+     } = hh;
+     const Zh = null !== (Bh = null === vh || void 0 === vh ? void 0 : vh.trim()) && void 0 !== Bh ? Bh : "";
+     let Rh = [];
+     try {
+       Rh = (await Wh(xh, Vh, Oh).check(bh)).models
+     } catch (nh) {
+       if (!("custom" === xh && nh instanceof kh.b && ("failed" === nh.problem || "noModel" === nh.problem))) throw nh
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2255-L2257` → after: `L18841-L18888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18841-L18888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18841-L18888) · [Before (L2255-L2257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2255-L2257)

```diff
- 
-     function sZ(ZZ) {
-       return [parseInt(ZZ.slice(1, 3), 16), parseInt(ZZ.slice(3, 5), 16), parseInt(ZZ.slice(5, 7), 16)]
+     if (null !== bh && void 0 !== bh && bh.aborted) throw new DOMException("The AI key test was stopped", "AbortError");
+     return "" !== Zh ? [{
+       ...(0, Th.d)(xh, Zh, Rh),
+       typed: !0
+     }] : (0, Th.h)(xh, Rh)
+   }
+   "undefined" !== typeof window && window.addEventListener("storage", (hh => {
+     hh.storageArea === wh("localStorage") && hh.key === fh && lh.otherTabChanged(hh.newValue)
+   }));
+   const Yh = 2e4;
+   async function Qh(hh, bh) {
+     let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+     const xh = Wh(hh.provider, hh.key, hh.baseUrl);
+     let Vh = {
+       ...Bh,
+       callFormat: hh.model.callFormat,
+ ... (32 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2259-L2275` → after: `L18890-L18902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18890-L18902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18890-L18902) · [Before (L2259-L2275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2259-L2275)

```diff
-     QZ.d(fZ, {
-       b: () => sZ,
-       d: () => aZ
-     })
-   },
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
- ... (1 more removed lines; see GitHub link above)
+     var Rh, nh, oh
+   }
+ }, 10138: (hh, bh, Bh) => {
+   Bh.d(bh, {
+     e: () => oh,
+     f: () => Oh,
+     g: () => vh
+   });
+   Bh(10132);
+   var xh = Bh(52),
+     Vh = Bh(8343),
+     kh = Bh(1364);
+   const Oh = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2277-L2279` → after: `L18904-L18906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18904-L18906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18904-L18906) · [Before (L2277-L2279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2277-L2279)

```diff
-     function GZ(ZZ) {
-       return pZ(ZZ) === aZ.d.gameOrPluginOnPlayerAuthRejected.code
-     }
+   function vh(hh, bh) {
+     return hh === bh ? hh : `${hh} (${bh})`
+   }
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2281-L2282` → after: `L18908-L18920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18908-L18920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18908-L18920) · [Before (L2281-L2282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2281-L2282)

```diff
-     function pZ(ZZ) {
-       return "object" === typeof ZZ && null !== ZZ ? ZZ.code : void 0
+   function Zh(hh) {
+     const bh = [];
+     let Bh = 0;
+     for (const xh of hh.matchAll(Oh)) {
+       xh.index > Bh && bh.push(hh.slice(Bh, xh.index));
+       const [, Vh, Oh, Zh, Rh, nh, oh] = xh;
+       void 0 !== Vh ? bh.push(vh(Vh, Oh)) : void 0 !== Zh || void 0 !== Rh ? bh.push((0, kh.jsx)("strong", {
+         children: null !== Zh && void 0 !== Zh ? Zh : Rh
+       }, xh.index)) : void 0 !== nh ? bh.push((0, kh.jsx)("em", {
+         children: nh
+       }, xh.index)) : bh.push((0, kh.jsx)("code", {
+         children: oh
+       }, xh.index)), Bh = xh.index + xh[0].length
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2284` → after: `L18922-L18923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18922-L18923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18922-L18923) · [Before (L2284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2284)

```diff
-     const yZ = new Set([aZ.d.failedConnectionArgs.code, aZ.d.failedConnectionArgs2.code, aZ.d.failedConnectionArgs4.code, aZ.d.failedConnectionArgs5.code]);
+     return Bh < hh.length && bh.push(hh.slice(Bh)), bh
+   }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2286-L2289` → after: `L18925-L18936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18925-L18936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18925-L18936) · [Before (L2286-L2289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2286-L2289)

```diff
-     function rZ(ZZ) {
-       return "refused" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.at) && yZ.has(ZZ.code)
-     }
-     let NZ = 0;
+   function Rh(hh, bh) {
+     let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+     const xh = hh.map(((hh, bh) => (0, kh.jsxs)("li", {
+       children: [Zh(hh.text), hh.children.length > 0 && Rh(hh.children, !1)]
+     }, bh)));
+     return bh ? (0, kh.jsx)("ol", {
+       start: Bh,
+       children: xh
+     }) : (0, kh.jsx)("ul", {
+       children: xh
+     })
+   }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2291-L2292` → after: `L18938-L18985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18938-L18985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18938-L18985) · [Before (L2291-L2292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2291-L2292)

```diff
-     function gZ() {
-       return NZ++, 1 === NZ ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+   function nh(hh, bh) {
+     switch (hh.kind) {
+       case "heading":
+         return hh.level <= 2 ? (0, kh.jsx)("h3", {
+           children: Zh(hh.text)
+         }, bh) : (0, kh.jsx)("h4", {
+           children: Zh(hh.text)
+         }, bh);
+       case "paragraph":
+         return (0, kh.jsx)("p", {
+           children: Zh(hh.text)
+         }, bh);
+       case "list":
+         return (0, kh.jsx)(xh.Fragment, {
+           children: Rh(hh.items, hh.ordered)
+         }, bh);
+ ... (32 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2295-L2298` → after: `L18989-L19021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18989-L19021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L18989-L19021) · [Before (L2295-L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2295-L2298)

```diff
-     function IZ(ZZ) {
-       var fZ;
-       return null !== (fZ = Object.keys(sZ.d).find((fZ => sZ.d[fZ] === ZZ))) && void 0 !== fZ ? fZ : null
-     }
+   function oh(hh) {
+     let {
+       markdown: bh
+     } = hh, Bh = 0;
+     return (0, kh.jsx)("div", {
+       className: "StudioAiAnswerText",
+       children: (0, Vh.D)(bh).map(((hh, bh) => {
+         if ("list" !== hh.kind || !hh.ordered) return Bh = 0, nh(hh, bh);
+         const Vh = Bh + 1;
+         return Bh += hh.items.length, (0, kh.jsx)(xh.Fragment, {
+           children: Rh(hh.items, !0, Vh)
+         }, bh)
+       }))
+     })
+   }
+ }, 8420: (hh, bh, Bh) => {
+ ... (17 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2300-L2315` → after: `L19023-L19025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR19023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L19023-L19025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L19023-L19025) · [Before (L2300-L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2300-L2315)

```diff
-     function CZ(ZZ) {
-       return "notWhitelisted" === ZZ ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const KZ = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
-     }
-   },
-   13785: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ
-     });
-     let aZ = null,
-       sZ = null;
+   function vh(hh, bh) {
+     return `${hh.url}${encodeURIComponent(bh.toWellFormed())}`
+   }
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2317-L2320` → after: `L19027-L19034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR19027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L19027-L19034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L19027-L19034) · [Before (L2317-L2320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2317-L2320)

```diff
-     function GZ() {
-       return aZ ??= Promise.all([QZ.e(308), QZ.e(1)]).then((() => QZ(45027))).then((ZZ => (sZ = ZZ, ZZ)), (ZZ => {
-         throw aZ = null, ZZ
-       })), aZ
+   function Zh(hh) {
+     const bh = vh(Vh, hh);
+     return bh.length <= 3e4 ? {
+       url: bh,
+       sendsPrompt: !0
+     } : {
+       url: new URL(Vh.url).origin,
+       sendsPrompt: !1
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2322-L2374` → after: `L19036-L19040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR19036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L19036-L19040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L19036-L19040) · [Before (L2322-L2374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2322-L2374)

```diff
-   },
-   13819: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => sZ,
-       e: () => aZ
-     });
-     const aZ = "skyblockSkills",
-       sZ = "skills_test_gym"
-   },
-   8518: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       B: () => NZ,
-       d: () => pZ,
-       e: () => sZ,
-       g: () => IZ,
-       i: () => CZ,
- ... (37 more removed lines; see GitHub link above)
+   }
+ }, 8428: (hh, bh, Bh) => {
+   function xh(hh) {
+     return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
+   }
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2376-L2378` → after: `L19042-L19062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR19042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L19042-L19062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L19042-L19062) · [Before (L2376-L2378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2376-L2378)

```diff
-     function vZ(ZZ) {
-       return gZ.includes(ZZ)
-     }
+   function Vh(hh) {
+     return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
+   }
+   Bh.d(bh, {
+     e: () => Vh,
+     f: () => xh
+   })
+ }, 55545: (hh, bh, Bh) => {
+   Bh.d(bh, {
+     c: () => nh,
+     g: () => vh,
+     k: () => Vh,
+     o: () => xh,
+     q: () => Rh
+   });
+   const xh = 10,
+ ... (5 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2380-L2407` → after: `L19064-L19066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR19064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L19064-L19066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/129.js#L19064-L19066) · [Before (L2380-L2407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/129.js#L2380-L2407)

```diff
-     function uZ(ZZ) {
-       return IZ.includes(ZZ)
-     }
-     const qZ = ["global", "perLobby", "none"]
-   },
-   13791: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
-   },
-   13799: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJg … [truncated]
-   },
-   13804: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9 … [truncated]
-   },
-   9991: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
- ... (12 more removed lines; see GitHub link above)
+   function Rh(hh) {
+     var bh, Bh, xh, Vh, Rh, nh, oh;
+     return hh.messages.length > Oh || hh.messages.some((hh => hh.content.length > vh)) || (null !== (bh = null === (Bh = hh.toolsJson) || void 0 === Bh ? void 0 : Bh.length) && void 0 !== bh ? bh : 0) > Zh || (null !== (xh = null === (Vh = hh.request) || void 0 === Vh ? void 0 :  … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/130.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/130.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [130];
+ export const ids = [130, 150];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L4)

```diff
-   10621: (ZZ, fZ, QZ) => {
+   13924: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L6-L10)

```diff
-       b: () => uZ,
-       e: () => qZ,
-       h: () => oZ,
-       i: () => vZ,
-       j: () => zZ
+       d: () => wh
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L8-L10) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L12)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1546),
+       Vh = Bh(1320),
+       kh = Bh(1326),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L14-L22` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L12-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L12-L24) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L14-L22)

```diff
-       GZ = QZ(1509),
-       pZ = QZ(2696),
-       yZ = QZ(1829),
-       rZ = QZ(4500),
-       NZ = QZ(2593),
-       gZ = QZ(10630),
-       IZ = QZ(10635),
-       CZ = QZ(10638),
-       KZ = QZ(1395);
+       vh = Bh(52),
+       Zh = Bh(1965),
+       Rh = Bh(5596),
+       nh = Bh(1467),
+       oh = Bh(3319),
+       Wh = Bh(1937),
+       Th = Bh(3306),
+       Hh = Bh(5287),
+       th = Bh(5662),
+       fh = Bh(1388),
+       Xh = Bh(1364);
+     const Kh = 15e3,
+       mh = 2500;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L27-L28` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L29-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L29-L31) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L27-L28)

```diff
-         report: QZ,
-         group: aZ
+         eventName: Bh,
+         inPlace: kh = !1,
+         children: wh
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L30-L38` → after: `L33-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L33-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L33-L241) · [Before (L30-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L30-L38)

```diff
-       const sZ = null === (fZ = QZ.teamLabels) || void 0 === fZ ? void 0 : fZ[aZ.team];
-       return (0, KZ.jsxs)("span", {
-         className: "PostMatchTeamName SmallTextBold",
-         style: {
-           "--teamColour": null === aZ.colour ? void 0 : (0, CZ.b)(aZ.colour)
-         },
-         children: [void 0 !== sZ && (0, KZ.jsx)(NZ.c, {
-           text: sZ
-         }), void 0 === sZ && aZ.team]
+       const {
+         t: Ch
+       } = (0, nh.D)(), ih = Vh.g[Bh], [Yh, Qh] = (0, vh.useState)((() => Date.now() >= ih.endsAt.getTime())), [Lh, ph] = (0, vh.useState)("overall"), dh = function(hh, bh) {
+         const {
+           userContext: Bh,
+           isUserContextUpdating: xh
+         } = (0, fh.e)(), Vh = `${hh}:${bh}`, [kh, Oh] = (0, vh.useState)({
+           requestKey: Vh,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, vh.useEffect)((() => {
+           if (xh) return;
+           let kh, vh = !1;
+           const Rh = async () => {
+ ... (193 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L44` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L247-L248) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L44)

```diff
-         row: fZ
+         event: bh,
+         progress: Bh
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L48-L52` → after: `L252-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L252-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L252-L290) · [Before (L48-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L48-L52)

```diff
-       } = (0, GZ.J)();
-       return fZ.isMvp || fZ.isSvp ? (0, KZ.jsx)("span", {
-         className: sZ()("PostMatchTag", fZ.isMvp ? "Tag-mvp" : "Tag-svp"),
-         children: QZ(fZ.isMvp ? "postMatch:mvp" : "postMatch:svp")
-       }) : null
+       } = (0, nh.D)(), Vh = null !== Bh && bh.prizeGoals.some(((hh, bh) => Bh[bh] >= hh.target));
+       let kh = 1 === bh.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return Vh && (kh = "gameEvents:prizeEarned"), (0, Xh.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, Xh.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: xh(kh)
+         }), (0, Xh.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: bh.prizeGoals.map(((hh, bh) => {
+             const Vh = null === Bh ? null : Math.min(Bh[bh], hh.target);
+             return (0, Xh.jsxs)(vh.Fragment, {
+               children: [bh > 0 && (0, Xh.jsx)("div", {
+                 className: "GameEventPanelGoalsOr",
+                 children: xh("gameEvents:goalsOr")
+               }), (0, Xh.jsxs)("div", {
+ ... (23 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L57` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L333) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L57)

```diff
-         row: fZ
+         gameNameWithVariation: bh
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L59-L64` → after: `L335-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L335-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L335-L601) · [Before (L59-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L59-L64)

```diff
-       const {
-         t: QZ
-       } = (0, GZ.J)();
-       return !0 !== fZ.left ? null : (0, KZ.jsx)("span", {
-         className: "PostMatchTag Tag-left",
-         children: QZ("postMatch:left")
+       const Bh = (0, Ih.F)(bh),
+         [xh, Vh] = (0, Xh.useState)(null);
+       if ((0, Xh.useEffect)((() => {
+           if (!Bh) return;
+           let hh = !0;
+           return Promise.all([(0, Jh.h)(Bh), (0, ah.g)()]).then((bh => {
+             let [Bh] = bh;
+             hh && Vh(Bh)
+           })).catch((hh => {
+             console.error(`Failed to load the page copy for ${Bh.name}`, hh)
+           })), () => {
+             hh = !1
+           }
+         }), [Bh]), !Bh || !xh || xh.name !== Bh.name) return null;
+       const kh = (0, Jh.g)(xh),
+         Oh = new Set((0, Sh.e)((0, Nh.m)()).map((hh => (0, Ih.u)(hh)))),
+ ... (251 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L70` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L607) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L70)

```diff
-         row: fZ
+         icon: bh
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L72-L78` → after: `L609-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L609-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L609-L632) · [Before (L72-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L72-L78)

```diff
-       const {
-         t: QZ
-       } = (0, GZ.J)();
-       return fZ.isViewer ? (0, KZ.jsx)("span", {
-         className: "PostMatchTag Tag-you",
-         children: QZ("postMatch:you")
-       }) : null
+       const [Bh, xh] = (0, Xh.useState)(null), [Vh, kh] = (0, Xh.useState)(!1);
+       return (0, Xh.useEffect)((() => {
+         let hh = !0;
+         return function(hh) {
+           let bh = Wb.get(hh);
+           return void 0 === bh && (bh = (0, Mh.d)().then((bh => {
+             let {
+               drawBlockIcon: Bh
+             } = bh;
+             return Bh(hh, nb, ob, (() => Rb[hh]))
+           })).then((hh => hh.toDataURL())), Wb.set(hh, bh), bh.catch((() => {
+             Wb.delete(hh)
+           }))), bh
+         }(bh).then((bh => {
+           hh && xh(bh)
+         }), (Bh => {
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L84-L85` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L637-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L637-L638) · [Before (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L84-L85)

```diff
-         view: fZ,
-         lobbyOutfits: QZ
+         url: bh,
+         smooth: Bh = !1
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L87-L109` → after: `L640-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L640-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L640-L642) · [Before (L87-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L87-L109)

```diff
-       const aZ = fZ.groups.flatMap((ZZ => {
-         if (fZ.report.teams || ZZ.rows.length <= hZ) return [{
-           key: ZZ.team,
-           group: ZZ
-         }];
-         const QZ = Math.ceil(ZZ.rows.length / 2);
-         return [{
-           key: `${ZZ.team}-1`,
-           group: {
-             ...ZZ,
-             rows: ZZ.rows.slice(0, QZ)
-           }
-         }, {
-           key: `${ZZ.team}-2`,
-           group: {
-             ...ZZ,
- ... (7 more removed lines; see GitHub link above)
+       return (0, Fh.jsx)("span", {
+         className: th()("RankedTierIcon", {
+           RankedTierIconSmooth: Bh
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L111-L115` → after: `L644-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L644-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L644-L647) · [Before (L111-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L111-L115)

```diff
-         children: aZ.map((ZZ => (0, KZ.jsx)(nZ, {
-           view: fZ,
-           group: ZZ.group,
-           lobbyOutfits: QZ
-         }, ZZ.key)))
+         style: void 0 === bh ? void 0 : {
+           backgroundImage: `url("${bh}")`
+         },
+         "aria-hidden": "true"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L122-L124` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L653-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L653-L654) · [Before (L122-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L122-L124)

```diff
-         view: QZ,
-         group: aZ,
-         lobbyOutfits: NZ
+         name: bh,
+         color: Bh
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L126-L133` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L656-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L656-L659) · [Before (L126-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L126-L133)

```diff
-       const {
-         t: CZ
-       } = (0, GZ.J)(), hZ = (0, pZ.d)("players", gZ.b), oZ = NZ ? hZ : gZ.b, {
-         columns: nZ
-       } = QZ.report, JZ = !QZ.report.teams;
-       return (0, KZ.jsxs)("table", {
-         className: sZ()("PostMatchTable", {
-           Won: aZ.won
+       const xh = bh === Tb;
+       return (0, Fh.jsx)("span", {
+         className: th()("RankedTierName", {
+           RankedTierNameTop: xh
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L135-L136` → after: `L661-L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L661-L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L661-L662) · [Before (L135-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L135-L136)

```diff
-         style: {
-           "--teamColour": null !== (fZ = aZ.colour) && void 0 !== fZ ? fZ : void 0
+         style: xh ? void 0 : {
+           color: (0, Ah.f)(Bh)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L138-L148` → after: `L664-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L664-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L664-L696) · [Before (L138-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L138-L148)

```diff
-         children: [(0, KZ.jsx)("thead", {
-           children: (0, KZ.jsxs)("tr", {
-             children: [(0, KZ.jsxs)("th", {
-               className: "PostMatchTableName",
-               children: [JZ && CZ("postMatch:player"), !JZ && (0, KZ.jsxs)("span", {
-                 className: "PostMatchTableTeam",
-                 children: [(0, KZ.jsx)(vZ, {
-                   report: QZ.report,
-                   group: aZ
-                 }), aZ.won && (0, KZ.jsx)(yZ.d, {
-                   name: "trophy"
+         children: bh
+       })
+     }
+     var Kb = Bh(1804),
+       mb = Bh(1569);
+ 
+     function wb(hh) {
+       let {
+         min: bh,
+         max: Bh
+       } = hh;
+       return Bh === 1 / 0 ? `${bh}+` : `${bh}\u2013${Bh-1}`
+     }
+ 
+     function lb() {
+       const {
+ ... (17 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L155-L186` → after: `L699-L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L699-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L699-L726) · [Before (L155-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L155-L186)

```diff
-             }, ZZ.key)))]
-           })
-         }), (0, KZ.jsx)("tbody", {
-           children: aZ.rows.map((ZZ => {
-             const fZ = (0, gZ.n)(ZZ, oZ.byId);
-             return (0, KZ.jsxs)("tr", {
-               className: sZ()({
-                 IsLocal: ZZ.isLocal,
-                 Won: ZZ.won,
-                 Left: !0 === ZZ.left
-               }),
-               children: [(0, KZ.jsx)("td", {
-                 className: "PostMatchTableName",
-                 children: (0, KZ.jsxs)("div", {
-                   className: "PostMatchTablePlayer",
-                   children: [JZ && (0, KZ.jsx)("span", {
- ... (16 more removed lines; see GitHub link above)
+             }), (0, Fh.jsx)("tbody", {
+               children: jh().reverse().map((hh => (0, Fh.jsxs)("tr", {
+                 children: [(0, Fh.jsx)("th", {
+                   scope: "row",
+                   children: (0, Fh.jsxs)("div", {
+                     className: "RankGuideRank",
+                     children: [(0, Fh.jsx)(Hb, {
+                       icon: hh.icon
+                     }), (0, Fh.jsx)(Xb, {
+                       name: hh.name,
+                       color: hh.color
+                     })]
+                   })
+                 }), (0, Fh.jsxs)("td", {
+                   children: [(0, Fh.jsx)("div", {
+                     className: "RankGuideRange",
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L188-L196` → after: `L728-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L728-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L728-L731) · [Before (L188-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L188-L196)

```diff
-                 })
-               }), nZ.map((fZ => {
-                 var QZ;
-                 return (0, KZ.jsx)("td", {
-                   children: null !== (QZ = ZZ.stats[fZ.key]) && void 0 !== QZ ? QZ : 0
-                 }, fZ.key)
-               }))]
-             }, ZZ.index)
-           }))
+                 })]
+               }, hh.name)))
+             })]
+           })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L200-L208` → after: `L735-L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L735-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L735-L747) · [Before (L200-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L200-L208)

```diff
-   },
-   10635: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => rZ
-     });
-     var aZ = QZ(1829),
-       sZ = QZ(2820),
-       GZ = QZ(2593),
-       pZ = QZ(1395);
+     let Cb = !1;
+ 
+     function ib() {
+       if (Cb) return;
+       Cb = !0;
+       Kb.NotificationProvider.showCustomPopup({
+         body: (0, Fh.jsx)(lb, {}),
+         middleScreenPopupClassName: "RankGuidePopup"
+       }).getResult().then((() => {
+         Cb = !1
+       }))
+     }
+     const Yb = Dh();
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L211-L224` → after: `L750-L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L750-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L750-L756) · [Before (L211-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L211-L224)

```diff
-       let {
-         column: fZ
-       } = ZZ;
-       const QZ = fZ.icon;
-       return void 0 === QZ ? null : "item" in QZ ? (0, pZ.jsx)("span", {
-         className: "PostMatchStatIcon PostMatchItemIcon",
-         children: (0, pZ.jsx)(sZ.d, {
-           itemName: QZ.item,
-           amount: 0
-         })
-       }) : (0, pZ.jsx)(aZ.d, {
-         className: "PostMatchStatIcon",
-         name: QZ.icon
-       })
+       return `rankedStandingLines:${hh}`
+     }
+ 
+     function Lb(hh, bh) {
+       try {
+         localStorage.setItem(Qb(hh), String(bh))
+       } catch {}
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L229` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L762) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L229)

```diff
-         column: fZ
+         standing: Bh
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L232-L234` → after: `L773-L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L773-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L773-L776) · [Before (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L232-L234)

```diff
-         className: "PostMatchStatLabel",
-         children: [(0, pZ.jsx)(yZ, {
-           column: fZ
+         className: "RankedStanding",
+         children: [(0, Fh.jsx)(Uh.b, {
+           name: "pc" === Bh.inputClass ? "desktop" : "mobile-screen-button",
+           className: "RankedStandingDevice"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L236-L239` → after: `L778-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L778-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L778-L789) · [Before (L236-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L236-L239)

```diff
-           className: "PostMatchStatName",
-           children: (0, pZ.jsx)(GZ.c, {
-             text: fZ.label
-           })
+           className: "RankedStandingDeviceName",
+           children: "pc" === Bh.inputClass ? xh("homePage:rankedOnPc") : xh("homePage:rankedOnPhone")
+         }), Vh && (0, Fh.jsx)(Hb, {
+           icon: Vh.icon
+         }), null !== Bh.tierName && null !== Bh.tierColor ? (0, Fh.jsx)(Xb, {
+           name: Bh.tierName,
+           color: Bh.tierColor
+         }) : (0, Fh.jsx)("span", {
+           children: xh("homePage:rankedUnranked")
+         }), (0, Fh.jsx)("span", {
+           className: "RankedStandingMmr",
+           children: null !== (bh = Bh.mmr) && void 0 !== bh ? bh : `${Math.min(Bh.gamesPlayed,qh)}/${qh}`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L264-L265` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L796) · [Before (L264-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L264-L265)

```diff
-         view: fZ,
-         lobbyOutfits: QZ
+         gameNameWithVariation: bh
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L267-L276` → after: `L798-L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L798-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L798-L852) · [Before (L267-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L267-L276)

```diff
-       const GZ = (0, yZ.d)("players", IZ.b),
-         uZ = QZ ? GZ : IZ.b,
-         qZ = fZ.advanced,
-         [zZ, hZ] = (0, sZ.useState)((() => new Set)),
-         oZ = fZ.groups.flatMap((ZZ => ZZ.rows)),
-         nZ = (0, sZ.useRef)(null),
-         {
-           after: JZ
-         } = (0, KZ.k)(nZ, "x");
-       return (0, vZ.jsx)("div", {
+       const {
+         t: Bh
+       } = (0, Rh.D)(), {
+         userContext: xh,
+         isUserContextUpdating: Vh
+       } = (0, Ch.e)(), kh = (0, eh.ob)(bh), Oh = (0, eh.wb)(bh) === Gh && function(hh) {
+         return yh.includes(hh)
+       }(kh), [vh, Zh] = (0, Xh.useState)(null), nh = `${xh.getPlayerName()}|${bh}`;
+       (0, Xh.useEffect)((() => {
+         let hh = !0;
+         return Oh && !Vh && async function(hh, bh) {
+           try {
+             const Bh = await (0, rh.postJsonWithMetricsCookiesAndJsonResponse)(`${Ph.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
+               variation: bh
+             }, {
+               retries: 1
+ ... (39 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L278-L279` → after: `L854-L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L854-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L854-L902) · [Before (L278-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L278-L279)

```diff
-         className: pZ()("PostMatchAdvanced", {
-           MoreRight: JZ
+         type: "button",
+         className: "RankedStandings",
+         "aria-haspopup": "dialog",
+         onClick: ib,
+         children: [(0, Fh.jsx)("span", {
+           className: "RankedStandingsLabel",
+           children: Bh("homePage:rankGuide")
+         }), oh.map((hh => (0, Fh.jsx)(pb, {
+           standing: hh
+         }, hh.inputClass)))]
+       })
+     }
+     var Ib = Bh(7724),
+       Jb = Bh(87),
+       Sb = Bh(1965),
+       ab = Bh(7666),
+ ... (33 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L281-L361` → after: `L904-L913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L904-L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L904-L913) · [Before (L281-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L281-L361)

```diff
-         children: (0, vZ.jsxs)("table", {
-           className: "PostMatchAdvancedTable",
-           children: [(0, vZ.jsx)("thead", {
-             children: (0, vZ.jsxs)("tr", {
-               children: [(0, vZ.jsx)("th", {
-                 className: "PostMatchAdvancedCorner"
-               }), oZ.map((ZZ => {
-                 var fZ;
-                 const QZ = (0, IZ.n)(ZZ, uZ.byId);
-                 return (0, vZ.jsxs)("th", {
-                   className: pZ()("PostMatchAdvancedPlayer", {
-                     IsLocal: ZZ.isLocal,
-                     Left: !0 === ZZ.left
-                   }),
-                   style: {
-                     "--teamColour": null !== (fZ = ZZ.colour) && void 0 !== fZ ? fZ : void 0
- ... (65 more removed lines; see GitHub link above)
+         children: (0, Fh.jsx)(Uh.b, {
+           name: Bh ? "triangle-exclamation" : "star"
+         })
+       }) : (0, Fh.jsx)("div", {
+         className: th()("FeaturedGamesPopupSlotThumbnail", Zh.e),
+         style: (0, Zh.d)(Vh),
+         role: "img",
+         "aria-label": bh.name,
+         children: (0, Fh.jsx)(Zh.b, {
+           image: Vh
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L375-L378` → after: `L920-L921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L920-L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L920-L921) · [Before (L375-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L375-L378)

```diff
-         report: fZ,
-         view: QZ,
-         advancedOpen: sZ,
-         lobbyOutfits: GZ = !0
+         schematicId: bh,
+         gameName: Bh
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L381-L387` → after: `L945-L1023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L945-L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L945-L1023) · [Before (L381-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L381-L387)

```diff
-         className: "PostMatchBody",
-         children: [sZ && (0, vZ.jsx)(uZ, {
-           view: QZ,
-           lobbyOutfits: GZ
-         }), !sZ && fZ.columns.length > 0 && (0, vZ.jsx)(aZ.h, {
-           view: QZ,
-           lobbyOutfits: GZ
+         className: "FeaturedGamesPopupBody",
+         children: [(0, Fh.jsx)(mb.e, {
+           role: "heading",
+           "aria-level": 1,
+           children: "Featured Games"
+         }), !Oh && !Zh && (0, Fh.jsx)("div", {
+           className: "FeaturedGamesPopupLoader",
+           children: (0, Fh.jsx)(BB.c, {})
+         }), Zh && (0, Fh.jsx)("div", {
+           className: "FeaturedGamesPopupError",
+           children: Zh
+         }), Oh && (0, Fh.jsxs)(Fh.Fragment, {
+           children: [(0, Fh.jsx)("div", {
+             className: "FeaturedGamesPopupSlots",
+             children: Oh.map((hh => {
+               const Bh = hh.schematicId === bh,
+ ... (63 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L391-L407` → after: `L1027-L1030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1027-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1027-L1030) · [Before (L391-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L391-L407)

```diff
-   },
-   10630: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => IZ,
-       d: () => qZ,
-       f: () => CZ,
-       g: () => yZ,
-       h: () => NZ,
-       l: () => gZ,
-       n: () => KZ,
-       o: () => zZ,
-       q: () => uZ,
-       s: () => pZ
-     });
-     var aZ = QZ(167),
-       sZ = QZ(7618);
- ... (1 more removed lines; see GitHub link above)
+     var kB = Bh(7716),
+       OB = Bh(7560);
+     const vB = 8,
+       ZB = 12;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L410` → after: `L1033-L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1033-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1033-L1055) · [Before (L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L410)

```diff
-       return Math.min(ZZ.winners.length, GZ)
+       let {
+         customLobbies: bh,
+         favouriteLobbies: Bh,
+         toggleLikeLobby: xh,
+         showReport: Vh
+       } = hh;
+       const [kh, Oh] = (0, Xh.useState)(vB);
+       return (0, Xh.useEffect)((() => {
+         if (kh >= bh.length) return;
+         let hh = !0;
+         return (0, ah.g)().then((() => {
+           hh && Oh(kh + ZB)
+         })), () => {
+           hh = !1
+         }
+       }), [kh, bh.length]), (0, Fh.jsx)(Fh.Fragment, {
+ ... (7 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L414-L451` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1090) · [Before (L414-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L414-L451)

```diff
-       var QZ;
-       let sZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const GZ = new Set(ZZ.winnerIndices),
-         pZ = new Set(ZZ.svpIndices),
-         yZ = ZZ.players.map(((QZ, yZ) => {
-           var rZ;
-           return {
-             ...QZ,
-             index: yZ,
-             isLocal: null !== fZ && QZ.id === fZ,
-             isViewer: null !== sZ && sZ !== fZ && QZ.id === sZ,
-             won: GZ.has(yZ),
-             isMvp: ZZ.mvpIndex === yZ,
-             isSvp: pZ.has(yZ),
-             colour: ZZ.teams && null !== QZ.team && null !== (rZ = (0, aZ.mb)(QZ.team)) && void 0 !== rZ ? rZ : null
-           }
- ... (22 more removed lines; see GitHub link above)
+       const Bh = Mb.j[hh.schematicId];
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L453-L460` → after: `L1092-L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1092-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1092-L1106) · [Before (L453-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L453-L460)

```diff
-         report: ZZ,
-         result: rZ(ZZ, NZ),
-         rows: yZ,
-         local: NZ,
-         groups: gZ,
-         winners: yZ.filter((ZZ => ZZ.won && !0 !== ZZ.left)),
-         winningGroup: ZZ.teams ? gZ.find((ZZ => ZZ.won)) : void 0,
-         advanced: vZ(ZZ, yZ)
+         listedVariations: [],
+         backgroundImage: (0, Oh.e)(hh, "large"),
+         badges: (0, oh.filterBadges)(null === Bh || void 0 === Bh ? void 0 : Bh.badges),
+         category: hh.gameCategory,
+         title: void 0 !== (null === Bh || void 0 === Bh ? void 0 : Bh.title) ? bh(Bh.title) : hh.name,
+         variationTitle: null,
+         description: void 0 !== (null === Bh || void 0 === Bh ? void 0 : Bh.description) ? bh(Bh.description) : hh.description,
+         ownerSocialPreviewWithoutLocation: "owner" in hh ? hh.owner : null,
+         ccu: hh.ccu,
+         favourites: hh.favourites,
+         isFavourite: null,
+         useRejoinLastLobbyButton: "persistWorld" in hh ? hh.persistWorld : null,
+         showWorldsInsteadOfCustomLobbies: !1,
+         canCreateCustomLobbies: !0,
+         countdownInformation: null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L482-L483` → after: `L1111-L1118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1111-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1111-L1118) · [Before (L482-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L482-L483)

```diff
-       var fZ;
-       return !0 === ZZ.left ? ZZ.index + 1 : null !== (fZ = ZZ.place) && void 0 !== fZ ? fZ : ZZ.index + 1
+       var bh, Bh, xh;
+       return null !== (bh = null !== (Bh = (0, mB.l)() ? function(hh) {
+         for (const [bh, Bh] of Object.entries(wB)) {
+           const xh = [bh, ...Bh.map((hh => (0, eh.sb)(bh, hh)))];
+           if (xh.includes(hh)) return xh
+         }
+         return null
+       }(hh) : null) && void 0 !== Bh ? Bh : null === (xh = Mb.e[hh]) || void 0 === xh ? void 0 : xh.listedVariations) && void 0 !== bh ? bh : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L485-L489` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1120) · [Before (L485-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L485-L489)

```diff
-     const IZ = {
-       ids: [],
-       byId: {},
-       localId: null
-     };
+     const QB = (0, Eb.c)() ? (0, Xh.lazy)((() => Promise.all([Bh.e(319), Bh.e(314), Bh.e(317), Bh.e(321), Bh.e(298)]).then((() => Bh(44867))))) : null;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L491-L494` → after: `L1122-L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1122-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1122-L1130) · [Before (L491-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L491-L494)

```diff
-     function CZ(ZZ, fZ) {
-       var QZ, aZ;
-       const GZ = null === (QZ = fZ[ZZ.id]) || void 0 === QZ ? void 0 : QZ.cosmetics;
-       return GZ ? Object.entries((0, sZ.m)(GZ)) : null !== (aZ = ZZ.cosmetics) && void 0 !== aZ ? aZ : []
+     function LB() {
+       const {
+         gameNameWithVariation: hh
+       } = (0, gb.t)();
+       if ((0, Xh.useEffect)(TB.u, []), hh && (0, Db.p)(hh)) return (0, Fh.jsx)(pB, {
+         urlId: hh
+       }, hh);
+       const bh = hh && (0, jb.i)(hh) ? hh : "firstParty";
+       return (0, Fh.jsx)(IB, {}, bh)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L497-L500` → after: `L1133-L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1133-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1133-L1170) · [Before (L497-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L497-L500)

```diff
-     function KZ(ZZ, fZ) {
-       var QZ;
-       const aZ = null === (QZ = fZ[ZZ.id]) || void 0 === QZ ? void 0 : QZ.cosmetics;
-       return aZ || (void 0 !== ZZ.cosmetics ? Object.fromEntries(ZZ.cosmetics) : void 0)
+     function pB(hh) {
+       let {
+         urlId: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Rh.D)(), {
+         userContext: xh,
+         isUserContextUpdating: Vh
+       } = (0, Ch.e)(), kh = (0, Xh.useMemo)((() => (0, Nb.i)(bh)), [bh]);
+       (0, Xh.useMemo)((() => {
+         if (null === kh) return;
+         const hh = rh.userContextManager.peekCurrentUserContext();
+         (null !== hh ? Sb.c.getGame(hh, kh.schematicId) : rh.userContextManager.getCurrentUserContext().then((hh => Sb.c.getGame(hh, kh.schematicId)))).catch((hh => {
+           null === (0, Sb.j)(hh) && console.error(`Failed to get the custom game ${kh.schematicId}`, hh), (0, Nb.f)(bh)
+         }))
+ ... (22 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L504-L510` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1174) · [Before (L504-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L504-L510)

```diff
-       return ZZ.advanced.map((ZZ => ({
-         ...ZZ,
-         columns: ZZ.columns.filter((ZZ => fZ.some((fZ => {
-           var QZ;
-           return 0 !== (null !== (QZ = fZ.stats[ZZ.key]) && void 0 !== QZ ? QZ : 0)
-         }))))
-       }))).filter((ZZ => ZZ.columns.length > 0))
+       (0, Fb.navigateToHomePage)(), (0, KB.g)(hh, bh)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L515-L516` → after: `L1224-L1829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1224-L1829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1224-L1829) · [Before (L515-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L515-L516)

```diff
-       const QZ = null === (fZ = ZZ.winningGroup) || void 0 === fZ ? void 0 : fZ.rows;
-       return ZZ.groups.every((ZZ => 1 === ZZ.rows.length)) && 1 === (null === QZ || void 0 === QZ ? void 0 : QZ.length) && !0 !== QZ[0].left ? QZ[0] : void 0
+       uh = Ah.gameNameWithVariation, (0, Xh.useEffect)((() => {
+         if (!fB.c.has(uh)) return XB.d.setViewingGame(uh), () => {
+           XB.d.setViewingGame(null)
+         }
+       }), [uh]);
+       const [hb, bb] = (0, Xh.useState)(""), Bb = Xh.useRef(null), [xb, Vb] = (0, Xh.useState)(), kb = (0, jb.i)(Mh.gameNameWithVariation), Ob = (0, Xh.useMemo)((() => kb ? null : function(hh, bh, Bh) {
+         var xh, Vh;
+         const kh = Mb.e[hh];
+         return (0, lB.K)(kh) ? null : {
+           listedVariations: YB(hh),
+           backgroundImage: (0, Oh.i)(hh, (0, Oh.b)(kh)),
+           badges: (0, oh.filterBadges)(kh.badges),
+           category: kh.type,
+           title: Bh(kh.title),
+           variationTitle: kh.variationTitle ? Bh(kh.variationTitle) : null,
+           description: Bh(kh.description),
+ ... (590 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L521` → after: `L1833-L1866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1833-L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1833-L1866) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L521)

```diff
-       return "coop" !== ZZ.outcome
+       let {
+         variation: bh,
+         isSelected: Bh,
+         children: Vh
+       } = hh;
+       const Rh = Mb.e[bh],
+         oh = (0, Oh.i)(bh, (0, Oh.k)(Rh)),
+         Wh = (0, kh.f)(oh),
+         Th = (0, vh.d)([(0, Oh.f)(bh, (0, Oh.b)(Rh))]);
+       return (0, Fh.jsxs)(xh.c, {
+         as: Fb.LinkPreserveSearch,
+         level: 3,
+         surface: "raised",
+         to: (0, Ih.y)(bh),
+         replace: !0,
+         className: th()("GameInformationVariation", Zh.e, {
+ ... (18 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L524` → after: `L1869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1869) · [Before (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L524)

```diff
-   10638: (ZZ, fZ, QZ) => {
+   10673: (hh, bh, Bh) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L526-L527` → after: `L1871-L1872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1871-L1872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1871-L1872) · [Before (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L526-L527)

```diff
-       b: () => rZ,
-       e: () => NZ
+       e: () => Zh,
+       f: () => Rh
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L529` → after: `L1874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1874) · [Before (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L529)

```diff
-     var aZ = QZ(8405);
+     var xh = Bh(8428);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L544` → after: `L1889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1889) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L544)

```diff
-       const sZ = IZ((0, aZ.b)(fZ)),
+       const Vh = oh((0, xh.e)(bh)),
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L549` → after: `L1894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1894) · [Before (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L549)

```diff
-         pZ = (0, aZ.b)(ZZ);
+         Oh = (0, xh.e)(hh);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L552-L553` → after: `L1897-L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1897-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1897-L1898) · [Before (L552-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L552-L553)

```diff
-         const ZZ = (0, aZ.b)((0, aZ.d)(pZ.map((ZZ => ZZ + (255 - ZZ) * yZ / 100))));
-         if (GZ(ZZ)) return (0, aZ.d)(ZZ)
+         const hh = (0, xh.e)((0, xh.f)(Oh.map((hh => hh + (255 - hh) * vh / 100))));
+         if (kh(hh)) return (0, xh.f)(hh)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L566` → after: `L1911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1911) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L566)

```diff
-   10671: (ZZ, fZ, QZ) => {
+   10168: (hh, bh, Bh) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L568-L569` → after: `L1913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1913) · [Before (L568-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L568-L569)

```diff
-       b: () => pZ,
-       d: () => GZ
+       c: () => mh
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L571-L579` → after: `L1915-L2094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1915-L2094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L1915-L2094) · [Before (L571-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L571-L579)

```diff
-     var aZ = QZ(10648);
-     let sZ = {
-       open: async () => {
-         throw new Error(aZ.e.viewerLoadFailed.text)
-       },
-       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
-       encode: async () => null,
-       fileHandle: () => null,
-       markSaved: () => {}
+     var xh = Bh(52),
+       Vh = Bh(1924),
+       kh = Bh(1965),
+       Oh = Bh(3026),
+       vh = Bh(1388),
+       Zh = Bh(1937),
+       Rh = Bh(1815),
+       nh = Bh(1835),
+       oh = Bh(1326),
+       Wh = Bh.n(oh),
+       Th = Bh(10163),
+       Hh = Bh(1364);
+ 
+     function th(hh) {
+       let {
+         info: bh,
+ ... (164 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L583` → after: `L2179-L2238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2179-L2238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L2179-L2238) · [Before (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L583)

```diff
-       sZ = ZZ
+       return null === hh.manualOverride && hh.rows.some((hh => "reportHold" === hh.kind && !hh.passed))
+     }
+   },
+   13702: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => fh,
+       g: () => Xh
+     });
+     var xh = Bh(395),
+       Vh = Bh(889),
+       kh = Bh(128),
+       Oh = Bh(1305),
+       vh = Bh(734),
+       Zh = Bh(2639),
+       Rh = Bh(3138),
+       nh = Bh(1965),
+ ... (44 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L587` → after: `L2242-L2267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2242-L2267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L2242-L2267) · [Before (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L587)

```diff
-       return sZ
+       return (0, kh.s)(Zh.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function mh(hh, bh, Bh, xh, Vh) {
+       !0 === await oh.NotificationProvider.showPromptPopup({
+         icon: bh,
+         title: Bh,
+         confirmText: xh,
+         cancelText: hh("general:cancel")
+       }).getResult() && (0, Hh.navigatePreserveSearch)((0, th.l)((0, Oh.e)(Vh), "manage"))
+     }
+     async function wh(hh) {
+       try {
+         return await nh.c.getGame(await Wh.userContextManager.getCurrentUserContext(), hh, !0)
+       } catch (bh) {
+         return (0, nh.f)(bh) || console.error(`Failed to get game ${hh}`, bh), null
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L590` → after: `L2270-L2277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2270-L2277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L2270-L2277) · [Before (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L590)

```diff
-   10648: (ZZ, fZ, QZ) => {
+   8428: (hh, bh, Bh) => {
+     function xh(hh) {
+       return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
+     }
+ 
+     function Vh(hh) {
+       return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
+     }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L594-L595` → after: `L2288-L2291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2288-L2291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L2288-L2291) · [Before (L594-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L594-L595)

```diff
-       l: () => gZ,
-       n: () => rZ
+       j: () => nh,
+       m: () => oh,
+       o: () => Th,
+       p: () => Wh
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L597-L709` → after: `L2293-L2294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2293-L2294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L2293-L2294) · [Before (L597-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L597-L709)

```diff
-     var aZ = QZ(23);
-     const sZ = 1500,
-       GZ = 1e3,
-       pZ = {
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
- ... (97 more removed lines; see GitHub link above)
+     var xh = Bh(889),
+       Vh = Bh(8533);
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L712` → after: `L2297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L2297) · [Before (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L712)

```diff
-       return ZZ instanceof Error && yZ.has(ZZ.message) ? ZZ.message : void 0
+       return Oh(hh) === xh.e.gameOrPluginOnPlayerAuthRejected.code
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L716` → after: `L2301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L2301) · [Before (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L716)

```diff
-       aZ.l.jI("hideBottomMessage", ZZ.text)
+       return "object" === typeof hh && null !== hh ? hh.code : void 0
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L720-L726` → after: `L2306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L2306) · [Before (L720-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L720-L726)

```diff
-       var fZ;
-       const QZ = null !== (fZ = ZZ.timeoutMs) && void 0 !== fZ ? fZ : "Error" === ZZ.type ? sZ : GZ;
-       aZ.l.jI("showBottomMessage", {
-         message: ZZ.text,
-         timeoutLength: QZ,
-         type: ZZ.type
-       })
+       return "refused" === (null === hh || void 0 === hh ? void 0 : hh.at) && vh.has(hh.code)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L728-L729` → after: `L2308-L2313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2308-L2313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L2308-L2313) · [Before (L728-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L728-L729)

```diff
-   },
-   8405: (ZZ, fZ, QZ) => {
+     let Rh = 0;
+ 
+     function nh() {
+       return Rh++, 1 === Rh ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     }
+ 
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L731` → after: `L2315-L2316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2315-L2316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L2315-L2316) · [Before (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L731)

```diff
-       return `#${[0,1,2].map((fZ=>Math.round(Math.min(255,Math.max(0,ZZ[fZ]))).toString(16).padStart(2,"0"))).join("")}`
+       var bh;
+       return null !== (bh = Object.keys(Vh.b).find((bh => Vh.b[bh] === hh))) && void 0 !== bh ? bh : null
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L735` → after: `L2320-L2326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2320-L2326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L2320-L2326) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L735)

```diff
-       return [parseInt(ZZ.slice(1, 3), 16), parseInt(ZZ.slice(3, 5), 16), parseInt(ZZ.slice(5, 7), 16)]
+       return "notWhitelisted" === hh ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const Th = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L740` → after: `L2332-L2426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2332-L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/130.js#L2332-L2426) · [Before (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/130.js#L740)

```diff
-     })
+     });
+     let xh = null,
+       Vh = null;
+ 
+     function kh() {
+       return xh ??= Promise.all([Bh.e(312), Bh.e(1)]).then((() => Bh(44935))).then((hh => (Vh = hh, hh)), (hh => {
+         throw xh = null, hh
+       })), xh
+     }
+   },
+   13974: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Vh,
+       g: () => xh
+     });
+     const xh = "skyblockSkills",
+ ... (79 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/131.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/131.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L4)

```diff
-   10630: (ZZ, fZ, QZ) => {
+   10654: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L8` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L7) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L8)

```diff
-       f: () => CZ,
+       e: () => fh,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L15` → after: `L402-L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L402-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L402-L403) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L15)

```diff
-       s: () => pZ
+       u: () => Xh,
+       y: () => th
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L17-L18` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L405-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L405-L406) · [Before (L17-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L17-L18)

```diff
-     var aZ = QZ(167),
-       sZ = QZ(7618);
+     var xh = Bh(133),
+       Vh = Bh(7659);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L40` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L428) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L40)

```diff
-             colour: ZZ.teams && null !== QZ.team && null !== (rZ = (0, aZ.mb)(QZ.team)) && void 0 !== rZ ? rZ : null
+             colour: hh.teams && null !== Bh.team && null !== (Zh = (0, xh.db)(Bh.team)) && void 0 !== Zh ? Zh : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L43` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L431) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L43)

```diff
-         NZ = null !== (QZ = yZ.find((ZZ => ZZ.isLocal))) && void 0 !== QZ ? QZ : null,
+         Rh = null !== (Bh = vh.find((hh => hh.isLocal))) && void 0 !== Bh ? Bh : null,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L48` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L436) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L48)

```diff
-             const ZZ = null !== (QZ = aZ.team) && void 0 !== QZ ? QZ : "";
+             const hh = null !== (Bh = xh.team) && void 0 !== Bh ? Bh : "";
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L95` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L483) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L95)

```diff
-       return !0 === ZZ.left ? ZZ.index + 1 : null !== (fZ = ZZ.place) && void 0 !== fZ ? fZ : ZZ.index + 1
+       return !0 === hh.left ? hh.index + 1 : null !== (bh = hh.place) && void 0 !== bh ? bh : hh.index + 1
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L106` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L494) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L106)

```diff
-       return GZ ? Object.entries((0, sZ.m)(GZ)) : null !== (aZ = ZZ.cosmetics) && void 0 !== aZ ? aZ : []
+       return kh ? Object.entries((0, Vh.m)(kh)) : null !== (xh = hh.cosmetics) && void 0 !== xh ? xh : []
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L120` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L508) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L120)

```diff
-           return 0 !== (null !== (QZ = fZ.stats[ZZ.key]) && void 0 !== QZ ? QZ : 0)
+           return 0 !== (null !== (Bh = bh.stats[hh.key]) && void 0 !== Bh ? Bh : 0)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L136` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L524) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L136)

```diff
-   10638: (ZZ, fZ, QZ) => {
+   10673: (hh, bh, Bh) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L138-L139` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L526-L527) · [Before (L138-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L138-L139)

```diff
-       b: () => rZ,
-       e: () => NZ
+       e: () => Zh,
+       f: () => Rh
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L141` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L529) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L141)

```diff
-     var aZ = QZ(8405);
+     var xh = Bh(8428);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L156` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L544) · [Before (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L156)

```diff
-       const sZ = IZ((0, aZ.b)(fZ)),
+       const Vh = oh((0, xh.e)(bh)),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L161` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L549) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L161)

```diff
-         pZ = (0, aZ.b)(ZZ);
+         Oh = (0, xh.e)(hh);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L164-L165` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L552-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L552-L553) · [Before (L164-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L164-L165)

```diff
-         const ZZ = (0, aZ.b)((0, aZ.d)(pZ.map((ZZ => ZZ + (255 - ZZ) * yZ / 100))));
-         if (GZ(ZZ)) return (0, aZ.d)(ZZ)
+         const hh = (0, xh.e)((0, xh.f)(Oh.map((hh => hh + (255 - hh) * vh / 100))));
+         if (kh(hh)) return (0, xh.f)(hh)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L178` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L566) · [Before (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L178)

```diff
-   10733: (ZZ, fZ, QZ) => {
+   10701: (hh, bh, Bh) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L180-L181` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L568-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L568-L569) · [Before (L180-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L180-L181)

```diff
-       f: () => IZ,
-       e: () => CZ
+       d: () => Oh,
+       h: () => kh
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L183-L238` → after: `L571-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L571-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L571-L587) · [Before (L183-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L183-L238)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(7695),
-       pZ = QZ(7703),
-       yZ = QZ(1509),
-       rZ = QZ(1909),
-       NZ = QZ(7483),
-       gZ = QZ(1395);
- 
-     function IZ(ZZ) {
-       let {
-         title: fZ,
-         owner: QZ,
-         goBack: aZ,
-         children: IZ
-       } = ZZ;
- ... (40 more removed lines; see GitHub link above)
+     var xh = Bh(10688);
+     let Vh = {
+       open: async () => {
+         throw new Error(xh.d.viewerLoadFailed.text)
+       },
+       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
+       encode: async () => null,
+       fileHandle: () => null,
+       markSaved: () => {}
+     };
+ 
+     function kh(hh) {
+       Vh = hh
+     }
+ 
+     function Oh() {
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L241` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L590) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L241)

```diff
-   10747: (ZZ, fZ, QZ) => {
+   10688: (hh, bh, Bh) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L243` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L592) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L243)

```diff
-       e: () => KZ,
+       d: () => Oh,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L245-L587` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L594-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L594-L595) · [Before (L245-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L245-L587)

```diff
-       i: () => vZ
-     });
-     QZ(10609);
-     var aZ = QZ(74),
-       sZ = QZ(10728),
-       GZ = QZ(1509),
-       pZ = QZ(1782),
-       yZ = QZ(1937),
-       rZ = QZ(1909),
-       NZ = QZ(1829),
-       gZ = QZ(10713),
-       IZ = QZ(10707),
-       CZ = QZ(1395);
- 
-     function KZ(ZZ) {
-       let {
- ... (327 more removed lines; see GitHub link above)
+       j: () => nh,
+       l: () => Zh
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L708` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L716) · [Before (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L708)

```diff
-       aZ.l.jI("hideBottomMessage", ZZ.text)
+       xh.i.OW("hideBottomMessage", hh.text)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L713-L714` → after: `L721-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L721-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L721-L722) · [Before (L713-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L713-L714)

```diff
-       const QZ = null !== (fZ = ZZ.timeoutMs) && void 0 !== fZ ? fZ : "Error" === ZZ.type ? sZ : GZ;
-       aZ.l.jI("showBottomMessage", {
+       const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
+       xh.i.OW("showBottomMessage", {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L721-L723` → after: `L729-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L729-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L729-L731) · [Before (L721-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L721-L723)

```diff
-   8405: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return `#${[0,1,2].map((fZ=>Math.round(Math.min(255,Math.max(0,ZZ[fZ]))).toString(16).padStart(2,"0"))).join("")}`
+   8428: (hh, bh, Bh) => {
+     function xh(hh) {
+       return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L730-L731` → after: `L738-L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L738-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/131.js#L738-L739) · [Before (L730-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/131.js#L730-L731)

```diff
-       b: () => sZ,
-       d: () => aZ
+       e: () => Vh,
+       f: () => xh
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/132.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/132.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L4)

```diff
-   8425: (ZZ, fZ, QZ) => {
+   10657: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L7` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L8-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L8-L15) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L7)

```diff
-       h: () => EZ
+       e: () => fh,
+       f: () => Wh,
+       i: () => vh,
+       l: () => Rh,
+       n: () => nh,
+       q: () => Th,
+       u: () => Xh,
+       y: () => th
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L9-L28` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L17-L19) · [Before (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L9-L28)

```diff
-     var aZ = QZ(8434),
-       sZ = QZ(481);
-     const GZ = 120,
-       pZ = 260,
-       yZ = 1.15,
-       rZ = 1.2,
-       NZ = 2,
-       gZ = 1.08,
-       IZ = .8,
-       CZ = .95,
-       KZ = 8,
-       vZ = "[\"')\\]\u300d\u300f\uff09]*",
-       uZ = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${vZ}$`),
-       qZ = new RegExp(`[?\uff1f]${vZ}$`),
-       zZ = new RegExp(`[!\uff01]${vZ}$`),
-       hZ = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (4 more removed lines; see GitHub link above)
+     var xh = Bh(133),
+       Vh = Bh(7659);
+     const kh = 4;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L31-L33` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L22) · [Before (L31-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L31-L33)

```diff
-       let fZ = 2166136261;
-       for (let QZ = 0; QZ < ZZ.length; QZ++) fZ ^= ZZ.charCodeAt(QZ), fZ = Math.imul(fZ, 16777619);
-       return (fZ >>> 0) / 4294967295 * 2 - 1
+       return Math.min(hh.winners.length, kh)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L36` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L25) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L36)

```diff
-     function AZ(ZZ) {
+     function vh(hh, bh) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L38-L46` → after: `L27-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L27-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L27-L85) · [Before (L38-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L38-L46)

```diff
-       if (nZ.test(ZZ)) return 1;
-       const QZ = ZZ.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         aZ = QZ.replace(/[^0-9]/g, "");
-       if (aZ.length > 0 && !/\p{L}/u.test(QZ)) return Math.min(aZ.length, 4);
-       const sZ = null !== (fZ = QZ.match(cZ)) && void 0 !== fZ ? fZ : [];
-       if (0 === sZ.length) {
-         var GZ, pZ;
-         const ZZ = null !== (GZ = null === (pZ = QZ.match(/\p{L}/gu)) || void 0 === pZ ? void 0 : pZ.length) && void 0 !== GZ ? GZ : 0;
-         return 0 === ZZ ? 0 : Math.min(Math.max(1, Math.round(ZZ / 2.5)), KZ)
+       let Vh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const kh = new Set(hh.winnerIndices),
+         Oh = new Set(hh.svpIndices),
+         vh = hh.players.map(((Bh, vh) => {
+           var Zh;
+           return {
+             ...Bh,
+             index: vh,
+             isLocal: null !== bh && Bh.id === bh,
+             isViewer: null !== Vh && Vh !== bh && Bh.id === Vh,
+             won: kh.has(vh),
+             isMvp: hh.mvpIndex === vh,
+             isSvp: Oh.has(vh),
+             colour: hh.teams && null !== Bh.team && null !== (Zh = (0, xh.db)(Bh.team)) && void 0 !== Zh ? Zh : null
+           }
+         })),
+ ... (43 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L54` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L90) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L54)

```diff
-       return ZZ.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+       return hh.players.some((hh => null !== hh.place))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L58-L59` → after: `L94-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L94-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L94-L106) · [Before (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L58-L59)

```diff
-       const fZ = ZZ.replace(/[^\p{L}]/gu, "");
-       return fZ.length >= 2 && fZ === fZ.toUpperCase() && fZ !== fZ.toLowerCase()
+       var bh;
+       return !0 === hh.left ? hh.index + 1 : null !== (bh = hh.place) && void 0 !== bh ? bh : hh.index + 1
+     }
+     const oh = {
+       ids: [],
+       byId: {},
+       localId: null
+     };
+ 
+     function Wh(hh, bh) {
+       var Bh, xh;
+       const kh = null === (Bh = bh[hh.id]) || void 0 === Bh ? void 0 : Bh.cosmetics;
+       return kh ? Object.entries((0, Vh.m)(kh)) : null !== (xh = hh.cosmetics) && void 0 !== xh ? xh : []
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L64-L155` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L111-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L111-L112) · [Before (L64-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L64-L155)

```diff
-       const KZ = fZ && (0, aZ.k)(fZ),
-         vZ = null !== (QZ = null === KZ || void 0 === KZ ? void 0 : KZ.syllableMs) && void 0 !== QZ ? QZ : aZ.c,
-         oZ = function(ZZ) {
-           const fZ = [];
-           for (const aZ of (0, sZ.Bc)(ZZ))
-             if ("string" === typeof aZ)
-               for (const ZZ of aZ.split(/(\s+)/)) {
-                 if ("" === ZZ) continue;
-                 if (/^\s+$/.test(ZZ)) {
-                   fZ.push({
-                     kind: "space",
-                     text: ZZ
-                   });
-                   continue
-                 }
-                 if (!nZ.test(ZZ)) {
- ... (76 more removed lines; see GitHub link above)
+       const xh = null === (Bh = bh[hh.id]) || void 0 === Bh ? void 0 : Bh.cosmetics;
+       return xh || (void 0 !== hh.cosmetics ? Object.fromEntries(hh.cosmetics) : void 0)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L161-L164` → after: `L115-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L115-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L115-L122) · [Before (L161-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L161-L164)

```diff
-     function dZ(ZZ) {
-       if ("string" === typeof ZZ) return ZZ;
-       const fZ = MZ.f.get().getCurrentLanguageCode();
-       return (0, eZ.z)(fZ, ZZ.translationKey, (0, eZ.v)(ZZ.params, XZ.b.shown))
+     function Hh(hh, bh) {
+       return hh.advanced.map((hh => ({
+         ...hh,
+         columns: hh.columns.filter((hh => bh.some((bh => {
+           var Bh;
+           return 0 !== (null !== (Bh = bh.stats[hh.key]) && void 0 !== Bh ? Bh : 0)
+         }))))
+       }))).filter((hh => hh.columns.length > 0))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L168-L173` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L126-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L126-L128) · [Before (L168-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L168-L173)

```diff
-       const fZ = void 0 === ZZ.voice ? null : (0, aZ.n)(ZZ.voice),
-         QZ = fZ && (0, aZ.k)(fZ);
-       return {
-         plan: LZ(dZ(ZZ.line), QZ),
-         synth: QZ
-       }
+       var bh;
+       const Bh = null === (bh = hh.winningGroup) || void 0 === bh ? void 0 : bh.rows;
+       return hh.groups.every((hh => 1 === hh.rows.length)) && 1 === (null === Bh || void 0 === Bh ? void 0 : Bh.length) && !0 !== Bh[0].left ? Bh[0] : void 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L177-L183` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L133) · [Before (L177-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L177-L183)

```diff
-       const fZ = [];
-       let QZ = [];
-       for (const [sZ, GZ] of ZZ.entries()) {
-         var aZ;
-         "space" === GZ.kind && (" " !== GZ.text || "icon" !== (null === (aZ = ZZ[sZ + 1]) || void 0 === aZ ? void 0 : aZ.kind)) ? (QZ.length > 0 && fZ.push(QZ), fZ.push([GZ]), QZ = []) : QZ.push(GZ)
-       }
-       return QZ.length > 0 && fZ.push(QZ), fZ
+       return "coop" !== hh.outcome
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L186` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L136) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L186)

```diff
-   65982: (ZZ, fZ, QZ) => {
+   10673: (hh, bh, Bh) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L188` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L138-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L138-L139) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L188)

```diff
-       d: () => hf
+       e: () => Zh,
+       f: () => Rh
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L190-L230` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L141-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L141-L145) · [Before (L190-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L190-L230)

```diff
-     var aZ = QZ(44712),
-       sZ = QZ(3988),
-       GZ = QZ(10348),
-       pZ = QZ(10264);
-     const yZ = GZ.p.map((ZZ => {
-         const fZ = (0, GZ.m)(ZZ.source, ZZ.reach).map((ZZ => pZ.j[ZZ].id)),
-           QZ = "water" === ZZ.family;
-         return Object.freeze({
-           name: ZZ.kind,
-           family: ZZ.family,
-           reach: ZZ.reach,
-           stepTicks: QZ ? 5 : 10,
-           slopeDistance: QZ ? 4 : 2,
-           sourceId: pZ.j[ZZ.source].id,
-           fallingId: pZ.j[(0, GZ.j)(ZZ.source)].id,
-           flowingIds: Object.freeze(fZ),
- ... (25 more removed lines; see GitHub link above)
+     var xh = Bh(8428);
+     const Vh = "#35436e",
+       kh = 3,
+       Oh = "#35436e",
+       vh = 4.5;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L232-L233` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L147-L148) · [Before (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L232-L233)

```diff
-     function IZ(ZZ, fZ) {
-       return fZ && "water" === ZZ ? 2 : 0
+     function Zh(hh) {
+       return nh(hh, Vh, kh)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L236-L249` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L151-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L151-L152) · [Before (L236-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L236-L249)

```diff
-     function CZ() {
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KZ() + 1,
-         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GZ.g,
-         QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GZ.c;
-       const aZ = new Uint8Array(ZZ);
-       for (const GZ of yZ) {
-         const pZ = ("water" === GZ.family ? 1 : 2) << 4,
-           yZ = fZ && "water" === GZ.family ? 128 : 0,
-           NZ = pZ | yZ | IZ(GZ.family, fZ);
-         for (const fZ of [GZ.stillId, GZ.sourceId]) fZ < ZZ && (aZ[fZ] = NZ);
-         for (const fZ of [GZ.fallingId, ...GZ.flowingIds]) fZ < ZZ && (aZ[fZ] = QZ ? pZ | yZ | 64 | ("flowing" !== (sZ = rZ.get(fZ)).state ? 0 : 2 + Math.round(12 * sZ.distance / sZ.kind.reach)) : NZ)
-       }
-       var sZ;
-       return aZ
+     function Rh(hh) {
+       return nh(hh, Oh, vh)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L252-L299` → after: `L155-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L155-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L155-L165) · [Before (L252-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L252-L299)

```diff
-     function KZ() {
-       let ZZ = 0;
-       for (const fZ of yZ) ZZ = Math.max(ZZ, fZ.stillId, fZ.sourceId, fZ.fallingId, ...fZ.flowingIds);
-       return ZZ
-     }
-     var vZ = QZ(65973),
-       uZ = QZ(45861);
-     class qZ {
-       constructor() {
-         this.bounds = new Int32Array(6 * uZ.f), this.next = new Float64Array(4 * uZ.f), this.sent = new Float64Array(4 * uZ.f), this.yV = 0, this.midX = 0, this.midY = 0, this.midZ = 0
-       }
-       KC(ZZ, fZ, QZ, aZ, sZ) {
-         this.midX = ZZ + aZ / 2, this.midY = fZ + sZ / 2, this.midZ = QZ + aZ / 2;
-         const GZ = this.bounds;
-         for (let pZ = 0; pZ < GZ.length; pZ += 6) GZ[pZ] = GZ[pZ + 1] = GZ[pZ + 2] = 2147483647, GZ[pZ + 3] = GZ[pZ + 4] = GZ[pZ + 5] = -2147483648
-       }
- ... (32 more removed lines; see GitHub link above)
+     function nh(hh, bh, Bh) {
+       const Vh = oh((0, xh.e)(bh)),
+         kh = hh => {
+           return bh = oh(hh), xh = Vh, (Math.max(bh, xh) + .05) / (Math.min(bh, xh) + .05) >= Bh;
+           var bh, xh
+         },
+         Oh = (0, xh.e)(hh);
+       if (kh(Oh)) return hh;
+       for (let vh = 5; vh < 100; vh += 5) {
+         const hh = (0, xh.e)((0, xh.f)(Oh.map((hh => hh + (255 - hh) * vh / 100))));
+         if (kh(hh)) return (0, xh.f)(hh)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L334` → after: `L171-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L171-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L171-L175) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L334)

```diff
-       return Math.sqrt(2 * (ZZ / 4 - nZ) / 24)
+       const [bh, Bh, xh] = hh.map((hh => {
+         const bh = hh / 255;
+         return bh <= .03928 ? bh / 12.92 : ((bh + .055) / 1.055) ** 2.4
+       }));
+       return .2126 * bh + .7152 * Bh + .0722 * xh
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L338-L442` → after: `L193-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L193-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L193-L209) · [Before (L338-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L338-L442)

```diff
-       const fZ = pZ.j[ZZ];
-       return 0 !== ZZ && !fZ.model && !fZ.iC && !fZ.transTex
-     }
-     const LZ = [(0, vZ.k)(0, ...JZ), (0, vZ.k)(.35, [228, 92, 24], [220, 84, 22]), (0, vZ.k)(.85, [206, 70, 18], [198, 64, 16]), (0, vZ.k)(1, [196, 62, 16], [188, 56, 14])],
-       eZ = {
-         ...cZ,
-         ramp: LZ,
-         size: [.09, .12],
-         life: [.8, 1.4],
-         shrinkFrom: .82
-       },
-       MZ = [0, 0, 0];
-     var XZ = function(ZZ) {
-       return ZZ[ZZ.Free = 0] = "Free", ZZ[ZZ.Hanging = 1] = "Hanging", ZZ[ZZ.Falling = 2] = "Falling", ZZ
-     }(XZ || {});
- 
- ... (89 more removed lines; see GitHub link above)
+       let {
+         title: bh,
+         owner: Bh,
+         goBack: xh,
+         children: oh
+       } = hh;
+       const {
+         t: Wh
+       } = (0, vh.D)();
+       return (0, Rh.c)(xh), (0, nh.jsxs)("div", {
+         className: Vh()("MatchListPage", (0, kh.o)()),
+         children: [(0, nh.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, nh.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+             style: {
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L444-L628` → after: `L211-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L211-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L211-L228) · [Before (L444-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L444-L628)

```diff
-             gZ = fZ
-           } else gZ = fZ
-         }
-         return this.active++, !0
-       }
-       step(ZZ, fZ, QZ) {
-         for (const aZ of this.drips) {
-           if (aZ.phase === XZ.Free) continue;
-           if (aZ.timer -= fZ, aZ.timer > 0) continue;
-           if (aZ.phase === XZ.Hanging) {
-             this.falls[aZ.drop].emit(ZZ, aZ.at, QZ) && (aZ.phase = XZ.Falling, aZ.timer = aZ.drop ? WZ(aZ.drop) + .05 : oZ);
-             continue
-           }
-           const sZ = this.at;
-           sZ[0] = aZ.at[0], sZ[1] = aZ.at[1] + nZ - aZ.drop / 4 + .03, sZ[2] = aZ.at[2], aZ.speck && !this.land.emit(ZZ, sZ, QZ) || (aZ.phase = XZ.Free, this.active--)
-         }
- ... (169 more removed lines; see GitHub link above)
+           })
+         }), (0, nh.jsx)("div", {
+           className: "MatchListPageHeader",
+           children: (0, nh.jsx)(Zh.b, {
+             onClick: xh,
+             children: Wh("general:back")
+           })
+         }), (0, nh.jsxs)("div", {
+           className: "MatchListPageBody",
+           children: [(0, nh.jsxs)("h1", {
+             className: "MatchListPageTitle FullyFancyText",
+             children: [bh, null !== Bh && (0, nh.jsx)("span", {
+               className: "MatchListPageOwner SmallTextLight",
+               children: Bh
+             })]
+           }), oh]
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L631-L632` → after: `L231-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L231-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L231-L238) · [Before (L631-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L631-L632)

```diff
-     function RZ(ZZ, fZ, QZ, aZ) {
-       return (ZZ - aZ[0]) ** 2 + (fZ - aZ[1]) ** 2 + (QZ - aZ[2]) ** 2
+     function Wh(hh) {
+       let {
+         children: bh
+       } = hh;
+       return (0, nh.jsx)("div", {
+         className: "MatchListPageMessage",
+         children: bh
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L635-L636` → after: `L259-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L259-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L259-L291) · [Before (L635-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L635-L636)

```diff
-     function mZ(ZZ, fZ) {
-       ZZ[0] = fZ[0], ZZ[1] = fZ[1], ZZ[2] = fZ[2]
+     function Th(hh) {
+       let {
+         clips: bh,
+         saver: Bh,
+         goTo: Oh,
+         openFullList: Zh
+       } = hh;
+       const {
+         t: Rh
+       } = (0, kh.D)(), [nh, oh] = (0, xh.useState)(!1), Th = Hh(bh);
+       if (0 === Th.length) return null;
+       const fh = Th.length > Vh.e && !nh;
+       return (0, Wh.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, Wh.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+ ... (17 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L639-L640` → after: `L294-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L294-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L294-L298) · [Before (L639-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L639-L640)

```diff
-     function lZ(ZZ, fZ, QZ, aZ) {
-       ZZ[0] = fZ, ZZ[1] = QZ, ZZ[2] = aZ
+     function Hh(hh) {
+       const {
+         removed: bh
+       } = (0, nh.n)();
+       return hh.filter((hh => !bh.has(hh.key)))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L644-L645` → after: `L302-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L302-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L302-L383) · [Before (L644-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L644-L645)

```diff
-       let [fZ, QZ] = ZZ;
-       return fZ + Math.random() * (QZ - fZ)
+       let {
+         clips: bh,
+         saver: Bh,
+         goTo: Vh
+       } = hh;
+       const {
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
+ ... (66 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L647-L708` → after: `L385-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L385-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L385-L409) · [Before (L647-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L647-L708)

```diff
-     const wZ = 17,
-       jZ = Math.ceil(4.25),
-       BZ = 64,
-       Zf = 6 - .3 * Math.SQRT2,
-       ff = {
-         colours: [
-           [255, 205, 95],
-           [255, 120, 35]
-         ],
-         alpha: 1,
-         size: [.05, .09],
-         life: [1.2, 2.2],
-         power: [.5, 1],
-         lift: -.1,
-         spread: .3,
-         count: 1,
- ... (46 more removed lines; see GitHub link above)
+   },
+   10780: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => Ch
+     });
+     Bh(10645);
+     var xh = Bh(52),
+       Vh = Bh(1986),
+       kh = Bh(10744),
+       Oh = Bh(2639),
+       vh = Bh(1334),
+       Zh = Bh(1467),
+       Rh = Bh(1835),
+       nh = Bh(1937),
+       oh = Bh(1974),
+       Wh = Bh(1924),
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L710-L711` → after: `L411-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L411-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L411-L498) · [Before (L710-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L710-L711)

```diff
-     function Nf(ZZ, fZ) {
-       return Math.ceil((fZ * ZZ.life[1] + 1) * ZZ.count)
+     function Ch() {
+       var hh;
+       const {
+         t: bh
+       } = (0, Zh.D)(), Bh = (0, oh.useNavigatePreserveSearch)(), Ch = (0, Vh.q)(), {
+         urlId: ih = ""
+       } = (0, Vh.t)(), {
+         userContext: Yh,
+         isUserContextUpdating: Qh
+       } = (0, Hh.e)(), [Lh, ph] = (0, xh.useState)({
+         status: "loading"
+       }), [dh, Ih] = (0, xh.useState)(0), Jh = (0, kh.n)().version, Sh = (0, xh.useRef)(null);
+       (0, xh.useEffect)((() => {
+         Oh.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), vh.f.close({
+ ... (72 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L713-L716` → after: `L500-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L500-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L500-L516) · [Before (L713-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L713-L716)

```diff
-     const gf = Nf(ff, 4),
-       If = Nf(Qf, .5),
-       Cf = Nf(af, .5),
-       Kf = Nf(sf, .6);
+   },
+   10686: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => th,
+       e: () => Hh,
+       h: () => Th,
+       l: () => oh,
+       o: () => Wh
+     });
+     var xh = Bh(10690),
+       Vh = Bh(395),
+       kh = Bh(1965),
+       Oh = Bh(93),
+       vh = Bh(1391),
+       Zh = Bh(10688);
+     const Rh = "~potg",
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L718-L719` → after: `L518-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L518-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L518-L523) · [Before (L718-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L718-L719)

```diff
-     function vf(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       ZZ.xs[fZ] = QZ, ZZ.ys[fZ] = aZ, ZZ.zs[fZ] = sZ, ZZ.blockIds[fZ] = GZ, ZZ.surfaceYs[fZ] = pZ
+     function oh(hh, bh) {
+       const {
+         from: Bh,
+         followEntityId: Vh
+       } = bh, kh = null !== Vh && xh.e.test(Vh) ? `~${Vh}` : "";
+       return "start" === Bh ? "" === kh ? hh : `${hh}${nh}${kh}` : `${hh}${Rh}${kh}`
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L723-L759` → after: `L527-L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L527-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L527-L538) · [Before (L723-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L723-L759)

```diff
-       return {
-         xs: new Int32Array(BZ),
-         ys: new Int32Array(BZ),
-         zs: new Int32Array(BZ),
-         blockIds: new Uint16Array(BZ),
-         surfaceYs: new Float32Array(BZ)
-       }
-     }
-     class qf {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = ZZ, this.sounds = fZ, this.lava = new Uint8Array(65536), this.fluidColumn = CZ(), this.embers = new vZ.i(ff, gf, Gf), this.pops = new vZ.i(Qf, If, pf), this.popSmoke = new vZ.i(af, Cf, yf), this.smoke = new vZ.i(sf, Kf, rf), this.drips = new EZ(this.l … [truncated]
-         for (const QZ of function(ZZ) {
-             return yZ.filter((fZ => fZ.family === ZZ)).flatMap((ZZ => [ZZ.stillId, ZZ.sourceId, ZZ.fallingId, ...ZZ.flowingIds]))
-           }("lava")) this.lava[QZ] = 1;
-         this.eye = fZ ? new HZ(ZZ, this.lava) : null
- ... (21 more removed lines; see GitHub link above)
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
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L761-L807` → after: `L540-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L540-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L540-L546) · [Before (L761-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L761-L807)

```diff
-         }
-         const GZ = Math.min(fZ, 250) / 1e3;
-         this.emit(ZZ, GZ, QZ), sZ && this.drips.update(ZZ, GZ, this.frame)
-       }
-       dispose(ZZ) {
-         this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(ZZ)
-       }
-       reset(ZZ) {
-         var fZ, QZ;
-         this.lights.clear(ZZ), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (fZ = this.eye) || void 0 === fZ || fZ … [truncated]
-       }
-       startSweep(ZZ) {
-         var fZ;
-         this.x0 = Math.floor(ZZ[0]) - 8, this.y0 = Math.floor(ZZ[1]) - 5, this.z0 = Math.floor(ZZ[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = ZZ[0], this.ear[1] = ZZ[1] + YZ, this.ear[2] = ZZ[2], this.feetY = ZZ[1], this.band = 0, this.lights.KC(t … [truncated]
-       }
-       sweepBand(ZZ) {
- ... (31 more removed lines; see GitHub link above)
+         };
+         const Oh = hh.slice(Vh + Bh.length);
+         return "" === Oh || Oh.startsWith("~") ? {
+           key: kh,
+           start: {
+             from: bh ? "start" : "playOfTheGame",
+             followEntityId: xh.e.test(Oh.slice(1)) ? Oh.slice(1) : null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L809-L827` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L548-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L548-L549) · [Before (L809-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L809-L827)

```diff
-         }
-         var KZ, vZ, uZ;
-         (this.band++, 4 === this.band) && (this.lights.finish(ZZ), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, BZ), this.next = this.live, this.live = aZ, this.nearCount = Math.min(this.nearSeen, BZ), this.nearNext = this.nearLive, this.nearLive = sZ, this.dri … [truncated]
-       }
-       emit(ZZ, fZ, QZ) {
-         const aZ = this.count;
-         if (0 === aZ) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
-         var sZ;
-         (this.emberBudget = zf(this.emberBudget, aZ, 3, 4, fZ), this.popBudget = zf(this.popBudget, this.nearCount, 14, .5, fZ), this.smokeBudget = zf(this.smokeBudget, aZ, 6, .6, fZ), QZ && this.emberBudget >= 1 && this.pickCell(ZZ, this.live, aZ, 0) && this.embers.emit(ZZ, this … [truncated]
-       }
-       pickCell(ZZ, fZ, QZ, aZ) {
-         const sZ = Math.floor(Math.random() * QZ),
-           GZ = fZ.xs[sZ],
-           pZ = fZ.ys[sZ],
-           yZ = fZ.zs[sZ];
-         if (ZZ.getBlockId(GZ, pZ, yZ) !== fZ.blockIds[sZ] || 0 !== ZZ.getBlockId(GZ, pZ + 1, yZ)) return !1;
- ... (3 more removed lines; see GitHub link above)
+         } : null
+       }(hh))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L830-L831` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L552-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L552-L553) · [Before (L830-L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L830-L831)

```diff
-     function zf(ZZ, fZ, QZ, aZ, sZ) {
-       return Math.min(ZZ + Math.min(fZ / QZ, aZ) * sZ, 2)
+     function Th() {
+       return Oh.currentUrl.getSearchParam(Oh.MATCH_REPLAY_PARAM)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L834-L845` → after: `L556-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L556-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L556-L570) · [Before (L834-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L834-L845)

```diff
-     function hf(ZZ, fZ) {
-       let QZ;
-       const sZ = new qf(ZZ, new OZ(ZZ, fZ));
-       return {
-         onCreate(ZZ) {
-           QZ = ZZ, (0, aZ.e)() && sZ.drawNoParticles()
-         },
-         onAfterRender(ZZ) {
-           sZ.onAfterRender(QZ, ZZ)
-         },
-         onClose() {
-           sZ.dispose(QZ)
+     function Hh(hh) {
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
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L850` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L582) · [Before (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L850)

```diff
-   65973: (ZZ, fZ, QZ) => {
+   10688: (hh, bh, Bh) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L852-L854` → after: `L584-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L584-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L584-L587) · [Before (L852-L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L852-L854)

```diff
-       e: () => aZ,
-       i: () => yZ,
-       k: () => sZ
+       d: () => Oh,
+       h: () => Rh,
+       j: () => nh,
+       l: () => Zh
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L856` → after: `L589-L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L589-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L589-L701) · [Before (L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L856)

```diff
-     const aZ = 1 / .6;
+     var xh = Bh(23);
+     const Vh = 1500,
+       kh = 1e3,
+       Oh = {
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
+         },
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
+         },
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
+         },
+ ... (97 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L858-L863` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L703-L704) · [Before (L858-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L858-L863)

```diff
-     function sZ(ZZ, fZ, QZ) {
-       return {
-         at: ZZ,
-         colours: [fZ, QZ],
-         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
-       }
+     function Zh(hh) {
+       return hh instanceof Error && vh.has(hh.message) ? hh.message : void 0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L870-L949` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L708) · [Before (L870-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L870-L949)

```diff
-       const [
-         [fZ, QZ, aZ],
-         [sZ, GZ, pZ]
-       ] = ZZ.colours, [yZ, rZ] = "number" === typeof ZZ.alpha ? [ZZ.alpha, ZZ.alpha] : ZZ.alpha, NZ = {
-         minColor: [fZ, QZ, aZ, yZ],
-         maxColor: [sZ, GZ, pZ, rZ]
-       }, gZ = [{
-         timeFraction: 0,
-         ...NZ
-       }];
-       return ZZ.hold && gZ.push({
-         timeFraction: ZZ.hold,
-         ...NZ
-       }), gZ.push({
-         timeFraction: 1,
-         minColor: [fZ, QZ, aZ, 0],
- ... (64 more removed lines; see GitHub link above)
+       xh.i.OW("hideBottomMessage", hh.text)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L960-L962` → after: `L711-L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L711-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L711-L718) · [Before (L960-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L960-L962)

```diff
-     function pZ() {
-       return "undefined" !== typeof window && (ZZ = (0, sZ.isMobile)(), fZ = (0, aZ.d)(), ZZ && null !== fZ && GZ.has(fZ));
-       var ZZ, fZ
+     function nh(hh) {
+       var bh;
+       const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
+       xh.i.OW("showBottomMessage", {
+         message: hh.text,
+         timeoutLength: Bh,
+         type: hh.type
+       })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L965-L980` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L721) · [Before (L965-L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L965-L980)

```diff
-   65990: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => rZ,
-       h: () => yZ
-     });
-     var aZ = QZ(10264),
-       sZ = QZ(10316),
-       GZ = QZ(10320);
-     const pZ = sZ.i.map((ZZ => {
-       let {
-         dx: fZ,
-         dz: QZ
-       } = ZZ;
-       return [fZ, 0, QZ]
-     }));
- 
+   8428: (hh, bh, Bh) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L982-L983` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L723) · [Before (L982-L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L982-L983)

```diff
-       const fZ = aZ.j[ZZ];
-       return !!fZ && ZZ !== aZ.b && !fZ.model && !fZ.iC && !1 !== fZ.solid && !fZ.pY
+       return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L985-L1009` → after: `L725-L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L725-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L725-L727) · [Before (L985-L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L985-L1009)

```diff
-     class rZ {
-       constructor(ZZ) {
-         this.model = ZZ, this.reshapeOffsets = [...pZ, [0, -1, 0]]
-       }
-       handles(ZZ) {
-         const fZ = aZ.j[ZZ];
-         return (null === fZ || void 0 === fZ ? void 0 : fZ.model) === this.model && void 0 !== fZ.attachedTop
-       }
-       affects(ZZ) {
-         return this.handles(ZZ) || yZ(ZZ) || (0, GZ.p)(aZ.j[ZZ])
-       }
-       shape(ZZ, fZ, QZ, pZ, rZ) {
-         let NZ = this.handles(ZZ(fZ, QZ + 1, pZ)) ? sZ.f : 0;
-         return sZ.i.forEach(((rZ, gZ) => {
-           let {
-             dx: IZ,
- ... (9 more removed lines; see GitHub link above)
+ 
+     function Vh(hh) {
+       return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1012` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L734) · [Before (L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L1012)

```diff
-   8434: (ZZ, fZ, QZ) => {
+   10690: (hh, bh, Bh) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1014` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L736) · [Before (L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L1014)

```diff
-       c: () => sZ,
+       e: () => nh,
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1017-L1018` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L739) · [Before (L1017-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L1017-L1018)

```diff
-       k: () => rZ,
-       n: () => pZ
+       k: () => Wh
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1020-L1159` → after: `L741-L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L741-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L741-L743) · [Before (L1020-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L1020-L1159)

```diff
-     const aZ = ["sine", "triangle", "square", "sawtooth"],
-       sZ = 55,
-       GZ = {
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
- ... (124 more removed lines; see GitHub link above)
+     const xh = {
+       reason: "matchNotKept"
+     };
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1162` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L746) · [Before (L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L1162)

```diff
-       return "string" !== typeof ZZ ? ZZ : Object.hasOwn(GZ, ZZ) ? GZ[ZZ] : null
+       return "object" === typeof hh && null !== hh && hh.reason === xh.reason
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1165-L1166` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L753-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L753-L754) · [Before (L1165-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L1165-L1166)

```diff
-     function yZ(ZZ, fZ, QZ) {
-       return Math.min(QZ, Math.max(fZ, ZZ))
+     function Rh(hh) {
+       return "string" === typeof hh && Zh.test(hh)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1170-L1191` → after: `L761-L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L761-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/132.js#L761-L763) · [Before (L1170-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/132.js#L1170-L1191)

```diff
-       const fZ = yZ(ZZ.durationMs, 10, 500),
-         QZ = yZ(ZZ.attackMs, 0, fZ),
-         {
-           intonation: sZ
-         } = ZZ;
-       return {
-         waveform: aZ.includes(ZZ.waveform) ? ZZ.waveform : "sine",
-         pitchHz: yZ(ZZ.pitchHz, 20, 4e3),
-         glideSemitones: yZ(ZZ.glideSemitones, -24, 24),
-         durationMs: fZ,
-         attackMs: QZ,
-         releaseMs: yZ(ZZ.releaseMs, 0, fZ - QZ),
-         lowpassHz: null === ZZ.lowpassHz ? null : yZ(ZZ.lowpassHz, 20, 2e4),
-         volume: yZ(ZZ.volume, 0, 2),
-         intonation: {
-           variationSemitones: yZ(sZ.variationSemitones, 0, 6),
- ... (6 more removed lines; see GitHub link above)
+       return Rh(hh) || function(hh) {
+         return "string" === typeof hh && oh.test(hh)
+       }(hh)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/133.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/133.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61)

#### 1. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L5-L13` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L5-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L5-L7) · [Before (L5-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L5-L13)

```diff
-     QZ.r(fZ), QZ.d(fZ, {
-       Howl: () => sZ.Howl,
-       Howler: () => sZ.Howler,
-       howlerOutput: () => rZ,
-       howlerResumed: () => bZ,
-       musicOutput: () => nZ,
-       readyAudioContext: () => WZ,
-       resumeHowler: () => cZ,
-       whenAudioOutput: () => qZ
+     Bh.d(bh, {
+       d: () => Nh,
+       e: () => ah
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L15-L19` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L9-L28) · [Before (L15-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L15-L19)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
-     const yZ = sZ.Howler,
-       rZ = yZ;
+     var xh = Bh(8454),
+       Vh = Bh(429);
+     const kh = 120,
+       Oh = 260,
+       vh = 1.15,
+       Zh = 1.2,
+       Rh = 2,
+       nh = 1.08,
+       oh = .8,
+       Wh = .95,
+       Th = 8,
+       Hh = "[\"')\\]\u300d\u300f\uff09]*",
+       th = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Hh}$`),
+       fh = new RegExp(`[?\uff1f]${Hh}$`),
+       Xh = new RegExp(`[!\uff01]${Hh}$`),
+       Kh = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L21-L29` → after: `L30-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L30-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L30-L207) · [Before (L21-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L21-L29)

```diff
-     function NZ() {
-       var ZZ, fZ;
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
-       const QZ = navigator.audioSession;
-       let aZ;
-       "auto" === (null === QZ || void 0 === QZ ? void 0 : QZ.type) && (QZ.type = "ambient");
-       try {
-         aZ = new AudioContext({
-           sampleRate: 44100
+     function ih(hh) {
+       let bh = 2166136261;
+       for (let Bh = 0; Bh < hh.length; Bh++) bh ^= hh.charCodeAt(Bh), bh = Math.imul(bh, 16777619);
+       return (bh >>> 0) / 4294967295 * 2 - 1
+     }
+ 
+     function Yh(hh) {
+       var bh;
+       if (wh.test(hh)) return 1;
+       const Bh = hh.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         xh = Bh.replace(/[^0-9]/g, "");
+       if (xh.length > 0 && !/\p{L}/u.test(Bh)) return Math.min(xh.length, 4);
+       const Vh = null !== (bh = Bh.match(Ch)) && void 0 !== bh ? bh : [];
+       if (0 === Vh.length) {
+         var kh, Oh;
+         const hh = null !== (kh = null === (Oh = Bh.match(/\p{L}/gu)) || void 0 === Oh ? void 0 : Oh.length) && void 0 !== kh ? kh : 0;
+ ... (162 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L31-L32` → after: `L209-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L209-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L209-L246) · [Before (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L31-L32)

```diff
-       } catch {
-         return
+       })),
+       Zh = new Map;
+     for (const Sb of vh) Zh.set(Sb.sourceId, Object.freeze({
+       kind: Sb,
+       state: "source",
+       distance: 0
+     })), Zh.set(Sb.fallingId, Object.freeze({
+       kind: Sb,
+       state: "falling",
+       distance: 0
+     })), Sb.flowingIds.forEach(((hh, bh) => {
+       Zh.set(hh, Object.freeze({
+         kind: Sb,
+         state: "flowing",
+         distance: bh + 1
+       }))
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L34-L35` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L248-L249) · [Before (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L34-L35)

```diff
-       const sZ = aZ.createGain();
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       var Vh;
+       return xh
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L37-L47` → after: `L251-L774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L251-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L251-L774) · [Before (L37-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L37-L47)

```diff
-     yZ._mobileUnloaded = !0;
-     const gZ = yZ.volume.bind(sZ.Howler);
-     yZ.volume = function() {
-       return NZ(), gZ(...arguments)
-     };
-     const IZ = yZ.mute.bind(sZ.Howler);
-     yZ.mute = ZZ => (NZ(), IZ(ZZ));
-     const CZ = sZ.Howl.prototype,
-       KZ = CZ.init;
-     CZ.init = function(ZZ) {
-       return NZ(), KZ.call(this, ZZ)
+ 
+     function Th() {
+       let hh = 0;
+       for (const bh of vh) hh = Math.max(hh, bh.stillId, bh.sourceId, bh.fallingId, ...bh.flowingIds);
+       return hh
+     }
+     var Hh = Bh(65985),
+       th = Bh(45776);
+     class fh {
+       constructor() {
+         this.bounds = new Int32Array(6 * th.g), this.next = new Float64Array(4 * th.g), this.sent = new Float64Array(4 * th.g), this.Iq = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+       }
+       wW(hh, bh, Bh, xh, Vh) {
+         this.midX = hh + xh / 2, this.midY = bh + Vh / 2, this.midZ = Bh + xh / 2;
+         const kh = this.bounds;
+         for (let Oh = 0; Oh < kh.length; Oh += 6) kh[Oh] = kh[Oh + 1] = kh[Oh + 2] = 2147483647, kh[Oh + 3] = kh[Oh + 4] = kh[Oh + 5] = -2147483648
+ ... (508 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L49-L50` → after: `L776-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L776-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L776-L795) · [Before (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L49-L50)

```diff
-     let vZ = [];
-     const uZ = yZ._setup;
+ 
+     function xb() {
+       return !0
+     }
+ 
+     function Vb(hh, bh, Bh, xh) {
+       return (hh - xh[0]) ** 2 + (bh - xh[1]) ** 2 + (Bh - xh[2]) ** 2
+     }
+ 
+     function kb(hh, bh) {
+       hh[0] = bh[0], hh[1] = bh[1], hh[2] = bh[2]
+     }
+ 
+     function Ob(hh, bh) {
+       vb(hh, bh[0] + .5, bh[1] + 1, bh[2] + .5)
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L53` → after: `L798-L873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L798-L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L798-L873) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L53)

```diff
-       yZ.ctx && yZ.masterGain ? ZZ() : vZ.push(ZZ)
+       let [bh, Bh] = hh;
+       return bh + Math.random() * (Bh - bh)
+     }
+     const Rb = 17,
+       nb = Math.ceil(4.25),
+       ob = 64,
+       Wb = 6 - .3 * Math.SQRT2,
+       Tb = {
+         colours: [
+           [255, 205, 95],
+           [255, 120, 35]
+         ],
+         alpha: 1,
+         size: [.05, .09],
+         life: [1.2, 2.2],
+         power: [.5, 1],
+ ... (60 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L57-L59` → after: `L877-L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L877-L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L877-L882) · [Before (L57-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L57-L59)

```diff
-       for (; yZ._html5AudioPool.length < yZ.html5PoolSize;) {
-         const ZZ = new Audio;
-         ZZ._unlocked = !0, yZ._releaseHtml5Audio(ZZ)
+       return {
+         xs: new Int32Array(ob),
+         ys: new Int32Array(ob),
+         zs: new Int32Array(ob),
+         blockIds: new Uint16Array(ob),
+         surfaceYs: new Float32Array(ob)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L61-L63` → after: `L884-L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L884-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L884-L912) · [Before (L61-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L61-L63)

```diff
-       for (const fZ of yZ._howls)
-         if (!fZ._webAudio)
-           for (const QZ of fZ._getSoundIds()) {
+     }
+     class db {
+       constructor(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.localPlayerId = hh, this.sounds = bh, this.lava = Uh, this.fluidColumn = Wh(), this.embers = new Hh.i(Tb, Cb, Xb), this.pops = new Hh.i(Hb, ib, Kb), this.popSmoke = new Hh.i(tb, Yb, mb), this.smoke = new Hh.i(fb, Qb, wb), this.drips = new ah(this.lava, this.fluidColu … [truncated]
+       }
+       get sourceCount() {
+         return this.count
+       }
+       drawNoParticles() {
+         this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
+       }
+       onAfterRender(hh, bh) {
+         this.frame++;
+         const Bh = hh.particlesEnabled();
+         if (!Bh && !this.sounds) return void this.reset(hh);
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L65-L66` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L914) · [Before (L65-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L65-L66)

```diff
-             const aZ = null === (ZZ = fZ._soundById(QZ)) || void 0 === ZZ ? void 0 : ZZ._node;
-             aZ && !aZ._unlocked && (aZ._unlocked = !0, aZ.load())
+             null === (Oh = this.sounds) || void 0 === Oh || Oh.readAhead(hh, bh)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L68-L87` → after: `L916-L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L916-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L916-L943) · [Before (L68-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L68-L87)

```diff
-     }
-     yZ._setup = function() {
-       if (null === uZ || void 0 === uZ || uZ.call(this), yZ.ctx && yZ.masterGain && vZ.length > 0) {
-         const fZ = vZ;
-         vZ = [];
-         for (const QZ of fZ) try {
-           QZ()
-         } catch (ZZ) {
-           console.error("Audio output waiter failed", ZZ)
-         }
-       }
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
-       const ZZ = yZ.ctx;
-       if (yZ._audioUnlocked || !ZZ) return;
-       yZ.autoUnlock = !1;
-       const fZ = ZZ.createBuffer(1, 1, 22050);
- ... (4 more removed lines; see GitHub link above)
+         }
+         const vh = Math.min(bh, 250) / 1e3;
+         this.emit(hh, vh, Bh), Vh && this.drips.update(hh, vh, this.frame)
+       }
+       dispose(hh) {
+         this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(hh)
+       }
+       reset(hh) {
+         var bh, Bh;
+         this.lights.clear(hh), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (bh = this.eye) || void 0 === bh || bh … [truncated]
+       }
+       startSweep(hh) {
+         var bh;
+         this.x0 = Math.floor(hh[0]) - 8, this.y0 = Math.floor(hh[1]) - 5, this.z0 = Math.floor(hh[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = hh[0], this.ear[1] = hh[1] + hb, this.ear[2] = hh[2], this.feetY = hh[1], this.band = 0, this.lights.wW(t … [truncated]
+       }
+       sweepBand(hh) {
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L89-L94` → after: `L945-L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L945-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L945-L962) · [Before (L89-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L89-L94)

```diff
-           if (yZ._audioUnlocked) return;
-           null === (aZ = yZ._autoResume) || void 0 === aZ || aZ.call(yZ);
-           const sZ = ZZ.createBufferSource();
-           sZ.buffer = fZ, sZ.connect(ZZ.destination), sZ.start(0), ZZ.resume().catch((() => {})), sZ.onended = () => {
-             sZ.disconnect(0), yZ._audioUnlocked = !0, QZ.abort();
-             for (const ZZ of yZ._howls) ZZ._emit("unlock")
+           const Rh = bh[fh];
+           if (0 === Rh) continue;
+           this.lavaSeen = !0;
+           const nh = Oh + fh % Rb,
+             Th = Bh[fh],
+             Hh = Zh + Math.floor(fh / Rb);
+           if (this.lights.add(nh, vh, Th, Hh), this.dripping && this.drips.consider(hh, nh, Th, Hh), !hh.isBlockInLoadedChunk(nh, Th + 1, Hh) || 0 !== hh.getBlockId(nh, Th + 1, Hh)) continue;
+           null === (Wh = this.sounds) || void 0 === Wh || Wh.offer(nh, Th, Hh, Rh), this.seen++;
+           const th = this.seen <= ob ? this.seen - 1 : Math.floor(Math.random() * this.seen),
+             Xh = Th + 1 - (oh ? (15 & this.fluidColumn[Rh]) / 16 : 0);
+           th < ob && Lb(xh, th, nh, Th, Hh, Rh, Xh);
+           const Kh = nh + .5 - kh[0],
+             mh = Hh + .5 - kh[2],
+             wh = Math.max(Math.abs(Xh - kh[1]), Math.abs(Xh - this.feetY));
+           if (Kh * Kh + wh * wh + mh * mh <= Wb * Wb) {
+             this.nearSeen++;
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L97-L98` → after: `L996-L997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L996-L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L996-L997) · [Before (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L97-L98)

```diff
-         rZ = () => {
-           zZ(), sZ()
+         onAfterRender(hh) {
+           Vh.onAfterRender(Bh, hh)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L100-L115` → after: `L999-L1009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L999-L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L999-L1009) · [Before (L100-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L100-L115)

```diff
-         NZ = fZ => {
-           if (zZ(), "inTap" === aZ) {
-             if ("running" === ZZ.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sZ()
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
-             aZ = "inTap", sZ()
-           })))
-         };
-       for (const GZ of ["touchstart", "touchend"]) document.addEventListener(GZ, rZ, {
-         capture: !0,
-         signal: QZ.signal
-       });
-       for (const GZ of pZ.b) document.addEventListener(GZ, NZ, {
-         capture: !0,
-         signal: QZ.signal
-       })
+         onClose() {
+           Vh.dispose(Bh)
+         }
+       }
+     }
+   },
+   65985: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => xh,
+       i: () => vh,
+       k: () => Vh
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L117-L118` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R1011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L1011) · [Before (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L117-L118)

```diff
-     let hZ = 0;
-     const oZ = null === (aZ = yZ._autoSuspend) || void 0 === aZ ? void 0 : aZ.bind(sZ.Howler);
+     const xh = 1 / .6;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L120-L129` → after: `L1013-L1059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L1013-L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L1013-L1059) · [Before (L120-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L120-L129)

```diff
-     function nZ() {
-       WZ();
-       const {
-         ctx: ZZ,
-         masterGain: fZ
-       } = yZ;
-       return ZZ && fZ ? {
-         ctx: ZZ,
-         destination: fZ,
-         holdAwake: ZZ => {
+     function Vh(hh, bh, Bh) {
+       return {
+         at: hh,
+         colours: [bh, Bh],
+         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
+       }
+     }
+     const kh = {
+       kind: "smokePuff"
+     };
+ 
+     function Oh(hh) {
+       const [
+         [bh, Bh, xh],
+         [Vh, kh, Oh]
+       ] = hh.colours, [vh, Zh] = "number" === typeof hh.alpha ? [hh.alpha, hh.alpha] : hh.alpha, Rh = {
+ ... (31 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L131-L147` → after: `L1061-L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R1061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L1061-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L1061-L1104) · [Before (L131-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L131-L147)

```diff
-           (hZ += ZZ ? 1 : -1, ZZ) ? null === (fZ = yZ._autoResume) || void 0 === fZ || fZ.call(yZ): null === (QZ = yZ._autoSuspend) || void 0 === QZ || QZ.call(yZ)
-         },
-         sleep: () => {
-           var fZ;
-           if (hZ > 0 || "suspending" === yZ.state || "running" !== ZZ.state) return;
-           JZ(), null === (fZ = yZ._autoSuspend) || void 0 === fZ || fZ.call(yZ);
-           const QZ = yZ._suspendTimer;
-           if (null === QZ || void 0 === QZ) return;
-           clearTimeout(QZ), yZ._suspendTimer = null, yZ.state = "suspending";
-           const aZ = () => {
-             var ZZ, fZ;
-             (yZ.state = "suspended", yZ._resumeAfterSuspend) && (delete yZ._resumeAfterSuspend, null === (ZZ = yZ._autoResume) || void 0 === ZZ || ZZ.call(yZ), null === (fZ = yZ._autoSuspend) || void 0 === fZ || fZ.call(yZ))
-           };
-           ZZ.suspend().then(aZ, aZ)
-         },
-         wake: cZ
- ... (1 more removed lines; see GitHub link above)
+           return {
+             texture: null !== (Bh = hh.texture) && void 0 !== Bh ? Bh : hh.soft ? kh : "square_particle",
+             capacity: bh,
+             minLifeTime: hh.life[0] / xh,
+             maxLifeTime: hh.life[1] / xh,
+             minEmitPower: hh.power[0] * xh,
+             maxEmitPower: hh.power[1] * xh,
+             minSize: hh.size[0],
+             maxSize: hh.size[1],
+             emitRate: 0,
+             gravity: [0, hh.lift * xh * xh, 0],
+             dir1: [-hh.spread, 1, -hh.spread],
+             dir2: [hh.spread, 1, hh.spread],
+             colorGradients: hh.ramp ? (Vh = hh.ramp, Vh.map((hh => {
+               let {
+                 at: bh,
+ ... (28 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L151` → after: `L1116-L1117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L1116-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L1116-L1117) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L151)

```diff
-       yZ._suspendTimer && (clearTimeout(yZ._suspendTimer), yZ._suspendTimer = null)
+       return "undefined" !== typeof window && (hh = (0, Vh.isMobile)(), bh = (0, xh.e)(), hh && null !== bh && kh.has(bh));
+       var hh, bh
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L154-L158` → after: `L1136-L1163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R1136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L1136-L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L1136-L1163) · [Before (L154-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L154-L158)

```diff
-     function cZ() {
-       const ZZ = yZ.ctx;
-       if (ZZ && "running" !== ZZ.state) {
-         if ("suspending" === yZ.state) return yZ._resumeAfterSuspend = !0, void ZZ.resume().catch((() => {}));
-         JZ(), ZZ.resume().then(AZ, (() => {}))
+     function vh(hh) {
+       const bh = xh.l[hh];
+       return !!bh && hh !== xh.d && !bh.model && !bh.DW && !1 !== bh.solid && !bh.QG
+     }
+     class Zh {
+       constructor(hh) {
+         this.model = hh, this.reshapeOffsets = [...Oh, [0, -1, 0]]
+       }
+       handles(hh) {
+         const bh = xh.l[hh];
+         return (null === bh || void 0 === bh ? void 0 : bh.model) === this.model && void 0 !== bh.attachedTop
+       }
+       affects(hh) {
+         return this.handles(hh) || vh(hh) || (0, kh.s)(xh.l[hh])
+       }
+       shape(hh, bh, Bh, Oh, Zh) {
+ ... (12 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L162-L163` → after: `L1316-L1317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R1316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L1316-L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L1316-L1317) · [Before (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L162-L163)

```diff
-     function bZ() {
-       "suspending" !== yZ.state ? AZ() : yZ._resumeAfterSuspend = !0
+     function Oh(hh) {
+       return "string" !== typeof hh ? hh : Object.hasOwn(kh, hh) ? kh[hh] : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L166-L170` → after: `L1320-L1321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R1320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L1320-L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L1320-L1321) · [Before (L166-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L166-L170)

```diff
-     function AZ() {
-       var ZZ;
-       yZ.state = "running";
-       for (const fZ of yZ._howls) fZ._emit("resume");
-       null === (ZZ = yZ._autoSuspend) || void 0 === ZZ || ZZ.call(yZ)
+     function vh(hh, bh, Bh) {
+       return Math.min(Bh, Math.max(bh, hh))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L173-L175` → after: `L1324-L1346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R1324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L1324-L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/133.js#L1324-L1346) · [Before (L173-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/133.js#L173-L175)

```diff
-     function WZ() {
-       var ZZ;
-       (yZ.volume(), yZ.ctx && yZ.autoUnlock) && (null === (ZZ = yZ._unlockAudio) || void 0 === ZZ || ZZ.call(yZ))
+     function Zh(hh) {
+       const bh = vh(hh.durationMs, 10, 500),
+         Bh = vh(hh.attackMs, 0, bh),
+         {
+           intonation: Vh
+         } = hh;
+       return {
+         waveform: xh.includes(hh.waveform) ? hh.waveform : "sine",
+         pitchHz: vh(hh.pitchHz, 20, 4e3),
+         glideSemitones: vh(hh.glideSemitones, -24, 24),
+         durationMs: bh,
+         attackMs: Bh,
+         releaseMs: vh(hh.releaseMs, 0, bh - Bh),
+         lowpassHz: null === hh.lowpassHz ? null : vh(hh.lowpassHz, 20, 2e4),
+         volume: vh(hh.volume, 0, 2),
+         intonation: {
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/134.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/134.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/134.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/134.js#L2)

```diff
- export const ids = [133, 134, 262];
+ export const ids = [134];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/134.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/134.js#L4)

```diff
-   8451: (ZZ, fZ, QZ) => {
+   8465: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L15-L17` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/134.js#L15-L17) · [Before (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/134.js#L15-L17)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
+     var xh, Vh = Bh(8467),
+       kh = Bh(1123),
+       Oh = Bh(7675);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/134.js#L23) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/134.js#L23)

```diff
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
+       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/134.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/134.js#L35)

```diff
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/134.js#L79) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/134.js#L79)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
+     }, (0, Oh.g)() && (vh._unlockAudio = () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/134.js#L104) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/134.js#L104)

```diff
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
+           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/134.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/134.js#L177)

```diff
-     oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
+     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/135.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/135.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/135.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/135.js#L2)

```diff
- export const ids = [133, 135];
+ export const ids = [134, 135, 264];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L106` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/135.js#L4-L17) · [Before (L4-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/135.js#L4-L106)

```diff
-   39533: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       countDecodesAs: () => CZ,
-       decodedAudio: () => KZ
-     });
-     var aZ = QZ(6382),
-       sZ = QZ(1866),
-       GZ = QZ(8451);
-     const pZ = GZ.Howler,
-       yZ = new Map;
-     let rZ = 0;
-     const NZ = {
-         song: 0,
-         sound: 0
-       },
-       gZ = new WeakMap,
- ... (87 more removed lines; see GitHub link above)
+   14125: (hh, bh, Bh) => {
+     async function xh(hh) {
+       const bh = await fetch(hh, {
+         priority: "low"
+       });
+       if (!bh.ok) throw new Error(`Fetching ${hh} failed: HTTP ${bh.status}`);
+       const Bh = bh.body.getReader();
+       for (; !(await Bh.read()).done;);
+     }
+     Bh.d(bh, {
+       c: () => xh
+     })
+   },
+   8465: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L117-L119` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L28-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/135.js#L28-L30) · [Before (L117-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/135.js#L117-L119)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
+     var xh, Vh = Bh(8467),
+       kh = Bh(1123),
+       Oh = Bh(7675);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L125` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/135.js#L36) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/135.js#L125)

```diff
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
+       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L137` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/135.js#L48) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/135.js#L137)

```diff
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L181` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/135.js#L92) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/135.js#L181)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
+     }, (0, Oh.g)() && (vh._unlockAudio = () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L206` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/135.js#L117) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/135.js#L206)

```diff
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
+           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L279` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/135.js#L190) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/135.js#L279)

```diff
-     oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
+     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 1. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [133, 135, 136];
+ export const ids = [134, 136, 137];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L4)

```diff
-   39533: (ZZ, fZ, QZ) => {
+   39497: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L9-L11) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L9-L11)

```diff
-     var aZ = QZ(6382),
-       sZ = QZ(1866),
-       GZ = QZ(8451);
+     var xh = Bh(6461),
+       Vh = Bh(1876),
+       kh = Bh(8465);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L50)

```diff
-               rZ += GZ - (null !== (aZ = null === (sZ = yZ.get(fZ)) || void 0 === sZ ? void 0 : sZ.bytes) && void 0 !== aZ ? aZ : 0), yZ.set(fZ, {
+               Zh += kh - (null !== (xh = null === (Vh = vh.get(bh)) || void 0 === Vh ? void 0 : Vh.bytes) && void 0 !== xh ? xh : 0), vh.set(bh, {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L52)

```diff
-                 songBuffer: uZ(ZZ) ? QZ : null
+                 songBuffer: th(hh) ? Bh : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L67-L68` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L67-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L67-L68) · [Before (L67-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L67-L68)

```diff
-       return "song" === gZ.get(ZZ) && (0, sZ.l)("userAgentData" in navigator, navigator.userAgent)
-     }(0, aZ.f)(KZ);
+       return "song" === nh.get(hh) && (0, Vh.k)("userAgentData" in navigator, navigator.userAgent)
+     }(0, xh.h)(Th);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L106) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L106)

```diff
-   39567: (ZZ, fZ, QZ) => {
+   14125: (hh, bh, Bh) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L111) · [Before (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L111)

```diff
-       if (!fZ.ok) throw new Error(`Fetching ${ZZ} failed: HTTP ${fZ.status}`);
+       if (!bh.ok) throw new Error(`Fetching ${hh} failed: HTTP ${bh.status}`);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L116) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L116)

```diff
-       b: () => aZ
+       c: () => xh
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L119) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L119)

```diff
-   8451: (ZZ, fZ, QZ) => {
+   8465: (hh, bh, Bh) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L130-L132` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L130-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L130-L132) · [Before (L130-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L130-L132)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
+     var xh, Vh = Bh(8467),
+       kh = Bh(1123),
+       Oh = Bh(7675);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L138) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L138)

```diff
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
+       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L150) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L150)

```diff
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L194) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L194)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
+     }, (0, Oh.g)() && (vh._unlockAudio = () => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L219) · [Before (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L219)

```diff
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
+           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L292) · [Before (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L292)

```diff
-     oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
+     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L296) · [Before (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L296)

```diff
-   39545: (ZZ, fZ, QZ) => {
+   14156: (hh, bh, Bh) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L303) · [Before (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L303)

```diff
-         GZ: pZ = () => !1
+         Zh: Oh = () => !1
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L317) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L317)

```diff
-       b: () => aZ
+       e: () => xh
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L320) · [Before (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L320)

```diff
-   39560: (ZZ, fZ, QZ) => {
+   14167: (hh, bh, Bh) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L324-L325` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L324-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L324-L325) · [Before (L324-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L324-L325)

```diff
-       g: () => GZ,
-       j: () => sZ
+       h: () => kh,
+       k: () => Vh
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L378-L380` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L378-L380) · [Before (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L378-L380)

```diff
-   39538: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => aZ
+   39501: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L384-L385` → after: `L384-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L384-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L384-L386) · [Before (L384-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L384-L385)

```diff
-   39554: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
+   14162: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Wh,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L387-L392` → after: `L388-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L388-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L388-L392) · [Before (L387-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L387-L392)

```diff
-       f: () => KZ,
-       g: () => vZ
-     });
-     var aZ = QZ(20),
-       sZ = QZ(1265),
-       GZ = QZ(39560),
+       f: () => Hh
+     });
+     var xh = Bh(19),
+       Vh = Bh(1230),
+       kh = Bh(14167),
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L394) · [Before (L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L394)

```diff
-       yZ = QZ(944);
+       vh = Bh(913);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L398) · [Before (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L398)

```diff
-           (0, sZ.b)(fZ(), (() => {
+           (0, Vh.e)(bh(), (() => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L402) · [Before (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L402)

```diff
-         GZ = pZ.l.subscribe("appManagerUpdated|gameState", (fZ => {
+         kh = Oh.i.subscribe("appManagerUpdated|gameState", (bh => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L412) · [Before (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L412)

```diff
-             return (0, sZ.f)(QZ) || "inGame" === QZ && !ZZ.settled
+             return (0, Vh.h)(Bh) || "inGame" === Bh && !hh.settled
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L427) · [Before (L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L427)

```diff
-           pZ.l.unsubscribe(GZ)
+           Oh.i.unsubscribe(kh)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L431-L433` → after: `L431-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L431-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L431-L433) · [Before (L431-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L431-L433)

```diff
-     const NZ = () => aZ.e.get("gameState"),
-       gZ = rZ(GZ.g, NZ, yZ.i),
-       IZ = rZ(GZ.j, NZ, yZ.i),
+     const Rh = () => xh.d.get("gameState"),
+       nh = Zh(kh.h, Rh, vh.h),
+       oh = Zh(kh.k, Rh, vh.h),
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L438-L445` → after: `L438-L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L438-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L438-L454) · [Before (L438-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L438-L445)

```diff
-   39564: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => yZ
-     });
-     var aZ = QZ(13968),
-       sZ = QZ(39567),
-       GZ = QZ(8451),
-       pZ = QZ(39545);
+   14142: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => vh,
+       e: () => Zh
+     });
+     var xh = Bh(14148),
+       Vh = Bh(14125),
+       kh = Bh(8465),
+       Oh = Bh(14156);
+ 
+     function vh(hh, bh) {
+       return hh.find((hh => {
+         var Bh;
+         const xh = null === (Bh = /\.([^.]+)$/.exec(hh.split("?", 1)[0])) || void 0 === Bh ? void 0 : Bh[1];
+         return void 0 !== xh && bh(xh.toLowerCase())
+       }))
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L450-L455` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L459) · [Before (L450-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L450-L455)

```diff
-           const QZ = (sZ = (0, aZ.q)(fZ).src, GZ = ZZ.canPlay, sZ.find((ZZ => {
-             var fZ;
-             const QZ = null === (fZ = /\.([^.]+)$/.exec(ZZ.split("?", 1)[0])) || void 0 === fZ ? void 0 : fZ[1];
-             return void 0 !== QZ && GZ(QZ.toLowerCase())
-           })));
-           var sZ, GZ;
+           const Bh = vh((0, xh.r)(bh).src, hh.canPlay);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L462-L463` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L466-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L466-L467) · [Before (L462-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L462-L463)

```diff
-         fZ.has(rZ) || (fZ.add(rZ), NZ.push(...sZ((0, aZ.j)(rZ).filter((ZZ => ZZ !== GZ)))));
-         const [gZ, IZ] = null !== (yZ = [...aZ.e].find((ZZ => {
+         bh.has(Zh) || (bh.add(Zh), Rh.push(...Vh((0, xh.l)(Zh).filter((hh => hh !== kh)))));
+         const [nh, oh] = null !== (vh = [...xh.b].find((hh => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L466` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L470) · [Before (L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L466)

```diff
-         }))) && void 0 !== yZ ? yZ : [void 0, []];
+         }))) && void 0 !== vh ? vh : [void 0, []];
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L469` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L473) · [Before (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L469)

```diff
-           for (const ZZ of IZ) fZ.has(ZZ) || (fZ.add(ZZ), NZ.push(...sZ((0, aZ.j)(ZZ))))
+           for (const hh of oh) bh.has(hh) || (bh.add(hh), Rh.push(...Vh((0, xh.l)(hh))))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L471` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L475) · [Before (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L471)

```diff
-         NZ.length > 0 && (0, pZ.b)(NZ, ZZ)
+         Rh.length > 0 && (0, Oh.e)(Rh, hh)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L474-L475` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L478-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L478-L479) · [Before (L474-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L474-L475)

```diff
-       ...QZ(39554).c,
-       fetchFile: sZ.b,
+       ...Bh(14162).b,
+       fetchFile: Vh.c,
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L479-L480` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L483-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L483-L485) · [Before (L479-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L479-L480)

```diff
-   39569: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
+   39509: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => mh,
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L482-L483` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L487) · [Before (L482-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L482-L483)

```diff
-       g: () => zZ,
-       k: () => qZ
+       h: () => fh
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L486` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L490) · [Before (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L486)

```diff
-       sZ = QZ(8451);
+       Vh = Bh(8465);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L516` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L520) · [Before (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L516)

```diff
-       ZZ !== vZ && (0, aZ.l)("audio") && (0, aZ.i)("audio", "lava: muffle " + (ZZ ? "on" : "off")), vZ = ZZ, hZ()
+       hh !== Hh && (0, xh.m)("audio") && (0, xh.h)("audio", "lava: muffle " + (hh ? "on" : "off")), Hh = hh, Kh()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L526-L527` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L530-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L530-L531) · [Before (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L526-L527)

```diff
-       if (!fZ || !QZ) return IZ = null, void((0, aZ.l)("audio") && (0, aZ.i)("audio", `muffle: no audio output yet, not muffled (${null!==ZZ&&void 0!==ZZ?ZZ:"out"})`));
-       IZ = ZZ, null !== CZ && (clearTimeout(CZ), CZ = null), NZ && NZ.context === fZ && gZ || (NZ = fZ.createBiquadFilter(), NZ.type = "lowpass", NZ.Q.value = GZ[null !== ZZ && void 0 !== ZZ ? ZZ : "water"].q, gZ = !1);
+       if (!bh || !Bh) return oh = null, void((0, xh.m)("audio") && (0, xh.h)("audio", `muffle: no audio output yet, not muffled (${null!==hh&&void 0!==hh?hh:"out"})`));
+       oh = hh, null !== Wh && (clearTimeout(Wh), Wh = null), Rh && Rh.context === bh && nh || (Rh = bh.createBiquadFilter(), Rh.type = "lowpass", Rh.Q.value = kh[null !== hh && void 0 !== hh ? hh : "water"].q, nh = !1);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L537` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L541) · [Before (L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L537)

```diff
-         return gZ ? (qZ.setValueAtTime(qZ.value, hZ), zZ.cancelScheduledValues(hZ), zZ.setValueAtTime(zZ.value, hZ), zZ.linearRampToValueAtTime(yZ, hZ + pZ)) : (qZ.setValueAtTime(uZ(fZ), hZ), zZ.cancelScheduledValues(hZ), zZ.setValueAtTime(yZ, hZ), NZ.connect(fZ.destination), QZ. … [truncated]
+         return nh ? (fh.setValueAtTime(fh.value, Kh), Xh.cancelScheduledValues(Kh), Xh.setValueAtTime(Xh.value, Kh), Xh.linearRampToValueAtTime(vh, Kh + Oh)) : (fh.setValueAtTime(th(bh), Kh), Xh.cancelScheduledValues(Kh), Xh.setValueAtTime(vh, Kh), Rh.connect(bh.destination), Bh. … [truncated]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L552` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L556) · [Before (L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L552)

```diff
-       ZZ && ZZ.context === fZ && (ZZ.connect(fZ.destination), JZ(ZZ, NZ)), NZ.disconnect(), (0, aZ.l)("audio") && (0, aZ.i)("audio", "muffle: low-pass out of the graph")
+       hh && hh.context === bh && (hh.connect(bh.destination), lh(hh, Rh)), Rh.disconnect(), (0, xh.m)("audio") && (0, xh.h)("audio", "muffle: low-pass out of the graph")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L563-L566` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L567-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L567-L570) · [Before (L563-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L563-L566)

```diff
-   39577: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => GZ,
-       e: () => aZ
+   39514: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => kh,
+       i: () => xh
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L634` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/136.js#L638) · [Before (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/136.js#L634)

```diff
-         return ZZ ? fZ : null
+         return hh ? bh : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/137.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/137.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [133, 137];
+ export const ids = [134, 137];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/137.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/137.js#L4)

```diff
-   42707: (ZZ, fZ, QZ) => {
+   39497: (hh, bh, Bh) => {
```
