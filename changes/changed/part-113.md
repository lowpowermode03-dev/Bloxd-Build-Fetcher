# Changed — Bundle Modifications Report (Part 113 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `113 / 210` (**213** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 112](part-112.md) · [Part 114 →](part-114.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/120.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/120.js` (1994 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b)

#### 1195. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17560-L17582` → after: `L18780-L18835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR18780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L18780-L18835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L18780-L18835) · [Before (L17560-L17582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17560-L17582)

```diff
-                         for (const [Om, nm] of Qm) {
-                           const mm = nm.filter((mm => (0, lO.x)(mm.name).some((mm => Qo.has(mm))) && new RegExp(`applyHealthChange\\([^,]+,\\s*-\\s*${(0,lO.h)(mm.name)}\\s*[,)]`).test(mm.usedIn))),
-                             Qm = nm.filter((mm => {
-                               const xm = (0, lO.x)(mm.name);
-                               return null !== Do(xm) && xm.some((mm => ao.has(mm))) && new RegExp(`${vo}now\\s*-\\s*(?:[\\w$]+\\.)*last\\w*\\s*<\\s*${(0,lO.h)(mm.name)}${co}`, "i").test(mm.usedIn)
-                             })),
-                             [am, Xm] = [mm[0], Qm[0]];
-                           if (void 0 === am || void 0 === Xm || mm.length > 1 || Qm.length > 1) continue;
-                           const gm = (0, lO.x)(Om).filter((mm => !go.has(mm))),
-                             Ym = gm.length > 0 ? gm : (0, lO.x)(am.name).filter((mm => !Qo.has(mm) && !go.has(mm)));
-                           if (Ym.length > 2) continue;
-                           const cm = "ms" === Do((0, lO.x)(Xm.name)),
-                             Km = 0 === Ym.length ? null : Ym.join(" "),
-                             ym = `${am.usedIn}\n${Xm.usedIn}`;
-                           xm.set(am.name, {
-                             name: am.name,
- ... (7 more removed lines; see GitHub link above)
+                         return null
+                       }
+ 
+                       function fx(UU, pU, aU, EU) {
+                         for (let cU = EU - 1; cU >= aU; cU--)
+                           if ("prose" === pU[cU] && kC.test(UU[cU])) {
+                             const {
+                               end: pU
+                             } = Er(UU, cU);
+                             return pU > EU ? [cU, pU] : null
+                           } return null
+                       }
+                       const Wx = /-?\d[\d,]*(?:\.\d+)?`?(\s?%|\s*[a-z]+)/gi,
+                         qx = {
+                           ms: new Set(["ms", "millisecond", "milliseconds"]),
+                           s: new Set(["s", "sec", "secs", "second", "seconds"])
+ ... (40 more added lines; see GitHub link above)
```

#### 1196. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17584-L17593` → after: `L18837-L18856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR18837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L18837-L18856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L18837-L18856) · [Before (L17584-L17593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17584-L17593)

```diff
-                           }), xm.set(Xm.name, {
-                             name: Xm.name,
-                             value: Xm.value,
-                             hint: ym,
-                             explain: (mm, xm) => {
-                               const [Qm, Xm] = [Fo(mm, cm), Fo(xm, cm)];
-                               if (null === Qm || null === Xm) return null;
-                               const Om = Vo(am.value / Qm, am.value / Xm),
-                                 nm = null === Km ? "that's" : `each ${Km} would do`;
-                               return null === Om ? null : `at ${am.value} damage a shot, ${nm} ${Om[1]} damage a second instead of ${Om[0]}`
+                           }));
+                           let hU = 0;
+                           for (let aU = 0; aU <= cU.length; aU++) {
+                             if (aU < cU.length && ("heading" !== sU[aU] || aU === hU)) continue;
+                             const [UU, EU] = [hU, aU];
+                             hU = aU;
+                             for (let aU = UU; aU < EU; aU++) {
+                               if ("heading" !== sU[aU] && "code" !== sU[aU]) continue;
+                               const XU = "code" === sU[aU] ? fx(cU, sU, UU, aU) : null,
+                                 [hU, DU] = null !== XU && void 0 !== XU ? XU : [UU, EU],
+                                 vU = cU.slice(hU, DU).filter(((UU, pU) => "prose" === sU[hU + pU])),
+                                 AU = null !== XU || "heading" === sU[UU];
+                               for (const UU of Gv(cU[aU], pU)) {
+                                 const pU = [UU.constant.name, UU.key],
+                                   EU = vU.find((UU => pU.some((pU => ax(UU, pU))))),
+                                   XU = null !== EU && void 0 !== EU ? EU : AU ? vU[0] : void 0;
+ ... (4 more added lines; see GitHub link above)
```

#### 1197. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17595` → after: `L18858-L18875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR18858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L18858-L18875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L18858-L18875) · [Before (L17595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17595)

```diff
-                           })
+                           }
+                         })), EU
+                       }
+ 
+                       function Fx(UU, pU) {
+                         return null === pU ? [] : Rx([UU.summary, ...UU.sections.flatMap((UU => "trackNext" === UU.key ? [] : [UU.markdown]))], pU, 1)
+                       }
+                       const Px = /\*\*|\s*(?:->|\u2192|=>)\s*/g;
+ 
+                       function Ix(UU) {
+                         let pU = "";
+                         const aU = [];
+                         let EU = 0;
+                         for (const cU of [...UU.matchAll(Px), null]) {
+                           const XU = null === cU ? UU.length : cU.index;
+                           pU += UU.slice(EU, XU);
+ ... (2 more added lines; see GitHub link above)
```

#### 1198. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17597-L17603` → after: `L18877-L18879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR18877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L18877-L18879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L18877-L18879) · [Before (L17597-L17603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17597-L17603)

```diff
-                       }(xm, Qm[2]);
-                       const am = new Map,
-                         Xm = new Map;
-                       for (const gm of Qm)
-                         for (const mm of gm.keys()) {
-                           var Om;
-                           Xm.set(mm, (null !== (Om = Xm.get(mm)) && void 0 !== Om ? Om : 0) + 1)
+                         return {
+                           plain: pU,
+                           ends: aU
```

#### 1199. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17617-L17621` → after: `L18883-L18924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR18883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L18883-L18924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L18883-L18924) · [Before (L17617-L17621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17617-L17621)

```diff
-                     function to(mm, xm) {
-                       let Qm = xm;
-                       for (const am of ["`", "**", "__"]) {
-                         const xm = mm.slice(0, Qm).split(am).length % 2 === 0 ? mm.indexOf(am, Qm) : -1;
-                         Qm = -1 === xm ? Qm : xm + am.length
+                       function Zx(UU, pU) {
+                         let aU = null;
+                         return pU.flatMap((pU => {
+                           const EU = UU.indexOf(pU.anchor);
+                           if (-1 !== EU) return [{
+                             at: EU + pU.anchor.length,
+                             note: pU
+                           }];
+                           const {
+                             plain: cU,
+                             ends: XU
+                           } = aU ??= Ix(UU), dU = Ix(pU.anchor).plain, HU = "" === dU ? -1 : cU.indexOf(dU);
+                           return -1 === HU ? [] : [{
+                             at: Mx(UU, XU[HU + dU.length - 1]),
+                             note: pU
+                           }]
+ ... (26 more added lines; see GitHub link above)
```

#### 1200. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17626-L17634` → after: `L18927-L18936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR18927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L18927-L18936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L18927-L18936) · [Before (L17626-L17634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17626-L17634)

```diff
-                     function Jo(mm, xm) {
-                       var Qm, am;
-                       const Xm = Math.max(xm, null !== (Qm = null === (am = Po.exec(mm)) || void 0 === am ? void 0 : am[0].length) && void 0 !== Qm ? Qm : 0),
-                         Om = mm.slice(Xm),
-                         nm = /[.!?;]([*_`]+)?(?=\s|$)|\s*\[\[|\s+-\s|\s+\u2014\s/.exec(Om);
-                       return to(mm, Xm + (null === nm ? Om.trimEnd().length : void 0 === nm[1] ? nm.index : nm.index + nm[0].length))
-                     }
-                     const Ao = 16,
-                       Zo = 80;
+                       function Uz(UU) {
+                         const pU = UU.replace(Bx, (UU => UU.replace(/[.!?]/g, " "))),
+                           aU = [];
+                         let EU = 0;
+                         for (const dU of pU.matchAll(ux)) {
+                           var cU, XU;
+                           aU.push(UU.slice(EU, dU.index + (null !== (cU = null === (XU = dU[1]) || void 0 === XU ? void 0 : XU.length) && void 0 !== cU ? cU : 0))), EU = dU.index + dU[0].length
+                         }
+                         return [...aU, UU.slice(EU)]
+                       }
```

#### 1201. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17636-L17640` → after: `L18938-L18940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR18938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L18938-L18940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L18938-L18940) · [Before (L17636-L17640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17636-L17640)

```diff
-                     function ko(mm, xm) {
-                       let Qm = 0;
-                       for (let am = mm.indexOf(xm); - 1 !== am; am = mm.indexOf(xm, am + 1)) Qm++;
-                       return Qm
-                     }
+                       function pz(UU) {
+                         return Number(UU.replace(/\u2212/g, "-").replace(/[,_]/g, ""))
+                       }
```

#### 1202. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17642-L17654` → after: `L18942-L18966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR18942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L18942-L18966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L18942-L18966) · [Before (L17642-L17654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17642-L17654)

```diff
-                     function oo(mm, xm, Qm, am) {
-                       for (let Xm = am - 1; Xm >= Qm; Xm--)
-                         if ("prose" === xm[Xm] && mV.test(mm[Xm])) {
-                           const {
-                             end: xm
-                           } = vV(mm, Xm);
-                           return xm > am ? [Xm, xm] : null
-                         } return null
-                     }
-                     const So = /-?\d[\d,]*(?:\.\d+)?`?(\s?%|\s*[a-z]+)/gi,
-                       To = {
-                         ms: new Set(["ms", "millisecond", "milliseconds"]),
-                         s: new Set(["s", "sec", "secs", "second", "seconds"])
+                       function az(UU) {
+                         const pU = UU.trim();
+                         if (!gx.test(pU)) return null;
+                         const [aU, ...EU] = pU.split(/\s*(?=[*/])/);
+                         return EU.reduce(((UU, pU) => {
+                           const aU = pz(pU.slice(1).trim());
+                           return pU.startsWith("*") ? UU * aU : UU / aU
+                         }), pz(aU))
+                       }
+                       const Ez = {
+                         ms: .001,
+                         millisecond: .001,
+                         milliseconds: .001,
+                         sec: 1,
+                         secs: 1,
+                         second: 1,
+ ... (9 more added lines; see GitHub link above)
```

#### 1203. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17657-L17708` → after: `L18969-L18979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR18969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L18969-L18979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L18969-L18979) · [Before (L17657-L17708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17657-L17708)

```diff
-                     function ro(mm, xm) {
-                       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-                       const am = [],
-                         Xm = new Set,
-                         Om = mm.join("\n"),
-                         nm = (mm, xm) => !Xm.has(`${mm.constant.name} ${mm.to}`) && mm.from === mm.constant.value && function(mm, xm) {
-                           const Qm = Do((0, lO.x)(mm.constant.name));
-                           return (0, MO.e)(xm.slice(mm.start, mm.end), So, MO.n).every((mm => {
-                             const xm = mm[1].trim().toLowerCase();
-                             return !Av(xm) || null !== Qm && To[Qm].has(xm)
-                           }))
-                         }(mm, xm) && am.length < Rk,
-                         gm = (mm, xm, Qm, nm) => {
-                           Xm.add(`${mm.constant.name} ${mm.to}`);
-                           const gm = nm ? null : mm.constant.explain(mm.from, mm.to),
-                             Ym = null === gm ? null : function(mm, xm, Qm) {
- ... (36 more removed lines; see GitHub link above)
+                       function cz(UU, pU) {
+                         const aU = UU.split(".").pop();
+                         return /(?:^|_)(?:MS|ms)$|[a-z]Ms$/.test(aU) || /millis/i.test(aU) || /\*\s*1000\s*$/.test(pU.trim()) ? .001 : /(?:^|_)(?:SECS?|SECONDS)$|[a-z](?:Secs?|Seconds)$/.test(aU) ? 1 : /(?:^|_)(?:MINS?|MINUTES)$|[a-z](?:Mins?|Minutes)$/.test(aU) ? 60 : null
+                       }
+ 
+                       function Xz(UU) {
+                         const pU = new Map,
+                           aU = (0, Tv.c)(UU.constants),
+                           EU = new Map;
+                         for (const {
+                             name: XU
```

#### 1204. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17710-L17729` → after: `L18981-L18987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR18981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L18981-L18987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L18981-L18987) · [Before (L17710-L17729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17710-L17729)

```diff
-                         }));
-                         let cm = 0;
-                         for (let Qm = 0; Qm <= Xm.length; Qm++) {
-                           if (Qm < Xm.length && ("heading" !== Ym[Qm] || Qm === cm)) continue;
-                           const [mm, am] = [cm, Qm];
-                           cm = Qm;
-                           for (let Qm = mm; Qm < am; Qm++) {
-                             if ("heading" !== Ym[Qm] && "code" !== Ym[Qm]) continue;
-                             const Om = "code" === Ym[Qm] ? oo(Xm, Ym, mm, Qm) : null,
-                               [cm, Km] = null !== Om && void 0 !== Om ? Om : [mm, am],
-                               ym = Xm.slice(cm, Km).filter(((mm, xm) => "prose" === Ym[cm + xm])),
-                               em = null !== Om || "heading" === Ym[mm];
-                             for (const mm of Mv(Xm[Qm], xm)) {
-                               const xm = [mm.constant.name, mm.key],
-                                 am = ym.find((mm => xm.some((xm => yo(mm, xm))))),
-                                 Om = null !== am && void 0 !== am ? am : em ? ym[0] : void 0;
- ... (4 more removed lines; see GitHub link above)
+                           of UU.constants) {
+                           var cU;
+                           EU.set(XU, (null !== (cU = EU.get(XU)) && void 0 !== cU ? cU : 0) + 1)
+                         }
+                         for (const {
+                             name: XU,
+                             value: dU
```

#### 1205. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17732-L17734` → after: `L19001-L19002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19001-L19002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19001-L19002) · [Before (L17732-L17734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17732-L17734)

```diff
-                       })), am
-                     }
-                     const so = /\*\*|\s*(?:->|\u2192|=>)\s*/g;
+                         return pU
+                       }
```

#### 1206. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17736-L17744` → after: `L19004-L19008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19004-L19008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19004-L19008) · [Before (L17736-L17744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17736-L17744)

```diff
-                     function Go(mm) {
-                       let xm = "";
-                       const Qm = [];
-                       let am = 0;
-                       for (const Xm of [...mm.matchAll(so), null]) {
-                         const Om = null === Xm ? mm.length : Xm.index;
-                         xm += mm.slice(am, Om);
-                         for (let mm = am; mm < Om; mm++) Qm.push(mm + 1);
-                         null !== Xm && "**" !== Xm[0] && (xm += "\u2192", Qm.push(Xm.index + Xm[0].length)), am = null === Xm ? mm.length : Xm.index + Xm[0].length
+                       function dz(UU) {
+                         return new Map([...UU].filter((UU => {
+                           let [pU] = UU;
+                           return !/^[a-z]+$/.test(pU)
+                         })))
```

#### 1207. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17746-L17748` → after: `L19010-L19015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19010-L19015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19010-L19015) · [Before (L17746-L17748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17746-L17748)

```diff
-                       return {
-                         plain: xm,
-                         ends: Qm
+ 
+                       function Hz(UU) {
+                         const pU = UU.constant.value;
+                         if (null === pU || 0 === pU || 0 === UU.from) return null;
+                         const aU = wx.filter((aU => Math.abs(UU.from * aU - pU) <= 1e-9 * Math.abs(pU)));
+                         return 1 === aU.length ? aU[0] : null
```

#### 1208. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17750` → after: `L19017-L19018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19017-L19018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19017-L19018) · [Before (L17750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17750)

```diff
-                     }
+                       const sz = new WeakMap,
+                         hz = Object.keys(Ez).map((UU => `[${UU[0]}${UU[0].toUpperCase()}]${UU.slice(1)}`)).join("|");
```

#### 1209. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17752-L17794` → after: `L19020-L19033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19020-L19033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19020-L19033) · [Before (L17752-L17794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17752-L17794)

```diff
-                     function fo(mm, xm) {
-                       let Qm = null;
-                       return xm.flatMap((xm => {
-                         const am = mm.indexOf(xm.anchor);
-                         if (-1 !== am) return [{
-                           at: am + xm.anchor.length,
-                           note: xm
-                         }];
-                         const {
-                           plain: Xm,
-                           ends: Om
-                         } = Qm ??= Go(mm), nm = Go(xm.anchor).plain, gm = "" === nm ? -1 : Xm.indexOf(nm);
-                         return -1 === gm ? [] : [{
-                           at: to(mm, Om[gm + nm.length - 1]),
-                           note: xm
-                         }]
- ... (27 more removed lines; see GitHub link above)
+                       function Dz(UU) {
+                         if (!sz.has(UU)) {
+                           const pU = [...UU].filter((UU => {
+                               let [, pU] = UU;
+                               return null !== pU.secondsPerUnit
+                             })).map((UU => {
+                               let [pU] = UU;
+                               return (0, kd.j)(pU)
+                             })).sort(((UU, pU) => pU.length - UU.length)),
+                             aU = `(${pU.join("|")})(?![\\w$])(?:(?![.!?;]\\s)[^\\d\\n]){0,40}?\\bto\\s+[*_\`]*(\\d[\\d,_]*(?:\\.\\d+)?)[*_\`]*\\s+(${hz})\\b`;
+                           sz.set(UU, 0 === pU.length ? null : new RegExp(aU, "g"))
+                         }
+                         return sz.get(UU)
+                       }
```

#### 1210. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17796-L17802` → after: `L19035-L19058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19035-L19058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19035-L19058) · [Before (L17796-L17802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17796-L17802)

```diff
-                     function XS(mm) {
-                       const xm = mm.replace(No, (mm => mm.replace(/[.!?]/g, " "))),
-                         Qm = [];
-                       let am = 0;
-                       for (const nm of xm.matchAll(wo)) {
-                         var Xm, Om;
-                         Qm.push(mm.slice(am, nm.index + (null !== (Xm = null === (Om = nm[1]) || void 0 === Om ? void 0 : Om.length) && void 0 !== Xm ? Xm : 0))), am = nm.index + nm[0].length
+                       function vz(UU, pU) {
+                         const aU = Gv(UU, pU).flatMap((pU => /^\s*[*/]\s*\d/.test(UU.slice(pU.end)) ? [] : [{
+                             ...pU,
+                             factor: Hz(pU)
+                           }])),
+                           EU = Dz(pU);
+                         for (const cU of null === EU ? [] : (0, od.e)(UU, EU, od.n)) {
+                           const EU = pU.get(cU[1]),
+                             XU = UU.slice(UU.slice(0, cU.index).search(/[^.!?\n]*$/), cU.index + cU[0].length),
+                             dU = pz(cU[2]),
+                             HU = cU.index + cU[0].length;
+                           if (null === EU.value || !Gx.test(XU) || aU.some((UU => UU.start === cU.index))) continue;
+                           const sU = Ez[cU[3].toLowerCase()] / EU.secondsPerUnit;
+                           dU * sU !== EU.value && aU.push({
+                             constant: EU,
+                             key: cU[1],
+ ... (8 more added lines; see GitHub link above)
```

#### 1211. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17807-L17809` → after: `L19061-L19068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19061-L19068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19061-L19068) · [Before (L17807-L17809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17807-L17809)

```diff
-                     function OS(mm) {
-                       return Number(mm.replace(/\u2212/g, "-").replace(/[,_]/g, ""))
-                     }
+                       function Az(UU, pU) {
+                         const aU = pU.start + pU.key.length,
+                           EU = [...UU.slice(aU, pU.end).matchAll(mx)].at(-1);
+                         return void 0 === EU ? null : {
+                           at: aU + EU.index,
+                           written: EU[0]
+                         }
+                       }
```

#### 1212. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17811-L17841` → after: `L19070-L19096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19070-L19096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19070-L19096) · [Before (L17811-L17841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17811-L17841)

```diff
-                     function nS(mm) {
-                       const xm = mm.trim();
-                       if (!mS.test(xm)) return null;
-                       const [Qm, ...am] = xm.split(/\s*(?=[*/])/);
-                       return am.reduce(((mm, xm) => {
-                         const Qm = OS(xm.slice(1).trim());
-                         return xm.startsWith("*") ? mm * Qm : mm / Qm
-                       }), OS(Qm))
-                     }
-                     const gS = {
-                       ms: .001,
-                       millisecond: .001,
-                       milliseconds: .001,
-                       sec: 1,
-                       secs: 1,
-                       second: 1,
- ... (15 more removed lines; see GitHub link above)
+                       function nz(UU, pU) {
+                         var aU;
+                         if (!Yx.test(UU) || !Nx.test(UU)) return null;
+                         const EU = null !== (aU = null === pU || void 0 === pU ? void 0 : pU.messages) && void 0 !== aU ? aU : [];
+                         for (const dU of UU.matchAll(Bx)) {
+                           var cU;
+                           const pU = Ox(null !== (cU = dU[1]) && void 0 !== cU ? cU : dU[2]),
+                             aU = EU.find((UU => {
+                               let {
+                                 text: aU
+                               } = UU;
+                               const EU = Ox(aU.replace(/\u2026/g, " "));
+                               return pU.length >= 6 && EU.length >= 6 && (EU.includes(pU) || pU.includes(EU))
+                             }));
+                           if (void 0 !== aU) return `message:${Ox(aU.text)}`;
+                           if (/^\s*(?:message|text)\b/i.test(UU.slice(dU.index + dU[0].length))) return `message:${pU}`
+ ... (11 more added lines; see GitHub link above)
```

#### 1213. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17843-L17850` → after: `L19098-L19101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19098-L19101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19098-L19101) · [Before (L17843-L17850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17843-L17850)

```diff
-                     function vS(mm) {
-                       const xm = mm.constant.value;
-                       if (null === xm || 0 === xm || 0 === mm.from) return null;
-                       const Qm = QS.filter((Qm => Math.abs(mm.from * Qm - xm) <= 1e-9 * Math.abs(xm)));
-                       return 1 === Qm.length ? Qm[0] : null
-                     }
-                     const cS = new WeakMap,
-                       KS = Object.keys(gS).map((mm => `[${mm[0]}${mm[0].toUpperCase()}]${mm.slice(1)}`)).join("|");
+                       function Kz(UU, pU) {
+                         const aU = `(?:(?!(?:${Mz})\\b)[\\w'-]+:?\\s+){0,4}?`;
+                         return new RegExp(`(?:${Gx.source})\\s+${aU}[\`*_]*${pU.replace(/[.$]/g,"\\$&")}(?![\\w$])`, "i").test(UU)
+                       }
```

#### 1214. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17852-L17867` → after: `L19103-L19114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19103-L19114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19103-L19114) · [Before (L17852-L17867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17852-L17867)

```diff
-                     function yS(mm, xm) {
-                       const Qm = Mv(mm, xm).flatMap((xm => /^\s*[*/]\s*\d/.test(mm.slice(xm.end)) ? [] : [{
-                           ...xm,
-                           factor: vS(xm)
-                         }])),
-                         am = function(mm) {
-                           if (!cS.has(mm)) {
-                             const xm = [...mm].filter((mm => {
-                                 let [, xm] = mm;
-                                 return null !== xm.secondsPerUnit
-                               })).map((mm => {
-                                 let [xm] = mm;
-                                 return (0, lO.h)(xm)
-                               })).sort(((mm, xm) => xm.length - mm.length)),
-                               Qm = `(${xm.join("|")})(?![\\w$])(?:(?![.!?;]\\s)[^\\d\\n]){0,40}?\\bto\\s+[*_\`]*(\\d[\\d,_]*(?:\\.\\d+)?)[*_\`]*\\s+(${KS})\\b`;
-                             cS.set(mm, 0 === xm.length ? null : new RegExp(Qm, "g"))
+                       function Vz(UU, pU, aU, EU, cU) {
+                         const XU = new Map,
+                           dU = new Set,
+                           HU = (UU, pU) => {
+                             var aU;
+                             null === pU && XU.has(UU) || XU.set(UU, null !== (aU = null !== pU && void 0 !== pU ? pU : XU.get(UU)) && void 0 !== aU ? aU : null)
+                           };
+                         for (const DU of Uz(UU)) {
+                           if (yx.test(DU)) continue;
+                           for (const pU of vz(DU, cU)) {
+                             const UU = pU.factor;
+                             HU(`constant:${pU.constant.name}`, null === UU ? null : pU.to * UU)
```

#### 1215. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17869-L17886` → after: `L19116-L19133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19116-L19133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19116-L19133) · [Before (L17869-L17886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17869-L17886)

```diff
-                           return cS.get(mm)
-                         }(xm);
-                       for (const Xm of null === am ? [] : (0, MO.e)(mm, am, MO.n)) {
-                         const am = xm.get(Xm[1]),
-                           Om = mm.slice(mm.slice(0, Xm.index).search(/[^.!?\n]*$/), Xm.index + Xm[0].length),
-                           nm = OS(Xm[2]),
-                           gm = Xm.index + Xm[0].length;
-                         if (null === am.value || !po.test(Om) || Qm.some((mm => mm.start === Xm.index))) continue;
-                         const Ym = gS[Xm[3].toLowerCase()] / am.secondsPerUnit;
-                         nm * Ym !== am.value && Qm.push({
-                           constant: am,
-                           key: Xm[1],
-                           start: Xm.index,
-                           end: gm,
-                           from: am.value / Ym,
-                           to: nm,
- ... (2 more removed lines; see GitHub link above)
+                           for (const [pU, aU] of cU) Kz(DU, pU) && HU(`constant:${aU.name}`, null);
+                           const UU = nz(DU, aU);
+                           null !== UU && HU(UU, null), Sx.test(DU) && !ix.test(DU) && jx.test(DU) && HU("starterItem", null), ex.test(DU) && HU("spawnSign", null), Sx.test(DU) && !ix.test(DU) && Qx.test(DU) && HU("joinSpeed", null)
+                         }
+                         const sU = [...UU.matchAll(/`([^`\n]+)`/g)].map((UU => UU[1]));
+                         for (const DU of [...pU.split("\n"), ...sU]) {
+                           var hU;
+                           const aU = DU.length > 200 ? null : ox.exec(DU),
+                             cU = null === aU ? void 0 : EU.get(aU[1]),
+                             HU = null === aU ? null : az(aU[2]),
+                             sU = void 0 === cU || aU[1].includes(".") || null === (hU = (0, Tv.k)(cU.name)) || void 0 === hU ? void 0 : hU.object,
+                             vU = void 0 === sU || `${UU}\n${pU}`.includes(sU.split(".").pop());
+                           void 0 !== cU && null !== HU && cU.value !== HU && vU && (XU.set(`constant:${cU.name}`, HU), dU.add(`constant:${cU.name}`))
+                         }
+                         return {
+                           keys: XU,
+ ... (2 more added lines; see GitHub link above)
```

#### 1216. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17888-L17889` → after: `L19135-L19136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19135-L19136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19135-L19136) · [Before (L17888-L17889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17888-L17889)

```diff
-                       return Qm
-                     }
+                       const bz = /^\s*(?:[-*+]\s+)?[*_]*(?:target|aim for)\b/i,
+                         Cz = /^\s*(?:(?:[-*+]|\d+[.)])\s+)?[*_]*where[*_]*\s*:/i;
```

#### 1217. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17891-L17896` → after: `L19138-L19242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19138-L19242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19138-L19242) · [Before (L17891-L17896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17891-L17896)

```diff
-                     function eS(mm, xm) {
-                       const Qm = xm.start + xm.key.length,
-                         am = [...mm.slice(Qm, xm.end).matchAll(xS)].at(-1);
-                       return void 0 === am ? null : {
-                         at: Qm + am.index,
-                         written: am[0]
+                       function rz(UU, pU) {
+                         for (let EU = pU + 1; EU < UU.length; EU++)
+                           if (ED.test(UU[EU])) return EU + 1;
+                         const aU = UU.findIndex(((UU, aU) => aU > pU && (xx.test(UU) || /^#{1,6}\s/.test(UU))));
+                         return -1 === aU ? UU.length : aU
+                       }
+ 
+                       function Tz(UU, pU) {
+                         let aU = !1,
+                           EU = !1;
+                         for (let cU = pU + 1; cU < UU.length;) {
+                           const pU = UU[cU];
+                           if (ED.test(pU)) cU = rz(UU, cU);
+                           else {
+                             if (null !== pD(pU) && !/^\s*[-*+]\s/.test(pU)) return cU;
+                             if (cU++, "" !== pU.trim() && !Cz.test(pU)) {
+ ... (89 more added lines; see GitHub link above)
```

#### 1218. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17900-L17915` → after: `L19245-L19246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19245-L19246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19245-L19246) · [Before (L17900-L17915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17900-L17915)

```diff
-                     function FS(mm, xm) {
-                       var Qm;
-                       if (!Io.test(mm) || !Eo.test(mm)) return null;
-                       const am = null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.messages) && void 0 !== Qm ? Qm : [];
-                       for (const nm of mm.matchAll(No)) {
-                         var Xm;
-                         const xm = aS(null !== (Xm = nm[1]) && void 0 !== Xm ? Xm : nm[2]),
-                           Qm = am.find((mm => {
-                             let {
-                               text: Qm
-                             } = mm;
-                             const am = aS(Qm.replace(/\u2026/g, " "));
-                             return xm.length >= 6 && am.length >= 6 && (am.includes(xm) || xm.includes(am))
-                           }));
-                         if (void 0 !== Qm) return `message:${aS(Qm.text)}`;
-                         if (/^\s*(?:message|text)\b/i.test(mm.slice(nm.index + nm[0].length))) return `message:${xm}`
+                       function lz(UU) {
+                         return UU.isCard ? 0 : UU.hasCode ? 1 : UU.hasQuote ? 2 : 3
```

#### 1219. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17928-L17931` → after: `L19249-L19257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19249-L19257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19249-L19257) · [Before (L17928-L17931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17928-L17931)

```diff
-                     function VS(mm, xm) {
-                       const Qm = `(?:(?!(?:${bS})\\b)[\\w'-]+:?\\s+){0,4}?`;
-                       return new RegExp(`(?:${po.source})\\s+${Qm}[\`*_]*${xm.replace(/[.$]/g,"\\$&")}(?![\\w$])`, "i").test(mm)
-                     }
+                       function Rz(UU, pU) {
+                         if (Math.abs(100 * UU - Math.round(100 * UU)) > 1e-6) return null;
+                         const aU = Math.round(100 * UU) / 100,
+                           EU = pU.includes(",") ? aU.toLocaleString("en-US", {
+                             maximumFractionDigits: 2
+                           }) : String(aU);
+                         return pU.startsWith("\u2212") ? EU.replace("-", "\u2212") : EU
+                       }
+                       const Fz = new RegExp(`^(\\s*\\(\\s*)(\\d[\\d,]*(?:\\.\\d+)?)(?=\\s*(?:ms|${hz})\\s*\\))`);
```

#### 1220. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17933-L17941` → after: `L19259-L19260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19259-L19260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19259-L19260) · [Before (L17933-L17941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17933-L17941)

```diff
-                     function DS(mm, xm, Qm, am, Xm) {
-                       const Om = new Map,
-                         nm = new Set,
-                         gm = (mm, xm) => {
-                           var Qm;
-                           null === xm && Om.has(mm) || Om.set(mm, null !== (Qm = null !== xm && void 0 !== xm ? xm : Om.get(mm)) && void 0 !== Qm ? Qm : null)
-                         };
-                       for (const Km of XS(mm)) {
-                         if (Co.test(Km)) continue;
+                       function Pz(UU, pU, aU, EU) {
+                         const cU = [];
```

#### 1221. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17943-L17944` → after: `L19262-L19298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19262-L19298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19262-L19298) · [Before (L17943-L17944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17943-L17944)

```diff
-                           const mm = xm.factor;
-                           gm(`constant:${xm.constant.name}`, null === mm ? null : xm.to * mm)
+                           const EU = HU.factor,
+                             XU = Az(UU, HU),
+                             dU = HU.constant.value;
+                           if (HU.constant.name !== pU || null === EU || null === XU || null === dU) continue;
+                           const sU = HU.to * EU,
+                             hU = UU.slice(HU.end, HU.end + 25),
+                             DU = hU.search(/[.!?](?=\s|$)/),
+                             vU = UU.slice(0, HU.end) + (-1 === DU ? hU : hU.slice(0, DU));
+                           if (Math.abs(sU - aU) <= 1e-9 * Math.max(1, Math.abs(aU)) || sU > dU !== aU > dU || kx.test(vU)) continue;
+                           const AU = pz(XU.written),
+                             nU = 0 === AU ? null : Rz(aU * AU / sU, XU.written);
+                           if (null === nU) continue;
+                           cU.push({
+                             at: XU.at,
+                             length: XU.written.length,
+                             text: nU
+ ... (21 more added lines; see GitHub link above)
```

#### 1222. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17975-L17988` → after: `L19302-L19309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19302-L19309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19302-L19309) · [Before (L17975-L17988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17975-L17988)

```diff
-                     function JS(mm, xm) {
-                       let Qm = vV(mm, xm).end;
-                       for (;;) {
-                         let xm = Qm;
-                         for (; xm < mm.length && "" === mm[xm].trim();) xm++;
-                         if (xm >= mm.length || !/^\s+\S/.test(mm[xm])) break;
-                         Qm = eY.test(mm[xm]) ? tS(mm, xm) : xm + 1
-                       }
-                       let am = Qm;
-                       for (; am < mm.length && "" === mm[am].trim();) am++;
-                       if (am >= mm.length || !eY.test(mm[am]) || am - Qm > 1) return Qm;
-                       for (Qm = tS(mm, am); Qm < mm.length && "" !== mm[Qm].trim() && !ho.test(mm[Qm]) && !eY.test(mm[Qm]) && null === KY(mm[Qm]);) Qm++;
-                       return Qm + 1 < mm.length && "" === mm[Qm].trim() && PS.test(mm[Qm + 1]) && (Qm += 2), Qm
-                     }
+                       function Iz(UU, pU) {
+                         let aU = !1;
+                         return UU.map(((UU, EU) => {
+                           const cU = ED.test(UU),
+                             XU = aU || cU;
+                           return aU = cU ? !aU : aU, XU ? UU : pU(UU, EU)
+                         }))
+                       }
```

#### 1223. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L17990-L18021` → after: `L19311-L19312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19311-L19312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19311-L19312) · [Before (L17990-L18021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L17990-L18021)

```diff
-                     function AS(mm, xm, Qm, am, Xm, Om) {
-                       const nm = [];
-                       let gm = 0;
-                       if (Qm) {
-                         const xm = mm.findIndex((mm => {
-                             const xm = KY(mm);
-                             return null !== xm && gY(xm.text)
-                           })),
-                           Qm = function(mm, xm) {
-                             let Qm = !1,
-                               am = !1;
-                             for (let Xm = xm + 1; Xm < mm.length;) {
-                               const xm = mm[Xm];
-                               if (eY.test(xm)) Xm = tS(mm, Xm);
-                               else {
-                                 if (null !== KY(xm) && !/^\s*[-*+]\s/.test(xm)) return Xm;
- ... (16 more removed lines; see GitHub link above)
+                       function Zz(UU, pU, aU) {
+                         return null !== UU && null !== pU && null !== aU && UU > aU !== pU > aU
```

#### 1224. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18023-L18033` → after: `L19314-L19332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19314-L19332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19314-L19332) · [Before (L18023-L18033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18023-L18033)

```diff
-                       for (; gm < mm.length;) {
-                         const xm = mm[gm];
-                         if (eY.test(xm)) gm = tS(mm, gm);
-                         else if (Qm ? Uo.test(xm) : ho.test(xm)) {
-                           const xm = JS(mm, gm);
-                           nm.push({
-                             start: gm,
-                             end: xm,
-                             isCard: !1
-                           }), gm = xm
-                         } else gm++
+ 
+                       function xz(UU, pU, aU) {
+                         const EU = new Map,
+                           cU = [...pU].sort(((UU, pU) => lz(UU) - lz(pU)));
+                         for (const [AU, nU] of UU) {
+                           var XU, dU, HU, sU, hU, DU, vU;
+                           const UU = null !== (XU = nU.keys.get(AU)) && void 0 !== XU ? XU : null,
+                             pU = AU.startsWith("constant:") && null !== (dU = null === (HU = aU.get(AU.slice(9))) || void 0 === HU ? void 0 : HU.value) && void 0 !== dU ? dU : null,
+                             MU = nU.codeKeys.has(AU) ? nU : cU.find((aU => {
+                               var EU;
+                               return aU.codeKeys.has(AU) && !Zz(null !== (EU = aU.keys.get(AU)) && void 0 !== EU ? EU : null, UU, pU)
+                             })),
+                             KU = null !== (sU = null !== (hU = null !== (DU = null === MU || void 0 === MU ? void 0 : MU.keys.get(AU)) && void 0 !== DU ? DU : nU.keys.get(AU)) && void 0 !== hU ? hU : null === (vU = cU.find((UU => {
+                               var pU;
+                               return null !== (null !== (pU = UU.keys.get(AU)) && void 0 !== pU ? pU : null)
+                             }))) || void 0 === vU ? void 0 : vU.keys.get(AU)) && void 0 !== sU ? sU : null;
+ ... (3 more added lines; see GitHub link above)
```

#### 1225. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18035-L18051` → after: `L19334-L19344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19334-L19344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19334-L19344) · [Before (L18035-L18051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18035-L18051)

```diff
-                       return nm.map((Qm => {
-                         let {
-                           start: nm,
-                           end: gm,
-                           isCard: Ym
-                         } = Qm;
-                         const {
-                           prose: cm,
-                           code: Km
-                         } = function(mm) {
-                           const xm = [],
-                             Qm = [];
-                           let am = !1;
-                           for (const Xm of mm) eY.test(Xm) ? am = !am : am ? Qm.push(Xm) : xm.push(Xm);
-                           return {
-                             prose: xm.join("\n"),
- ... (1 more removed lines; see GitHub link above)
+ 
+                       function zz(UU, pU) {
+                         const aU = null === pU ? new Map : Xz(pU),
+                           EU = dz(aU),
+                           cU = UU.sections.map((UU => UU.markdown.split("\n"))),
+                           XU = UU.sections.flatMap(((UU, XU) => "fixFirst" === UU.key || "tryNext" === UU.key ? qz(cU[XU], XU, "fixFirst" === UU.key, pU, aU, EU) : [])),
+                           dU = new Map;
+                         for (const nU of XU)
+                           for (const UU of nU.keys.keys()) {
+                             const pU = dU.get(UU);
+                             (void 0 === pU || lz(nU) < lz(pU)) && dU.set(UU, nU)
```

#### 1226. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18053-L18066` → after: `L19346-L19401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19346-L19401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19346-L19401) · [Before (L18053-L18066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18053-L18066)

```diff
-                         }(mm.slice(nm, gm)), {
-                           keys: ym,
-                           codeKeys: em
-                         } = DS(cm, Km, am, Xm, Om), Fm = XS(cm).some((mm => !Co.test(mm) && mm.split(Lo).some((mm => zo.test(mm) && 0 === DS(mm, "", am, Xm, Om).keys.size))));
-                         return {
-                           section: xm,
-                           start: nm,
-                           end: gm,
-                           isCard: Ym,
-                           hasCode: "" !== Km.trim(),
-                           hasQuote: new RegExp(No.source).test(cm),
-                           keys: ym,
-                           codeKeys: em,
-                           doesMore: Fm
+                         const HU = new Set(XU.filter((UU => !UU.isCard && !UU.doesMore && UU.keys.size > 0 && [...UU.keys].every((pU => {
+                             var EU, cU, XU;
+                             let [HU, sU] = pU;
+                             const hU = dU.get(HU),
+                               DU = HU.startsWith("constant:") && null !== (EU = null === (cU = aU.get(HU.slice(9))) || void 0 === cU ? void 0 : cU.value) && void 0 !== EU ? EU : null;
+                             return hU !== UU && (hU.hasCode || !UU.hasCode) && !Zz(sU, null !== (XU = hU.keys.get(HU)) && void 0 !== XU ? XU : null, DU)
+                           }))))),
+                           sU = [...HU].map((UU => ({
+                             kind: "duplicate",
+                             key: [...UU.keys.keys()].join(" "),
+                             markdown: cU[UU.section].slice(UU.start, UU.end).join("\n")
+                           }))),
+                           hU = xz(dU, XU.filter((UU => !HU.has(UU))), aU);
+                         if (0 === HU.size && 0 === hU.size) return {
+                           layout: UU,
+                           fixes: sU
+ ... (40 more added lines; see GitHub link above)
```

#### 1227. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18114-L18124` → after: `L19404-L19418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19404-L19418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19404-L19418) · [Before (L18114-L18124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18114-L18124)

```diff
-                       let Om = mm;
-                       const nm = [];
-                       for (const gm of Xm.sort(((mm, xm) => xm.at - mm.at))) nm.push({
-                         kind: "value",
-                         key: `constant:${xm}`,
-                         from: Om.slice(gm.at, gm.at + gm.length),
-                         to: gm.text
-                       }), Om = `${Om.slice(0,gm.at)}${gm.text}${Om.slice(gm.at+gm.length)}`;
-                       return {
-                         line: Om,
-                         fixes: nm
+                       const Bz = new Set(["laser", "lasers", "lava", "spike", "spikes", "trap", "traps", "fire", "flame", "flames", "beam", "beams", "saw", "saws", "blade", "blades", "hazard", "danger", "acid", "poison", "zap"]),
+                         uz = new Set(["ms", "millis", "time", "secs", "sec", "seconds", "duration", "ticks", "tick", "timeout", "fuse"]),
+                         Yz = new Set(["break", "rest", "intermission", "prep", "prepare", "preparation"]),
+                         Nz = new Set(["cooldown", "delay", "interval", "every", "between", "entre", "respawn"]),
+                         Lz = new Set(["chance", "prob", "probability", "probabilidad"]),
+                         Gz = new Set(["start", "starting", "initial"]),
+                         Sz = new Set(["coins", "coin", "gold", "money", "cash", "gems"]),
+                         iz = new Set(["hp", "health"]),
+                         jz = new Set(["boss", "mob", "mobs", "enemy", "enemies", "zombie", "zombies", "monster", "monsters"]),
+                         ez = new Set(["start", "starting", "default", "max", "base", "initial", "player", "players"]),
+                         Qz = new Set(["sell", "selling", "sale", "reward", "payout"]),
+                         tz = new Set(["max", "min", "limit", "cap"]);
+ 
+                       function Jz(UU, pU) {
+                         return UU.some((UU => pU.has(UU)))
```

#### 1228. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18128-L18135` → after: `L19421-L19429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19421-L19429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19421-L19429) · [Before (L18128-L18135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18128-L18135)

```diff
-                     function TS(mm, xm) {
-                       let Qm = !1;
-                       return mm.map(((mm, am) => {
-                         const Xm = eY.test(mm),
-                           Om = Qm || Xm;
-                         return Qm = Xm ? !Qm : Qm, Om ? mm : xm(mm, am)
-                       }))
-                     }
+                       function yz(UU) {
+                         const pU = UU.includes("on"),
+                           aU = UU.includes("off"),
+                           EU = UU.find((UU => Bz.has(UU)));
+                         return pU !== aU && void 0 !== EU && Jz(UU, uz) ? {
+                           isOn: pU,
+                           hazard: EU.replace(/s$/, "")
+                         } : null
+                       }
```

#### 1229. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18137-L18139` → after: `L19431-L19465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19431-L19465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19431-L19465) · [Before (L18137-L18139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18137-L18139)

```diff
-                     function rS(mm, xm, Qm) {
-                       return null !== mm && null !== xm && null !== Qm && mm > Qm !== xm > Qm
-                     }
+                       function kz(UU, pU, aU, EU) {
+                         const cU = `${(0,kd.j)(UU)}(?![\\w$])`;
+                         if (/^min_?players$/i.test(UU.split(".").pop())) return "minPlayers";
+                         if (!Jz(EU, tz) && new RegExp(`\\b\\w*(?:[Tt]ick|[Cc]ount|[Cc]ontador|[Tt]imer)\\w*\\s*>=?\\s*${cU}`).test(pU)) return "wait";
+                         if (new RegExp(`applyHealthChange\\([^,()]+,\\s*-\\s*${cU}\\s*,\\s*[\\w$.]*(?:owner|player|shooter|attacker|pid)\\b`, "i").test(pU)) return "playerDamage";
+                         if (Jz(EU, Lz) && null !== aU && aU > 0 && aU <= 1) return "often";
+                         if (Jz(EU, Gz) && Jz(EU, Sz)) return "start";
+                         if (Jz(EU, iz) && (iz.has(EU.at(-1)) || Jz(EU, ez))) {
+                           if (Jz((0, kd.D)(UU), jz)) return "enemyHealth";
+                           if (EU.every((UU => iz.has(UU) || ez.has(UU)))) return "health"
+                         }
+                         return EU.includes("damage") || EU.includes("dmg") ? "damage" : /^(?:cost|price)$/.test(EU.at(-1)) && !Jz(EU, Qz) ? "cost" : /^(?:need|needed|required)$/.test(EU[0]) || /^(?:needed|required)$/.test(EU.at(-1)) ? "need" : EU.includes("batch") || /_?(?:per|po … [truncated]
+                       }
+ 
+                       function oz(UU, pU) {
+                         switch (UU) {
+ ... (19 more added lines; see GitHub link above)
```

#### 1230. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18141-L18183` → after: `L19467-L19475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19467-L19475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19467-L19475) · [Before (L18141-L18183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18141-L18183)

```diff
-                     function dS(mm, xm) {
-                       const Qm = null === xm ? new Map : function(mm) {
-                           const xm = new Map,
-                             Qm = (0, ov.e)(mm.constants),
-                             am = new Map;
-                           for (const {
-                               name: Om
-                             }
-                             of mm.constants) {
-                             var Xm;
-                             am.set(Om, (null !== (Xm = am.get(Om)) && void 0 !== Xm ? Xm : 0) + 1)
-                           }
-                           for (const {
-                               name: Om,
-                               value: nm
-                             }
- ... (27 more removed lines; see GitHub link above)
+                       function gz(UU) {
+                         const pU = Bv(UU);
+                         if (null === UU || void 0 === UU || null === pU) return null;
+                         const aU = new Map,
+                           EU = (0, Tv.c)(UU.constants),
+                           cU = new Map;
+                         for (const DU of UU.constants) {
+                           var XU;
+                           cU.set(DU.name, (null !== (XU = cU.get(DU.name)) && void 0 !== XU ? XU : 0) + 1)
```

#### 1231. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18185-L18220` → after: `L19477-L19484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19477-L19484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19477-L19484) · [Before (L18185-L18220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18185-L18220)

```diff
-                       const gm = new Set(Om.filter((mm => !mm.isCard && !mm.doesMore && mm.keys.size > 0 && [...mm.keys].every((xm => {
-                           var am, Xm, Om;
-                           let [gm, Ym] = xm;
-                           const cm = nm.get(gm),
-                             Km = gm.startsWith("constant:") && null !== (am = null === (Xm = Qm.get(gm.slice(9))) || void 0 === Xm ? void 0 : Xm.value) && void 0 !== am ? am : null;
-                           return cm !== mm && (cm.hasCode || !mm.hasCode) && !rS(Ym, null !== (Om = cm.keys.get(gm)) && void 0 !== Om ? Om : null, Km)
-                         }))))),
-                         Ym = [...gm].map((mm => ({
-                           kind: "duplicate",
-                           key: [...mm.keys.keys()].join(" "),
-                           markdown: Xm[mm.section].slice(mm.start, mm.end).join("\n")
-                         }))),
-                         cm = function(mm, xm, Qm) {
-                           const am = new Map,
-                             Xm = [...xm].sort(((mm, xm) => ZS(mm) - ZS(xm)));
-                           for (const [em, Fm] of mm) {
- ... (20 more removed lines; see GitHub link above)
+                         for (const DU of UU.constants) {
+                           var dU, HU, sU, hU;
+                           if (cU.get(DU.name) > 1) continue;
+                           const UU = (0, Tv.y)(DU.value),
+                             XU = pU.get(DU.name),
+                             vU = (0, kd.z)(DU.name),
+                             AU = null !== (dU = DU.usedIn) && void 0 !== dU ? dU : "",
+                             nU = void 0 === XU ? null : null !== (HU = Ov(XU)) && void 0 !== HU ? HU : null;
```

#### 1232. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18222-L18225` → after: `L19486-L19555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19486-L19555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19486-L19555) · [Before (L18222-L18225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18222-L18225)

```diff
-                           for (const [Xm, Om] of cm) {
-                             const mm = `constant:${Xm}`,
-                               nm = SS(Qm, Xm, !0 === (null === xm || void 0 === xm ? void 0 : xm.codeKeys.has(mm)) ? xm.keys.get(mm) : Om, am);
-                             Qm = nm.line, Ym.push(...nm.fixes)
+                           if (null === MU && null !== UU && (MU = kz(DU.name, AU, UU, vU)), null === MU) continue;
+                           const KU = yz(vU);
+                           null === KU || "longer" !== MU && "wait" !== MU || (MU = KU.isOn ? "hazardOn" : "hazardOff");
+                           const VU = {
+                             name: DU.name,
+                             value: null !== (sU = null === XU || void 0 === XU ? void 0 : XU.value) && void 0 !== sU ? sU : UU,
+                             kind: MU,
+                             codeKind: null === KU ? nU : null,
+                             easier: oz(MU, vU),
+                             hazard: null !== (hU = null === KU || void 0 === KU ? void 0 : KU.hazard) && void 0 !== hU ? hU : null,
+                             usedIn: AU
+                           };
+                           aU.set(DU.name, VU);
+                           const bU = (0, Tv.F)(DU.name, EU);
+                           null === bU || aU.has(bU) || aU.set(bU, VU)
+                         }
+ ... (54 more added lines; see GitHub link above)
```

#### 1233. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18229-L18242` → after: `L19558-L19561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19558-L19561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19558-L19561) · [Before (L18229-L18242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18229-L18242)

```diff
-                         ym = TS(mm.summary.split("\n"), (mm => Km(mm))).join("\n"),
-                         em = mm.sections.flatMap(((mm, xm) => {
-                           if ("fixFirst" !== mm.key && "tryNext" !== mm.key) return [mm];
-                           const Qm = Om.filter((mm => mm.section === xm)),
-                             am = Qm.filter((mm => gm.has(mm)));
-                           if ("tryNext" === mm.key && Qm.length > 0 && am.length === Qm.length) return [];
-                           const nm = TS(Xm[xm], ((mm, xm) => {
-                               const am = Qm.find((mm => xm >= mm.start && xm < mm.end));
-                               return void 0 !== am && gm.has(am) ? mm : Km(mm, am)
-                             })),
-                             Ym = [];
-                           for (let Xm = 0; Xm < nm.length;) {
-                             const mm = am.find((mm => mm.start === Xm));
-                             void 0 !== mm ? (Xm = mm.end, Ym.length > 0 && "" === Ym[Ym.length - 1].trim() && Xm < nm.length && "" === nm[Xm].trim() && Xm++) : (Ym.push(nm[Xm]), Xm++)
+                         aB = {
+                           caughtSooner: {
+                             bigger: /\b(?:void|floor|lava(?: level)?|kill (?:zone|line|height))s? (?:\w+ ){0,2}higher\b|\bhigher (?:void|floor|safety net|kill)\b|\braises? the (?:void|floor|lava)\b/i,
+                             smaller: /\b(?:void|floor|lava(?: level)?|kill (?:zone|line|height))s? (?:\w+ ){0,2}(?:lower|deeper)\b|\b(?:lower|deeper) (?:void|floor)\b|\blowers? the (?:void|floor|lava)\b/i
```

#### 1234. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18258` → after: `L19564-L19572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19564-L19572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19564-L19572) · [Before (L18258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18258)

```diff
-                         fixes: Ym
+                         EB = /\b(?:not|no|never|nobody|none|nothing|without|cannot|dont|doesnt|wont|cant|anymore)\b|\b\w+n['\u2019]t\b|\bany longer\b/i;
+ 
+                       function cB(UU, pU) {
+                         const aU = (UU instanceof RegExp ? [UU] : UU).flatMap((UU => {
+                           var aU;
+                           const EU = UU instanceof RegExp ? UU.exec(pU) : null !== (aU = (0, od.e)(pU, UU[0], UU[1])[0]) && void 0 !== aU ? aU : null;
+                           return null === EU ? [] : [EU.index]
+                         }));
+                         return 0 === aU.length ? -1 : Math.min(...aU)
```

#### 1235. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18278-L18286` → after: `L19575-L19578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19575-L19578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19575-L19578) · [Before (L18278-L18286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18278-L18286)

```diff
-                     function iS(mm) {
-                       const xm = mm.includes("on"),
-                         Qm = mm.includes("off"),
-                         am = mm.find((mm => sS.has(mm)));
-                       return xm !== Qm && void 0 !== am && MS(mm, GS) ? {
-                         isOn: xm,
-                         hazard: am.replace(/s$/, "")
-                       } : null
-                     }
+                       function XB(UU, pU) {
+                         const aU = null === UU ? -1 : cB(UU, pU);
+                         return -1 !== aU && !EB.test(pU.slice(0, aU))
+                       }
```

#### 1236. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18288-L18300` → after: `L19580-L19587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19580-L19587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19580-L19587) · [Before (L18288-L18300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18288-L18300)

```diff
-                     function WS(mm, xm, Qm, am) {
-                       const Xm = `${(0,lO.h)(mm)}(?![\\w$])`;
-                       if (/^min_?players$/i.test(mm.split(".").pop())) return "minPlayers";
-                       if (!MS(am, lS) && new RegExp(`\\b\\w*(?:[Tt]ick|[Cc]ount|[Cc]ontador|[Tt]imer)\\w*\\s*>=?\\s*${Xm}`).test(xm)) return "wait";
-                       if (new RegExp(`applyHealthChange\\([^,()]+,\\s*-\\s*${Xm}\\s*,\\s*[\\w$.]*(?:owner|player|shooter|attacker|pid)\\b`, "i").test(xm)) return "playerDamage";
-                       if (MS(am, US) && null !== Qm && Qm > 0 && Qm <= 1) return "often";
-                       if (MS(am, NS) && MS(am, wS)) return "start";
-                       if (MS(am, IS) && (IS.has(am.at(-1)) || MS(am, BS))) {
-                         if (MS((0, lO.F)(mm), ES)) return "enemyHealth";
-                         if (am.every((mm => IS.has(mm) || BS.has(mm)))) return "health"
-                       }
-                       return am.includes("damage") || am.includes("dmg") ? "damage" : /^(?:cost|price)$/.test(am.at(-1)) && !MS(am, pS) ? "cost" : /^(?:need|needed|required)$/.test(am[0]) || /^(?:needed|required)$/.test(am.at(-1)) ? "need" : am.includes("batch") || /_?(?:per|por) … [truncated]
-                     }
+                       function dB(UU, pU) {
+                         const aU = pU.some((pU => XB(UU.bigger, pU))),
+                           EU = pU.some((pU => XB(UU.smaller, pU)));
+                         return aU && EU ? "both" : aU ? "bigger" : EU ? "smaller" : null
+                       }
+                       const HB = /^\s*[*_]*(?:this|that|it|doing this)\b(?: (?:change|tweak|small \w+))?\s+(?:makes?|will|should|gives?|helps?|lets?|means|reduces?|keeps?|cuts?|stops?|prevents?)\b/i,
+                         sB = /(?:^|[,;(]|\s[\u2014\u2013-])\s*(?:because|since|as|after|when|whenever|while|once|if|until)\b[^,;)]*?(?=[,;)]|\s(?:so|making|which)\b|$)|\b(?:because|since)\b[^,;)]*?(?=[,;)]|\s(?:so|making|which)\b|$)/gi,
+                         hB = /\b(?:so|to|making|makes?|which|by|for|letting|giving|helping|and (?:make|give|let|help|keep)s?)\b/i;
```

#### 1237. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18302-L18320` → after: `L19589-L19590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19589-L19590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19589-L19590) · [Before (L18302-L18320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18302-L18320)

```diff
-                     function jS(mm, xm) {
-                       switch (mm) {
-                         case "caughtSooner":
-                         case "hazardOn":
-                         case "cost":
-                         case "need":
-                         case "enemyHealth":
-                           return "smaller";
-                         case "caughtLater":
-                         case "hazardOff":
-                         case "start":
-                         case "health":
-                         case "playerDamage":
-                           return "bigger";
-                         case "longer":
-                         case "wait":
- ... (3 more removed lines; see GitHub link above)
+                       function DB(UU) {
+                         return UU.replace(sB, " ")
```

#### 1238. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18322-L18374` → after: `L19592-L19602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19592-L19602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19592-L19602) · [Before (L18322-L18374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18322-L18374)

```diff
-                     }
-                     const qS = (0, MO.g)(/\b(?:boss(?:es)?|enem(?:y|ies)|mobs?|zombies?|monsters?) (?:\w+ ){0,2}$/i),
-                       zS = (0, MO.g)(/(?:enem(?:y|ies)|mobs?|zombies?|monsters?|bosses?|waves?) $/i),
-                       LS = [/\beasier\b(?! to (?:destroy|break|lose|die))|\bless (?:punishing|frustrating|deadly|harsh|stressful|brutal|hard|difficult|unforgiving)\b|\bforgiving\b|\bfairer\b|\bsafer\b|\bfriendlier\b|\bharder to (?:lose|die|fall|fail)\b|\bfewer (?:\w+ )?deaths\b|\ … [truncated]
-                         [/\b(?:more|extra|bigger|larger|wider|longer) (?:\w+ )?(?:time|room|margin|safety net|breathing room|window)\b(?! to see)/i, (0, MO.g)(/\b(?:on|active) (?:for )?$/i)]
-                       ],
-                       CS = /\b(?:make|makes|making|feel|feels|is|gets?|becomes?) (?:(?:(?:\w+ ){0,3}(?!hits? )\w+ )?harder|(?:\w+ ){0,4}?(?:more (?:challenging|difficult|tense|punishing|deadly)|deadlier|less forgiving))\b(?! (?:to (?:destroy|kill|break|beat|farm|lose|die|fall|fai … [truncated]
-                       RS = {
-                         hazardOn: {
-                           bigger: /\b(?:on|active) (?:for )?longer\b/i,
-                           smaller: /\b(?:on|active) (?:for )?(?:less|a shorter) (?:time|while)\b|\bturns? off (?:faster|sooner|quicker)\b|\b(?:danger(?:ous)?|active) (?:phase|time) ends\b/i
-                         },
-                         hazardOff: {
-                           bigger: /\boff (?:for )?longer\b/i,
-                           smaller: /\boff (?:for )?(?:less|a shorter) (?:time|while)\b/i
-                         },
- ... (37 more removed lines; see GitHub link above)
+ 
+                       function vB(UU, pU, aU, EU) {
+                         const cU = Math.min((0, kd.N)(UU, pU.end), EU),
+                           XU = DB(UU.slice(pU.end, cU)),
+                           dU = XU.search(hB),
+                           HU = -1 === dU ? "" : XU.slice(dU),
+                           sU = [HU];
+                         let hU = cU;
+                         if (cU < EU && HB.test(UU.slice(cU))) {
+                           const pU = cU + /^\s*/.exec(UU.slice(cU))[0].length;
+                           hU = Math.min((0, kd.N)(UU, pU), EU), sU.push(DB(UU.slice(pU, hU)))
```

#### 1239. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18376-L18380` → after: `L19604-L19610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19604-L19610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19604-L19610) · [Before (L18376-L18380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18376-L18380)

```diff
-                       },
-                       HS = {
-                         caughtSooner: {
-                           bigger: /\b(?:void|floor|lava(?: level)?|kill (?:zone|line|height))s? (?:\w+ ){0,2}higher\b|\bhigher (?:void|floor|safety net|kill)\b|\braises? the (?:void|floor|lava)\b/i,
-                           smaller: /\b(?:void|floor|lava(?: level)?|kill (?:zone|line|height))s? (?:\w+ ){0,2}(?:lower|deeper)\b|\b(?:lower|deeper) (?:void|floor)\b|\blowers? the (?:void|floor|lava)\b/i
+                         const DU = Math.max(aU, UU.slice(0, pU.start).search(/[^.!?\n]*$/)),
+                           vU = UU.slice(DU, pU.start),
+                           AU = /^(.*)\bby\s+\w+ing\s+(?:the\s+)?[`*_]*$/i.exec(vU);
+                         return null !== AU && sU.push(DB(AU[1])), {
+                           clauses: sU.filter((UU => "" !== UU.trim())),
+                           after: HU,
+                           whole: `${null===AU?"":AU[1]} ${UU.slice(pU.end,hU)}`
```

#### 1240. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18382-L18410` → after: `L19612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19612) · [Before (L18382-L18410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18382-L18410)

```diff
-                       },
-                       mT = /\b(?:not|no|never|nobody|none|nothing|without|cannot|dont|doesnt|wont|cant|anymore)\b|\b\w+n['\u2019]t\b|\bany longer\b/i;
- 
-                     function xT(mm, xm) {
-                       const Qm = (mm instanceof RegExp ? [mm] : mm).flatMap((mm => {
-                         var Qm;
-                         const am = mm instanceof RegExp ? mm.exec(xm) : null !== (Qm = (0, MO.e)(xm, mm[0], mm[1])[0]) && void 0 !== Qm ? Qm : null;
-                         return null === am ? [] : [am.index]
-                       }));
-                       return 0 === Qm.length ? -1 : Math.min(...Qm)
-                     }
- 
-                     function QT(mm, xm) {
-                       const Qm = null === mm ? -1 : xT(mm, xm);
-                       return -1 !== Qm && !mT.test(xm.slice(0, Qm))
-                     }
- ... (13 more removed lines; see GitHub link above)
+                       }
```

#### 1241. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18412-L18415` → after: `L19614-L19617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19614-L19617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19614-L19617) · [Before (L18412-L18415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18412-L18415)

```diff
-                     function YT(mm) {
-                       const xm = new Set(mm.filter((mm => null !== mm)));
-                       return 0 === xm.size ? null : xm.size > 1 ? "both" : [...xm][0]
-                     }
+                       function AB(UU) {
+                         const pU = new Set(UU.filter((UU => null !== UU)));
+                         return 0 === pU.size ? null : pU.size > 1 ? "both" : [...pU][0]
+                       }
```

#### 1242. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18417-L18475` → after: `L19619-L19658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19619-L19658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19619-L19658) · [Before (L18417-L18475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18417-L18475)

```diff
-                     function vT(mm, xm) {
-                       const Qm = Mv(mm, xm);
-                       return Qm.flatMap(((xm, am) => {
-                         var Xm, Om, nm, gm;
-                         const {
-                           constant: Ym
-                         } = xm, cm = xm.to > xm.from ? "bigger" : "smaller", Km = null !== (Xm = null === (Om = Qm[am + 1]) || void 0 === Om ? void 0 : Om.start) && void 0 !== Xm ? Xm : mm.length, ym = null !== (nm = null === (gm = Qm[am - 1]) || void 0 === gm ? void 0 : gm.end)  … [truncated]
-                           clauses: em,
-                           after: Fm,
-                           whole: bm
-                         } = function(mm, xm, Qm, am) {
-                           const Xm = Math.min((0, lO.P)(mm, xm.end), am),
-                             Om = gT(mm.slice(xm.end, Xm)),
-                             nm = Om.search(nT),
-                             gm = -1 === nm ? "" : Om.slice(nm),
-                             Ym = [gm];
- ... (43 more removed lines; see GitHub link above)
+                       function nB(UU, pU) {
+                         const aU = Gv(UU, pU);
+                         return aU.flatMap(((pU, EU) => {
+                           var cU, XU, dU, HU;
+                           const {
+                             constant: sU
+                           } = pU, hU = pU.to > pU.from ? "bigger" : "smaller", DU = null !== (cU = null === (XU = aU[EU + 1]) || void 0 === XU ? void 0 : XU.start) && void 0 !== cU ? cU : UU.length, vU = null !== (dU = null === (HU = aU[EU - 1]) || void 0 === HU ? void 0 : HU.end … [truncated]
+                             clauses: AU,
+                             after: nU,
+                             whole: MU
+                           } = vB(UU, pU, vU, DU), KU = null === sU.codeKind || EB.test(nU) ? null : wv(sU.codeKind, nU), VU = pB[sU.kind], bU = null === sU.easier ? null : dB({
+                             bigger: Oz,
+                             smaller: UB
+                           }, AU), CU = "bigger" === sU.easier ? "smaller" : "bigger", rU = AB([KU, void 0 === VU ? null : dB(VU, AU), null === bU || "both" === bU ? bU : "bigger" === bU ? sU.easier : CU]);
+                           if (null === rU) return [];
+                           const TU = aB[sU.kind],
+ ... (24 more added lines; see GitHub link above)
```

#### 1243. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18477-L18503` → after: `L19660-L19686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19660-L19686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19660-L19686) · [Before (L18477-L18503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18477-L18503)

```diff
-                     function cT(mm, xm, Qm) {
-                       var am;
-                       if (null !== mm.codeKind) return ac(mm.codeKind, xm, Qm, mm.usedIn);
-                       const Xm = "bigger" === Qm,
-                         Om = Xm ? "more" : "less",
-                         nm = `the ${null!==(am=mm.hazard)&&void 0!==am?am:"hazard"}`,
-                         gm = {
-                           caughtSooner: "catches players " + (Xm ? "sooner" : "later"),
-                           caughtLater: "catches players " + (Xm ? "later" : "sooner"),
-                           hazardOn: Xm ? `keeps ${nm} on longer` : `turns ${nm} off sooner`,
-                           hazardOff: Xm ? `keeps ${nm} off longer` : `brings ${nm} back sooner`,
-                           longer: null === mm.easier ? "makes it " + (Xm ? "last longer" : "end sooner") : "makes the break " + (Xm ? "longer" : "shorter"),
-                           wait: null === mm.easier ? "makes the wait " + (Xm ? "longer" : "shorter") : "makes the break " + (Xm ? "longer" : "shorter"),
-                           often: `makes it happen ${Om} often`,
-                           cost: `costs ${Om}`,
-                           need: `means players need ${Om}`,
- ... (11 more removed lines; see GitHub link above)
+                       function MB(UU, pU, aU) {
+                         var EU;
+                         if (null !== UU.codeKind) return pA(UU.codeKind, pU, aU, UU.usedIn);
+                         const cU = "bigger" === aU,
+                           XU = cU ? "more" : "less",
+                           dU = `the ${null!==(EU=UU.hazard)&&void 0!==EU?EU:"hazard"}`,
+                           HU = {
+                             caughtSooner: "catches players " + (cU ? "sooner" : "later"),
+                             caughtLater: "catches players " + (cU ? "later" : "sooner"),
+                             hazardOn: cU ? `keeps ${dU} on longer` : `turns ${dU} off sooner`,
+                             hazardOff: cU ? `keeps ${dU} off longer` : `brings ${dU} back sooner`,
+                             longer: null === UU.easier ? "makes it " + (cU ? "last longer" : "end sooner") : "makes the break " + (cU ? "longer" : "shorter"),
+                             wait: null === UU.easier ? "makes the wait " + (cU ? "longer" : "shorter") : "makes the break " + (cU ? "longer" : "shorter"),
+                             often: `makes it happen ${XU} often`,
+                             cost: `costs ${XU}`,
+                             need: `means players need ${XU}`,
+ ... (11 more added lines; see GitHub link above)
```

#### 1244. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18505-L18507` → after: `L19688-L19690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19688-L19690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19688-L19690) · [Before (L18505-L18507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18505-L18507)

```diff
-                     function yT(mm) {
-                       return -1 === mm.replace(/\s*\[\[[^\]\n]*\]\]/g, "").search(/[.!?](?=\s+\S)/)
-                     }
+                       function VB(UU) {
+                         return -1 === UU.replace(/\s*\[\[[^\]\n]*\]\]/g, "").search(/[.!?](?=\s+\S)/)
+                       }
```

#### 1245. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18509-L18515` → after: `L19692-L19698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19692-L19698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19692-L19698) · [Before (L18509-L18515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18509-L18515)

```diff
-                     function eT(mm, xm, Qm) {
-                       var am;
-                       if (Qm.includes("%")) return 100;
-                       if (mm <= 1) return 1;
-                       const Xm = null === (am = /Math\.random\(\)\s*\*\s*(\d+(?:\.\d+)?)\b/.exec(xm)) || void 0 === am ? void 0 : am[1];
-                       return void 0 === Xm ? null : Number(Xm)
-                     }
+                       function bB(UU, pU, aU) {
+                         var EU;
+                         if (aU.includes("%")) return 100;
+                         if (UU <= 1) return 1;
+                         const cU = null === (EU = /Math\.random\(\)\s*\*\s*(\d+(?:\.\d+)?)\b/.exec(pU)) || void 0 === EU ? void 0 : EU[1];
+                         return void 0 === cU ? null : Number(cU)
+                       }
```

#### 1246. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18517-L18547` → after: `L19700-L19706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19700-L19706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19700-L19706) · [Before (L18517-L18547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18517-L18547)

```diff
-                     function FT(mm, xm) {
-                       if (null === xm || 0 === xm.size) return {
-                         markdown: mm,
-                         turned: [],
-                         dropped: 0
-                       };
-                       const Qm = mm => {
-                           let {
-                             verdict: xm,
-                             isTurnable: Qm
-                           } = mm;
-                           return "backwards" === xm && Qm
-                         },
-                         am = new Set(mm.split("\n").flatMap((mm => vT(mm, xm).flatMap((mm => Qm(mm) ? [mm.change.constant.name] : [])))));
-                       let Xm = mm;
-                       const Om = [];
- ... (15 more removed lines; see GitHub link above)
+                       function CB(UU, pU) {
+                         if (null === pU || 0 === pU.size) return {
+                           markdown: UU,
+                           turned: [],
+                           dropped: 0
+                         };
+                         const aU = UU => {
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18549-L18550` → after: `L19708-L19709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19708-L19709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19708-L19709) · [Before (L18549-L18550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18549-L18550)

```diff
-                               change: xm,
-                               verdict: Qm
+                               verdict: pU,
+                               isTurnable: aU
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18552-L18560` → after: `L19711-L19758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19711-L19758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19711-L19758) · [Before (L18552-L18560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18552-L18560)

```diff
-                             return xm.constant.name !== Ym || "fits" === Qm
-                           }))))) {
-                           const Qm = Xm.split("\n"),
-                             am = nm.markdown.split("\n").flatMap(((mm, am) => mm === Qm[am] ? [] : Mv(mm, xm).flatMap((xm => xm.constant.name === Ym && xm.to === gm.turned ? [VT(bT(mm, xm))] : []))));
-                           Xm = nm.markdown, Om.push({
-                             ...gm,
-                             goal: mm,
-                             sentences: am
-                           })
+                             return "backwards" === pU && aU
+                           },
+                           EU = new Set(UU.split("\n").flatMap((UU => nB(UU, pU).flatMap((UU => aU(UU) ? [UU.change.constant.name] : [])))));
+                         let cU = UU;
+                         const XU = [];
+                         for (const sU of EU) {
+                           const UU = [...pU.values()].find((UU => UU.name === sU)),
+                             EU = "caughtSooner" !== UU.kind && "caughtLater" !== UU.kind,
+                             dU = PA(cU, pU, (cU => nB(cU, pU).flatMap((pU => {
+                               const {
+                                 change: XU
+                               } = pU;
+                               return aU(pU) && XU.constant.name === sU ? [{
+                                 change: XU,
+                                 max: "often" === UU.kind ? bB(XU.from, UU.usedIn, cU.slice(XU.start, XU.end)) : null,
+                                 isPositive: EU
+ ... (32 more added lines; see GitHub link above)
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18563-L18577` → after: `L19761-L19792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19761-L19792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19761-L19792) · [Before (L18563-L18577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18563-L18577)

```diff
-                       const {
-                         lines: nm,
-                         dropped: gm
-                       } = function(mm, xm) {
-                         const Qm = function(mm) {
-                             let xm = !1,
-                               Qm = !1;
-                             return mm.map((mm => {
-                               const am = eY.test(mm),
-                                 Xm = xm || am ? null : KY(mm);
-                               null === Xm || !gY(Xm.text) && Xm.isBold && null === DY(Xm.text) || (Qm = gY(Xm.text));
-                               const Om = xm || am || Qm;
-                               return xm = am ? !xm : xm, Om
-                             }))
-                           }(mm),
+ 
+                       function rB(UU, pU) {
+                         return UU.slice(UU.slice(0, pU.start).search(/[^.!?\n]*$/), (0, kd.N)(UU, pU.end))
+                       }
+ 
+                       function TB(UU) {
+                         var pU;
+                         return new Set(null !== (pU = UU.toLowerCase().match(/[a-z]{4,}/g)) && void 0 !== pU ? pU : [])
+                       }
+ 
+                       function fB(UU, pU) {
+                         const aU = TB(pU);
+                         return UU.sentences.some((UU => {
+                           const pU = [...UU].filter((UU => aU.has(UU)));
+                           return UU.size > 0 && pU.length >= .7 * UU.size
+                         }))
+ ... (16 more added lines; see GitHub link above)
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18621-L18622` → after: `L19836-L20242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19836-L20242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L19836-L20242) · [Before (L18621-L18622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18621-L18622)

```diff
-                         const Ym = [];
-                         for (let Km = 0; Km < mm.length; Km++) {
+                         const sU = [];
+                         for (let DU = 0; DU < UU.length; DU++) {
+                           var hU;
+                           const pU = UU[DU];
+                           if (EU.has(DU)) EU.has(DU + 1) || "" !== (null === (hU = UU[DU + 1]) || void 0 === hU ? void 0 : hU.trim()) || 0 !== sU.length && "" !== sU.at(-1).trim() || DU++;
+                           else {
+                             const UU = dU.get(DU);
+                             sU.push(void 0 === UU ? pU : pU.replace(/^\d+/, String(UU)))
+                           }
+                         }
+                         return {
+                           lines: sU,
+                           dropped: HU
+                         }
+                       }
+ 
+ ... (391 more added lines; see GitHub link above)
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18624-L18628` → after: `L20244-L20286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20244-L20286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20244-L20286) · [Before (L18624-L18628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18624-L18628)

```diff
-                           const xm = mm[Km];
-                           if (am.has(Km)) am.has(Km + 1) || "" !== (null === (cm = mm[Km + 1]) || void 0 === cm ? void 0 : cm.trim()) || 0 !== Ym.length && "" !== Ym.at(-1).trim() || Km++;
-                           else {
-                             const mm = nm.get(Km);
-                             Ym.push(void 0 === mm ? xm : xm.replace(/^\d+/, String(mm)))
+                           return null !== (pU = UU[1]) && void 0 !== pU ? pU : UU[2]
+                         }));
+                         const cU = Su(aU);
+                         if (0 === EU.length && 0 === cU.length) return !1;
+                         const XU = pU.toLowerCase();
+                         return EU.every((UU => pU.includes(UU) || XU.includes(`"${UU.toLowerCase()}"`))) && cU.every((UU => XU.includes(`"${UU}"`) || XU.includes(`'${UU}'`)))
+                       }
+ 
+                       function ju(UU, pU) {
+                         return Nu.test(UU.text) && Lu.test(UU.text) && !iu(UU, pU)
+                       }
+ 
+                       function eu(UU, pU) {
+                         const aU = UU.trimEnd();
+                         return `${Gu.test(aU)?aU:`${aU}.`} ${pU.trimStart()}`
+                       }
+ ... (27 more added lines; see GitHub link above)
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18632-L18633` → after: `L20316-L20321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20316-L20321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20316-L20321) · [Before (L18632-L18633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18632-L18633)

```diff
-                           lines: Ym,
-                           dropped: gm
+                           nextChange: {
+                             ...UU,
+                             blocks: EU,
+                             steps: UU.steps.slice(0, -1)
+                           },
+                           check: aU
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18646` → after: `L20324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20324) · [Before (L18646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18646)

```diff
-                     }
+                       const Ju = /\b(checkpoint|wave|level|stage|round|floor|room|zone|island|phase|lap|chapter)s?\s*#?(\d+)\b/gi;
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18648-L18650` → after: `L20326-L20331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20326-L20331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20326-L20331) · [Before (L18648-L18650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18648-L18650)

```diff
-                     function bT(mm, xm) {
-                       return mm.slice(mm.slice(0, xm.start).search(/[^.!?\n]*$/), (0, lO.P)(mm, xm.end))
-                     }
+                       function yu(UU) {
+                         return [...UU.matchAll(Ju)].map((UU => ({
+                           word: UU[1].toLowerCase(),
+                           at: Number(UU[2])
+                         })))
+                       }
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18652-L18655` → after: `L20333-L20359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20333-L20359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20333-L20359) · [Before (L18652-L18655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18652-L18655)

```diff
-                     function VT(mm) {
-                       var xm;
-                       return new Set(null !== (xm = mm.toLowerCase().match(/[a-z]{4,}/g)) && void 0 !== xm ? xm : [])
-                     }
+                       function ku(UU, pU) {
+                         const {
+                           first: aU,
+                           rest: EU
+                         } = xu(pU), cU = aU[0], XU = "list" === (null === cU || void 0 === cU ? void 0 : cU.kind) && 1 === cU.items.length && 0 === cU.items[0].children.length ? cU.items[0].text : "paragraph" === (null === cU || void 0 === cU ? void 0 : cU.kind) ? cU.text : null;
+                         if (null === XU || "" === XU.trim()) return null;
+                         const dU = yu(BC(UU)),
+                           HU = yu(XU),
+                           sU = (UU, pU) => dU.some((aU => aU.word === UU.word && aU.at + pU === UU.at));
+                         if (0 === HU.length || !sU(HU[0], 0)) return null;
+                         return HU.every((UU => sU(UU, 0) || sU(UU, 1))) ? {
+                           idea: XU,
+                           rest: EU
+                         } : null
+                       }
+                       const ou = 15,
+ ... (11 more added lines; see GitHub link above)
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18657-L18664` → after: `L20361-L20374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20361-L20374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20361-L20374) · [Before (L18657-L18664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18657-L18664)

```diff
-                     function DT(mm, xm) {
-                       const Qm = VT(xm);
-                       return mm.sentences.some((mm => {
-                         const xm = [...mm].filter((mm => Qm.has(mm)));
-                         return mm.size > 0 && xm.length >= .7 * mm.size
-                       }))
-                     }
-                     const uT = 30;
+                       function HY(UU) {
+                         return [...UU.matchAll(mu)].map((UU => {
+                           const pU = Number(UU[1]),
+                             aU = Number(UU[3]);
+                           return {
+                             x: pU,
+                             z: aU,
+                             xEnd: void 0 === UU[2] ? pU : Number(UU[2]),
+                             zEnd: void 0 === UU[4] ? aU : Number(UU[4]),
+                             start: UU.index,
+                             end: UU.index + UU[0].length
+                           }
+                         }))
+                       }
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18666-L18691` → after: `L20376-L20377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20376-L20377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20376-L20377) · [Before (L18666-L18691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18666-L18691)

```diff
-                     function PT(mm, xm, Qm) {
-                       var am;
-                       const {
-                         measure: Xm
-                       } = mm;
-                       if (null === Qm || Qm <= 0 || "flowStep" !== Xm.kind && "progressStep" !== Xm.kind) return null;
-                       const Om = "flowStep" === Xm.kind ? xm.flowSteps : xm.progressSteps,
-                         nm = Om.find((mm => mm.from === Xm.from && mm.to === Xm.to));
-                       if (void 0 === nm) return null;
-                       const gm = Math.max(...Om.filter((mm => mm.group === nm.group)).map((mm => mm.fromPlayers))),
-                         Ym = "progressStep" === Xm.kind,
-                         cm = gm > 0 && (Ym || gm > Qm) ? Math.min(1, Qm / gm) : 1,
-                         Km = nm.fromPlayers * cm,
-                         ym = null !== (am = mm.goal) && void 0 !== am ? am : mm.helped,
-                         em = Km * (ym - mm.now) / 100;
-                       return Km < uT || em < 1 ? null : {
- ... (10 more removed lines; see GitHub link above)
+                       function sY(UU, pU) {
+                         return pU.spots.find((pU => aT(UU.x, UU.z, pU) && aT(UU.xEnd, UU.zEnd, pU)))
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18695-L18698` → after: `L20380-L20390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20380-L20390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20380-L20390) · [Before (L18695-L18698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18695-L18698)

```diff
-                     function tT(mm) {
-                       return (mm < 100 ? Math.round(mm) : Number(mm.toPrecision(2))).toLocaleString("en-US")
-                     }
-                     const JT = 3;
+                       function hY(UU, pU) {
+                         const aU = new Set(UU.toLowerCase().split(/[^a-z\d]+/).filter((UU => UU.length >= 3)).map(Jr).filter((UU => !XY.has(UU))));
+                         const EU = pU.map((UU => {
+                           const pU = new Set(UU.words.filter((UU => UU.length >= 3 && !XY.has(UU) && aU.has(UU))));
+                           return {
+                             layer: UU,
+                             score: pU.size
+                           }
+                         })).filter((UU => UU.score > 0)).sort(((UU, pU) => pU.score - UU.score));
+                         return 0 === EU.length || EU.length > 1 && EU[1].score === EU[0].score ? null : EU[0].layer
+                       }
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18700-L18704` → after: `L20392-L20400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20392-L20400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20392-L20400) · [Before (L18700-L18704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18700-L18704)

```diff
-                     function AT(mm) {
-                       const xm = mm.lastIndexOf(": ");
-                       return xm <= 0 ? null : {
-                         type: mm.slice(0, xm),
-                         value: mm.slice(xm + 2)
+                       function DY(UU) {
+                         const pU = UU.indexOf(": ");
+                         return -1 === pU ? {
+                           eventType: UU,
+                           eventValue: null
+                         } : {
+                           eventType: UU.slice(0, pU),
+                           eventValue: UU.slice(pU + 2)
+                         }
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18708-L18712` → after: `L20403-L20427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20403-L20427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20403-L20427) · [Before (L18708-L18712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18708-L18712)

```diff
-                     function ZT(mm, xm) {
-                       const Qm = mm.replace(/`[^`\n]*`/g, " "),
-                         am = (0, lO.h)(xm).replace(/([a-z]) (?=\d)/i, "$1s? ").replace(/ /g, "\\s+");
-                       return new RegExp(`(?:^|[^\\w-])${am}(?![\\w-]|\\.\\d)`, "i").test(Qm)
-                     }
+                       function vY(UU, pU) {
+                         const aU = [...UU.matchAll(dY)],
+                           EU = UU => UU.replace(dY, "");
+                         return aU.flatMap((aU => {
+                           const cU = ka(aU[1]);
+                           if (null === cU) return [];
+                           if (!hH.has(cU.key)) return [{
+                             key: cU.key,
+                             selection: null
+                           }];
+                           const XU = EU(UU.slice(0, aU.index)),
+                             dU = EU(UU.slice(aU.index + aU[0].length)),
+                             HU = lH(XU, dU, pU.digest, pU.loggedValues);
+                           if ("heatmap" !== cU.key) return [{
+                             key: cU.key,
+                             selection: HU
+ ... (9 more added lines; see GitHub link above)
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18714-L18716` → after: `L20429-L20431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20429-L20431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20429-L20431) · [Before (L18714-L18716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18714-L18716)

```diff
-                     function kT(mm, xm) {
-                       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-                       const am = mm.isCode ? function(mm, xm, Qm) {
+                       function nY(UU, pU) {
+                         var aU, EU;
+                         const cU = new Set([...UU.matchAll(AY)].map((UU => {
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18718-L18748` → after: `L20433-L20447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20433-L20447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20433-L20447) · [Before (L18718-L18748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18718-L18748)

```diff
-                           const Xm = AT(mm),
-                             Om = AT(xm);
-                           if (null === Xm || null === Om || Xm.type !== Om.type) return null;
-                           const nm = mm => /[a-z]/i.test(mm) && /\s\d+$/.test(mm);
-                           return null !== (am = (/^-?\d+$/.test(Xm.value) && /^-?\d+$/.test(Om.value) ? (0, lO.F)(Xm.type).filter((mm => mm.length >= JT && !/\d/.test(mm))).map((mm => ({
-                             from: `${mm} ${Xm.value}`,
-                             to: `${mm} ${Om.value}`
-                           }))) : nm(Xm.value) && nm(Om.value) ? [{
-                             from: Xm.value,
-                             to: Om.value
-                           }] : []).find((mm => ZT(Qm, mm.from) || ZT(Qm, mm.to)))) && void 0 !== am ? am : null
-                         }(mm.from, mm.to, Qm) : null,
-                         Xm = (xm, Qm) => void 0 !== Qm ? Qm : mm.isCode ? {
-                           code: xm
-                         } : xm,
-                         Om = mm.isEstimate ? `${xm("about")} ${tT(mm.weekly)}` : Math.round(mm.weekly).toLocaleString("en-US"),
- ... (15 more removed lines; see GitHub link above)
+                           return JSON.stringify([UU[1], null !== (pU = UU[2]) && void 0 !== pU ? pU : null])
+                         })));
+                         if (1 !== cU.size) return null;
+                         const [XU, dU] = JSON.parse([...cU][0]), {
+                           eventType: HU,
+                           eventValue: sU
+                         } = DY(XU), hU = (null !== (aU = pU.heatmapEvents) && void 0 !== aU ? aU : []).filter((UU => UU.eventTypes.includes(HU) && (null === dU || UU.gameCategory === dU)));
+                         if (1 !== hU.length) return null;
+                         const DU = {
+                           gameCategory: hU[0].gameCategory,
+                           eventType: HU,
+                           eventValue: sU
+                         };
+                         return null === sU || (null === (EU = sH(DU, pU.loggedValues)) || void 0 === EU ? void 0 : EU.eventValue) === sU ? DU : null
+                       }
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18750-L18753` → after: `L20449-L20451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20449-L20451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20449-L20451) · [Before (L18750-L18753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18750-L18753)

```diff
-                     function dT() {
-                       const mm = Lg.f.getItem(oT);
-                       return "object" === typeof mm && null !== mm ? mm : {}
-                     }
+                       function MY(UU, pU) {
+                         return JSON.stringify(UU) === JSON.stringify(pU)
+                       }
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18755-L18760` → after: `L20453-L20455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20453-L20455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20453-L20455) · [Before (L18755-L18760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18755-L18760)

```diff
-                     function sT(mm) {
-                       return function(mm, xm) {
-                         const Qm = mm[xm];
-                         return rT(Qm) ? Qm.steps : []
-                       }(dT(), mm)
-                     }
+                       function KY(UU) {
+                         return UU.replace(mu, " ").replace(/`[^`\n]*`/g, " ").replace(dY, " ")
+                       }
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18762-L18789` → after: `L20457-L20470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20457-L20470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20457-L20470) · [Before (L18762-L18789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18762-L18789)

```diff
-                     function GT(mm, xm) {
-                       Lg.f.setItem(oT, function(mm, xm, Qm, am) {
-                         const Xm = Object.entries(mm).filter((mm => {
-                             let [Qm, am] = mm;
-                             return Qm !== xm && rT(am)
-                           })),
-                           Om = [...new Set(Qm)].sort(((mm, xm) => mm - xm));
-                         return Xm.push([xm, {
-                           steps: Om,
-                           savedAt: am
-                         }]), Xm.sort(((mm, xm) => {
-                           let [, Qm] = mm, [, am] = xm;
-                           return am.savedAt - Qm.savedAt
-                         })), Object.fromEntries(Xm.slice(0, ST))
-                       }(dT(), mm, xm, Date.now()))
-                     }
- ... (12 more removed lines; see GitHub link above)
+                       function VY(UU, pU, aU) {
+                         const EU = pU.filter((UU => null !== UU.event && !UU.isLoggingOnly && !UU.isDeath));
+                         if (0 === EU.length || null === aU.digest) return {
+                           markdown: UU,
+                           repairs: []
+                         };
+                         const cU = new Set(pU.map((UU => UU.category))).size > 1,
+                           XU = [],
+                           dU = ar(UU, (UU => bY(UU, EU, cU, aU, XU)));
+                         return {
+                           markdown: 0 === XU.length ? UU : dU,
+                           repairs: XU
+                         }
+                       }
```

#### 1266. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18791-L18793` → after: `L20472-L20510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20472-L20510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20472-L20510) · [Before (L18791-L18793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18791-L18793)

```diff
-                     function lT(mm) {
-                       return ` ${mm.toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim()} `
-                     }
+                       function bY(UU, pU, aU, EU, cU) {
+                         if (!/\bx\s*[:=]?\s*-?\d/i.test(UU)) return UU;
+                         const XU = [...UU.matchAll(/`[^`\n]*`/g), ...UU.matchAll(EY)].map((UU => [UU.index, UU.index + UU[0].length])),
+                           dU = [];
+                         for (const {
+                             sentence: hU,
+                             start: DU
+                           }
+                           of DT(UU)) {
+                           if (cY.test(KY(hU))) continue;
+                           const UU = HY(hU);
+                           for (const EU of UU) {
+                             const cU = DU + EU.start;
+                             if (XU.some((UU => {
+                                 let [pU, aU] = UU;
+                                 return cU >= pU && cU < aU
+ ... (23 more added lines; see GitHub link above)
```

#### 1267. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18795-L18801` → after: `L20512-L20567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20512-L20567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20512-L20567) · [Before (L18795-L18801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18795-L18801)

```diff
-                     function MT(mm) {
-                       return [...mm.matchAll(wT)].flatMap((mm => {
-                         var xm, Qm, am;
-                         const Xm = lT((null !== (xm = null !== (Qm = null !== (am = mm[1]) && void 0 !== am ? am : mm[2]) && void 0 !== Qm ? Qm : mm[3]) && void 0 !== xm ? xm : "").replace(/\$\{[^}]*\}/g, " ")).trim().split(" ").slice(0, IT).join(" ");
-                         return /\p{L}{2}/u.test(Xm) && Xm.length >= ET ? [` ${Xm} `] : []
-                       }))
-                     }
+                       function CY(UU, pU, aU, EU, cU) {
+                         var XU, dU, HU, sU;
+                         const hU = UU.slice(pU.end),
+                           DU = null !== (XU = null === (dU = wu.exec(hU)) || void 0 === dU ? void 0 : dU[0]) && void 0 !== XU ? XU : "",
+                           vU = hU.slice(DU.length),
+                           AU = Ou.exec(vU),
+                           nU = void 0 === (null === AU || void 0 === AU ? void 0 : AU[1]) ? "" : null !== (HU = null === (sU = /^\s*\)/.exec(vU.slice(AU[0].length))) || void 0 === sU ? void 0 : sU[0]) && void 0 !== HU ? HU : null,
+                           MU = null === AU || null === nU ? null : {
+                             isInBrackets: void 0 !== AU[1],
+                             words: AU[2],
+                             length: AU[0].length + nU.length
+                           },
+                           KU = UU.slice(0, pU.start);
+                         let VU;
+                         if (null !== MU) VU = MU.words;
+                         else {
+ ... (40 more added lines; see GitHub link above)
```

#### 1268. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18803-L18832` → after: `L20569-L20594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20569-L20594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20569-L20594) · [Before (L18803-L18832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18803-L18832)

```diff
-                     function iT(mm, xm, Qm) {
-                       var am;
-                       if (null === mm || "replace" !== mm.kind || null === Qm || void 0 === Qm) return mm;
-                       const Xm = uk(mm.at.text),
-                         Om = null === (am = UT.exec(Xm)) || void 0 === am ? void 0 : am[1];
-                       if (void 0 === Om || NT.test(Xm) || function(mm, xm) {
-                           return xm.constants.some((xm => void 0 !== xm.at && xm.at.source === mm.source && xm.at.line === mm.line))
-                         }(mm.at, Qm) || ! function(mm, xm) {
-                           var Qm, am;
-                           return [...null !== (Qm = xm.messages) && void 0 !== Qm ? Qm : [], ...null !== (am = xm.calls) && void 0 !== am ? am : []].some((xm => void 0 !== xm.at && xm.at.source === mm.source && xm.at.line === mm.line))
-                         }(mm.at, Qm)) return mm;
-                       const nm = mm.added.join("\n"),
-                         gm = mm.added.some((mm => uk(mm) === Xm)),
-                         Ym = BT.find((mm => mm.has(Om))),
-                         cm = void 0 !== Ym && [...pT(nm)].some((mm => Ym.has(mm))),
-                         Km = lT(nm),
- ... (14 more removed lines; see GitHub link above)
+                       function rY(UU, pU) {
+                         const aU = /^\s*\|/.test(UU) ? UU.indexOf("|", pU) : -1;
+                         if (-1 !== aU) {
+                           const EU = UU.lastIndexOf("|", pU - 1) + 1,
+                             cU = UU.slice(EU, aU),
+                             XU = [...cU.matchAll(dY)].some((UU => {
+                               var pU;
+                               return "heatmap" === (null === (pU = ka(UU[1])) || void 0 === pU ? void 0 : pU.key)
+                             })),
+                             dU = EU + cU.trimEnd().length;
+                           return XU ? UU : `${UU.slice(0,dU)} [[Heatmap]]${UU.slice(dU)}`
+                         }
+                         const EU = DT(UU).find((UU => {
+                           let {
+                             sentence: aU,
+                             start: EU
+ ... (10 more added lines; see GitHub link above)
```

#### 1269. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18836-L18839` → after: `L20597-L20617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20597-L20617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20597-L20617) · [Before (L18836-L18839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18836-L18839)

```diff
-                     function WT(mm) {
-                       const xm = /\b(r)eplace the line\s+(`[^`]+`)\s+with\s+/i;
-                       return xm.test(mm) ? mm.replace(xm, ((mm, xm, Qm) => `${"R"===xm?"A":"a"}fter the line ${Qm}, add `)) : mm.replace(/\b(r)eplace the line\s+(`[^`]+`)/i, ((mm, xm, Qm) => `${"R"===xm?"A":"a"}dd it after the line ${Qm}`))
-                     }
+                       function TY(UU, pU, aU, EU) {
+                         const {
+                           eventType: cU,
+                           eventValue: XU
+                         } = DY(aU.event), dU = UU => null !== UU && UU.gameCategory === aU.category && UU.eventType === cU && UU.eventValue === XU, HU = UU => {
+                           const pU = vY(UU, EU);
+                           return {
+                             heatmaps: pU.flatMap((UU => "heatmap" === UU.key ? [UU.selection] : [])),
+                             others: pU.filter((UU => "heatmap" !== UU.key))
+                           }
+                         }, sU = HU(UU), hU = HU(pU);
+                         if (!(sU.others.length === hU.others.length && sU.others.every(((UU, pU) => UU.key === hU.others[pU].key && MY(UU.selection, hU.others[pU].selection)))) || !hU.heatmaps.some(dU)) return !1;
+                         const DU = (UU, pU) => MY(UU, pU) || dU(pU) && (null === UU || UU.eventType === cU && null === UU.eventValue),
+                           vU = UU => UU.length === sU.heatmaps.length && sU.heatmaps.every(((pU, aU) => DU(pU, UU[aU])));
+                         return hU.heatmaps.length === sU.heatmaps.length ? vU(hU.heatmaps) : hU.heatmaps.some(((UU, pU) => dU(UU) && vU([...hU.heatmaps.slice(0, pU), ...hU.heatmaps.slice(pU + 1)])))
+                       }
+ ... (5 more added lines; see GitHub link above)
```

#### 1270. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18841-L18880` → after: `L20619-L20626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20619-L20626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20619-L20626) · [Before (L18841-L18880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18841-L18880)

```diff
-                     function jT(mm) {
-                       return "young" === mm
-                     }
-                     const qT = {
-                         currentPlayers: "Players on now",
-                         playersOverTime: "Players on each day",
-                         ranks: "Your rank",
-                         rankingMetrics: "Your last few days",
-                         historicalMetrics: "Day by day",
-                         totalPlays: "Plays each day",
-                         averageSessionLength: "How long a game lasts",
-                         sessionsPerPlayer: "Who comes back",
-                         sessionDropoff: "When players leave",
-                         playersStillPlaying: "Who keeps playing",
-                         eventsPerGame: "How often it happens",
-                         playersPerEvent: "How many did it",
- ... (24 more removed lines; see GitHub link above)
+                       function FY(UU) {
+                         let pU = null,
+                           aU = -1;
+                         for (let EU = 0; EU < UU.length; EU++) {
+                           const cU = UU[EU];
+                           null !== pU ? "\\" === cU ? EU++ : cU === pU && (pU = null) : '"' === cU || "'" === cU || "`" === cU ? pU = cU : " " === cU && (aU = EU)
+                         }
+                         return aU
```

#### 1271. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18888-L18897` → after: `L20629-L20635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20629-L20635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20629-L20635) · [Before (L18888-L18897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18888-L18897)

```diff
-                     function Xr(mm, xm, Qm) {
-                       const am = mm.slice(Qm, xm),
-                         Xm = Math.max(am.lastIndexOf(","), am.lastIndexOf("\u2014"));
-                       if (-1 === Xm) return null;
-                       const Om = Qm + Xm;
-                       return LT.test(mm.slice(Om + 1)) ? {
-                         start: Om,
-                         end: ar(mm, xm)
-                       } : null
-                     }
+                       function PY(UU) {
+                         if (UU.length <= fY) return UU;
+                         const pU = (0, kd.o)(UU, WY + 1),
+                           aU = FY(pU),
+                           EU = aU >= qY ? aU : pU.lastIndexOf(" ");
+                         return `${(EU>=qY?pU.slice(0,EU):(0,kd.o)(pU,WY)).trimEnd()}\u2026`
+                       }
```

#### 1272. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18899-L18907` → after: `L20637-L20650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20637-L20650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20637-L20650) · [Before (L18899-L18907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18899-L18907)

```diff
-                     function Or(mm, xm, Qm) {
-                       const am = [...mm.slice(Qm, xm).matchAll(CT)],
-                         Xm = am[am.length - 1];
-                       if (void 0 === Xm) return null;
-                       const Om = Qm + Xm.index,
-                         nm = ar(mm, xm);
-                       return !/^(?:\.|[*_]*$)/.test(mm.slice(nm)) || /[,;:\u2014(]/.test(mm.slice(Om, xm)) || RT.test(mm.slice(0, Om)) ? null : {
-                         start: Om,
-                         end: nm
+                       function IY(UU, pU, aU) {
+                         var EU;
+                         if (null === UU || null === pU || null === aU || void 0 === aU || "" === UU.trim()) return null;
+                         if ((null !== (EU = pU.match(/\([^()]*\)/g)) && void 0 !== EU ? EU : []).some((UU => !RY.test(UU))) || lY.test(pU) || EZ(UU)) return null;
+                         const cU = aZ(pU, aU),
+                           XU = null === cU || void 0 === cU ? void 0 : cU.body.last;
+                         if (null === cU || void 0 === XU) return null;
+                         const dU = Kn(UU);
+                         if ((0, od.e)(dU, /return(?![\w$])/, od.n).length > 0) return null;
+                         return cU.body.locals.some((UU => xn(dU, UU) && !Zn(dU, UU))) ? null : {
+                           name: cU.name,
+                           after: XU,
+                           shown: PY(XU.text)
+                         }
```

#### 1273. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18909` → after: `L20652-L20665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20652-L20665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20652-L20665) · [Before (L18909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18909)

```diff
-                     }
+                       const ZY = 3,
+                         xY = /[A-Za-z_$][\w$]*(?![\w$])/g,
+                         zY = /([A-Za-z_$][\w$]*)\s*\[\s*([A-Za-z_$][\w$]*)\s*\](\s*\.\s*[A-Za-z_$][\w$]*)?/g,
+                         BY = new Set(["player", "data", "by", "per", "map", "table", "all", "list"]),
+                         uY = new Set(["playerId", "playerID", "pid", "p", "id", "player", "plr", "playerid", "userId", "entityId"]),
+                         YY = [{
+                           role: "attacker",
+                           pattern: /^(?:attack|attacker|attacking|killer|damager|damaging|hitter|shooter)$/
+                         }, {
+                           role: "victim",
+                           pattern: /^(?:victim|killed|damaged|hit|target|dead|died)$/
+                         }],
+                         NY = /^(?:attacker|attackerId|attackingPlayer|attackingPlayerId|killer|killerId|damager|damagerId|victim|victimId|killedPlayer|killedPlayerId|damagedPlayer|damagedPlayerId)$/,
+                         LY = /^\s*=(?![=>])\s*(?:true|false)\b/;
```

#### 1274. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18911-L18918` → after: `L20667-L20669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20667-L20669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20667-L20669) · [Before (L18911-L18918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18911-L18918)

```diff
-                     function nr(mm, xm) {
-                       for (const Qm of (0, MO.e)(mm, HT, mr))
-                         if (Qm.index <= xm && xm < Qm.index + Qm[0].length) return {
-                           start: Qm.index,
-                           end: Qm.index + Qm[0].length
-                         };
-                       return null
-                     }
+                       function GY(UU) {
+                         return UU.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/_/g, " ").toLowerCase().split(/\s+/).filter((UU => "" !== UU && !BY.has(UU))).map((UU => UU.length > 3 && UU.endsWith("s") && !UU.endsWith("ss") ? UU.slice(0, -1) : UU))
+                       }
```

#### 1275. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18920-L18922` → after: `L20671-L20675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20671-L20675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20671-L20675) · [Before (L18920-L18922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18920-L18922)

```diff
-                     function gr(mm, xm) {
-                       return "" === xm || /^\s*[.,;:!?)\u2014*_]/.test(xm) ? mm.trimEnd() + xm.trimStart() : `${mm.trimEnd()} ${xm.trimStart()}`
-                     }
+                       function SY(UU, pU) {
+                         const aU = GY(UU),
+                           EU = GY(pU);
+                         return aU.length > 0 && aU.join(" ") === EU.join(" ")
+                       }
```

#### 1276. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18924-L18936` → after: `L20677-L20679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20677-L20679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20677-L20679) · [Before (L18924-L18936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18924-L18936)

```diff
-                     function Yr(mm) {
-                       let xm = mm;
-                       for (;;) {
-                         var Qm, am, Xm;
-                         const Om = [...xm.matchAll(zT)];
-                         if (Om.length < 2) return xm;
-                         const nm = Om[0].index + Om[0][0].length,
-                           gm = Om[1].index,
-                           Ym = null !== (Qm = null !== (am = null !== (Xm = Qr(xm, gm)) && void 0 !== Xm ? Xm : nr(xm, gm)) && void 0 !== am ? am : Xr(xm, gm, nm)) && void 0 !== Qm ? Qm : Or(xm, gm, nm);
-                         if (null === Ym || Ym.start < nm) return mm;
-                         const cm = xm.slice(0, Ym.start),
-                           Km = xm.slice(Ym.end),
-                           ym = [...xm.slice(Ym.start, Ym.end).matchAll(new RegExp(Kr.source, "g"))].map((mm => {
+                       function iY(UU, pU) {
+                         var aU;
+                         const EU = new Set([...UU.replace(/[`*]/g, "").matchAll(/[A-Za-z_$][\w$]*/g)].map((UU => {
```

#### 1277. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18939-L18940` → after: `L20682-L20696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20682-L20696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20682-L20696) · [Before (L18939-L18940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18939-L18940)

```diff
-                           })).filter((mm => !cm.includes(mm) && !Km.includes(mm)));
-                         xm = gr(0 === ym.length ? cm : `${cm.trimEnd()} ${ym.join(" ")}`, Km)
+                           }))),
+                           cU = new Set((null !== (aU = pU.functions) && void 0 !== aU ? aU : []).map((UU => {
+                             let {
+                               name: pU
+                             } = UU;
+                             return pU
+                           }))),
+                           XU = [...EU].filter((UU => pU.callbacks.some((pU => {
+                             let {
+                               name: aU
+                             } = pU;
+                             return aU === UU
+                           })) || Object.hasOwn(AD.v, UU))),
+                           dU = [...EU].filter((UU => cU.has(UU) && !XU.includes(UU)));
+                         return 1 === XU.length && 0 === dU.length ? XU[0] : null
```

#### 1278. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L18974-L19004` → after: `L20699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20699) · [Before (L18974-L19004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L18974-L19004)

```diff
-                     function br(mm) {
-                       const xm = mm.findIndex((mm => "list" === mm.kind && mm.items.length > 0));
-                       if (-1 === xm) return {
-                         first: mm.slice(0, 1),
-                         rest: mm.slice(1)
-                       };
-                       const Qm = mm[xm],
-                         am = Qm.items.slice(1);
-                       return {
-                         first: [{
-                           ...Qm,
-                           items: Qm.items.slice(0, 1)
-                         }],
-                         rest: [...mm.slice(0, xm), ...0 === am.length ? [] : [{
-                           ...Qm,
-                           items: am
- ... (15 more removed lines; see GitHub link above)
+                       function jY(UU, pU) {
```

#### 1279. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19006-L19014` → after: `L20701-L20708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20701-L20708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20701-L20708) · [Before (L19006-L19014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19006-L19014)

```diff
-                         return null !== (xm = mm[1]) && void 0 !== xm ? xm : mm[2]
-                       }));
-                       const Xm = function(mm) {
-                         return (0, MO.e)(mm, Dr, (mm => !mm[0].startsWith("#") || !(0, MO.b)(mm, "\\w#"))).map((mm => mm[1].toLowerCase()))
-                       }(Qm);
-                       if (0 === am.length && 0 === Xm.length) return !1;
-                       const Om = xm.toLowerCase();
-                       return am.every((mm => xm.includes(mm) || Om.includes(`"${mm.toLowerCase()}"`))) && Xm.every((mm => Om.includes(`"${mm}"`) || Om.includes(`'${mm}'`)))
-                     }
+                         const EU = null === (aU = pU.callbacks.find((pU => {
+                           let {
+                             name: aU
+                           } = pU;
+                           return aU === UU
+                         }))) || void 0 === aU ? void 0 : aU.params;
+                         return void 0 !== EU ? EU.flatMap((UU => null === UU ? [] : [UU])) : Object.hasOwn(AD.v, UU) ? [...AD.v[UU]] : []
+                       }
```

#### 1280. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19016-L19018` → after: `L20710-L20719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20710-L20719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20710-L20719) · [Before (L19016-L19018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19016-L19018)

```diff
-                     function kr(mm, xm) {
-                       return tr.test(mm.text) && Jr.test(mm.text) && !Zr(mm, xm)
-                     }
+                       function eY(UU) {
+                         const pU = UU.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().split(/\s+/).filter((UU => "player" !== UU && "id" !== UU)),
+                           aU = YY.filter((UU => {
+                             let {
+                               pattern: aU
+                             } = UU;
+                             return pU.some((UU => aU.test(UU)))
+                           }));
+                         return 1 === aU.length ? aU[0].role : null
+                       }
```

#### 1281. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19020-L19024` → after: `L20721-L20751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20721-L20751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20721-L20751) · [Before (L19020-L19024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19020-L19024)

```diff
-                     function or(mm, xm) {
-                       const Qm = mm.trimEnd();
-                       return `${Ar.test(Qm)?Qm:`${Qm}.`} ${xm.trimStart()}`
-                     }
-                     const Sr = /\b(checkpoint|wave|level|stage|round|floor|room|zone|island|phase|lap|chapter)s?\s*#?(\d+)\b/gi;
+                       function QY(UU) {
+                         var pU, aU, EU;
+                         return [...UU.events.flatMap((UU => {
+                           let {
+                             guard: pU,
+                             valueExpression: aU,
+                             numberExpression: EU
+                           } = UU;
+                           return [pU, aU, EU]
+                         })), ...UU.constants.map((UU => {
+                           let {
+                             usedIn: pU
+                           } = UU;
+                           return pU
+                         })), ...(null !== (pU = UU.messages) && void 0 !== pU ? pU : []).map((UU => {
+                           let {
+ ... (15 more added lines; see GitHub link above)
```

#### 1282. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19026-L19055` → after: `L20753-L20761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20753-L20761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20753-L20761) · [Before (L19026-L19055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19026-L19055)

```diff
-                     function Tr(mm) {
-                       return [...mm.matchAll(Sr)].map((mm => ({
-                         word: mm[1].toLowerCase(),
-                         at: Number(mm[2])
-                       })))
-                     }
-                     const rr = 15,
-                       dr = 6,
-                       sr = /\bx\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*(-?\d+))?\s*(?:,|and)?\s*(?:y\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*)?z\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*(-?\d+))?(?:\s*\(height y -?\d+\))?/gi,
-                       Gr = /^\s*\((?:Place\s+)?P\d+\)/,
-                       fr = /^\s*,?\s*(\()?\s*where\s+((?:[^.,;:!?()[\]\n`\d%|\-\u2013\u2014]|\b-\b){3,80}?)(?=\s*[).,;:!?|\u2013\u2014]|\s+-+\s|\s*\[\[|\s*$|\s+(?:to|so|and|then|checking|because|since|for)\b)/i,
-                       hr = /((?:[A-Za-z'-]+\s+){1,6}?)(?:at|near|around)\s+(?:the\s+)?$/i,
-                       Ur = /\b(?:pointing|points?|directing|directs?|leading|leads?|guiding|guides?|towards?|arrows?|signs?|banners?|markers?)\b/i,
-                       Nr = /^(?:\s*$|\s*[.,;:!?)|\u2013\u2014]|\s+-+\s|\s*\[\[)/,
-                       wr = /\[[^\]\n]*\]\([^)\n]*\)/g,
-                       Ir = /\d\s*%|\bpercent\b|\b\d[\d,.]*\s+(?:of|out\s+of|in\s+every)\b|\b\d[\d,.]*\s+(?:players?|events?|deaths?|kills?|times?|people|sessions?|plays?|collections?|placements?)\b/i,
- ... (14 more removed lines; see GitHub link above)
+                       function tY(UU) {
+                         const pU = new Set(uY);
+                         for (const {
+                             params: EU,
+                             idNames: cU
+                           }
+                           of [...UU.callbacks, ...null !== (aU = UU.functions) && void 0 !== aU ? aU : []]) {
+                           var aU;
+                           for (const UU of [...null !== EU && void 0 !== EU ? EU : [], ...null !== cU && void 0 !== cU ? cU : []]) null !== UU && /id$|^p$|player/i.test(UU) && pU.add(UU)
```

#### 1283. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19057-L19058` → after: `L20763-L20764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20763-L20764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20763-L20764) · [Before (L19057-L19058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19057-L19058)

```diff
-                       }))
-                     }
+                         return pU
+                       }
```

#### 1284. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19060-L19066` → after: `L20766-L20775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20766-L20775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20766-L20775) · [Before (L19060-L19066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19060-L19066)

```diff
-                     function lr(mm, xm) {
-                       const Qm = new Set(mm.toLowerCase().split(/[^a-z\d]+/).filter((mm => mm.length >= 3)).map(jV).filter((mm => !Er.has(mm))));
-                       const am = xm.map((mm => {
-                         const xm = new Set(mm.words.filter((mm => mm.length >= 3 && !Er.has(mm) && Qm.has(mm))));
-                         return {
-                           layer: mm,
-                           score: xm.size
+                       function JY(UU, pU, aU) {
+                         const EU = iF(UU, pU);
+                         let cU = null;
+                         for (const HU of EU) {
+                           var XU, dU;
+                           const EU = new RegExp(`^${(0,kd.g)(pU)}\\s*\\[\\s*([A-Za-z_$][\\w$]*)\\s*\\](\\s*\\.\\s*[A-Za-z_$][\\w$]*)?`).exec(UU.slice(HU));
+                           if (null === EU || !aU.has(EU[1])) return null;
+                           const sU = null !== (XU = null === (dU = EU[2]) || void 0 === dU ? void 0 : dU.replace(/[\s.]/g, "")) && void 0 !== XU ? XU : "";
+                           if (null !== cU && cU !== sU) return null;
+                           cU = sU
```

#### 1285. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19068-L19079` → after: `L20777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20777) · [Before (L19068-L19079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19068-L19079)

```diff
-                       })).filter((mm => mm.score > 0)).sort(((mm, xm) => xm.score - mm.score));
-                       return 0 === am.length || am.length > 1 && am[1].score === am[0].score ? null : am[0].layer
-                     }
- 
-                     function Mr(mm) {
-                       const xm = mm.indexOf(": ");
-                       return -1 === xm ? {
-                         eventType: mm,
-                         eventValue: null
-                       } : {
-                         eventType: mm.slice(0, xm),
-                         eventValue: mm.slice(xm + 2)
+                         return cU
```

#### 1286. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19084-L19086` → after: `L20780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20780) · [Before (L19084-L19086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19084-L19086)

```diff
-                     function Wr(mm, xm) {
-                       var Qm, am;
-                       const Xm = new Set([...mm.matchAll(ir)].map((mm => {
+                       function yY(UU, pU, aU) {
```

#### 1287. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19088-L19143` → after: `L20782-L20793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20782-L20793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20782-L20793) · [Before (L19088-L19143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19088-L19143)

```diff
-                         return JSON.stringify([mm[1], null !== (xm = mm[2]) && void 0 !== xm ? xm : null])
-                       })));
-                       if (1 !== Xm.size) return null;
-                       const [Om, nm] = JSON.parse([...Xm][0]), {
-                         eventType: gm,
-                         eventValue: Ym
-                       } = Mr(Om), cm = (null !== (Qm = xm.heatmapEvents) && void 0 !== Qm ? Qm : []).filter((mm => mm.eventTypes.includes(gm) && (null === nm || mm.gameCategory === nm)));
-                       if (1 !== cm.length) return null;
-                       const Km = {
-                         gameCategory: cm[0].gameCategory,
-                         eventType: gm,
-                         eventValue: Ym
-                       };
-                       return null === Ym || (null === (am = mn(Km, xm.loggedValues)) || void 0 === am ? void 0 : am.eventValue) === Ym ? Km : null
-                     }
- 
- ... (40 more removed lines; see GitHub link above)
+                         const cU = tY(aU),
+                           XU = JY(pU, UU, cU);
+                         if (null === XU) return null;
+                         const dU = new Set(null !== (EU = aU.declaredNames) && void 0 !== EU ? EU : []),
+                           HU = new Map;
+                         for (const vU of QY(aU))
+                           for (const pU of (0, od.e)(vU, zY, od.n)) {
+                             var sU, hU;
+                             const [, aU, EU, XU] = pU;
+                             if (!dU.has(aU) || !cU.has(EU) || !SY(UU, aU)) continue;
+                             const DU = null !== (sU = HU.get(aU)) && void 0 !== sU ? sU : new Set;
+                             DU.add(null !== (hU = null === XU || void 0 === XU ? void 0 : XU.replace(/[\s.]/g, "")) && void 0 !== hU ? hU : ""), HU.set(aU, DU)
```

#### 1288. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19145-L19150` → after: `L20795-L20820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20795-L20820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20795-L20820) · [Before (L19145-L19150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19145-L19150)

```diff
-                           if (0 === nm.length) return mm;
-                           let gm = mm;
-                           const Ym = [];
-                           for (const cm of [...nm].reverse()) {
-                             const mm = Cr(gm.slice(0, cm.start) + cm.to + gm.slice(cm.end), cm.start + cm.to.length);
-                             Rr(gm, mm, cm.layer, am) && (Ym.push(cm), gm = mm)
+                         const DU = [...HU].filter((UU => {
+                           let [, pU] = UU;
+                           return pU.has(XU)
+                         }));
+                         return 1 === DU.length ? DU[0][0] : null
+                       }
+                       const kY = /(?:[-+*/%&|^=<>!?:,.~]|\b(?:in|instanceof|of|typeof|new|void|delete|await|yield))$/,
+                         oY = /^(?:[-+*/%&|^=<>?:,.]|(?:in|instanceof|of)\b)/,
+                         gY = /^(?:if|for|while|else|do)\b/;
+ 
+                       function mY(UU) {
+                         const pU = SF(UU),
+                           aU = [];
+                         let EU = 0,
+                           cU = 0,
+                           XU = !1;
+ ... (10 more added lines; see GitHub link above)
```

#### 1289. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19152-L19161` → after: `L20822-L20823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20822-L20823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20822-L20823) · [Before (L19152-L19161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19152-L19161)

```diff
-                           for (const cm of Ym.reverse()) Xm.push({
-                             from: mm.slice(cm.start, cm.end),
-                             to: cm.to,
-                             spot: cm.spot
-                           });
-                           return gm
-                         }(mm, am, Xm, Qm, Om)));
-                       return {
-                         markdown: 0 === Om.length ? mm : nm,
-                         repairs: Om
+                         }
+                         return aU
```

#### 1290. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19165-L19184` → after: `L20826-L20840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20826-L20840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20826-L20840) · [Before (L19165-L19184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19165-L19184)

```diff
-                     function Lr(mm, xm, Qm, am, Xm) {
-                       var Om, nm, gm, Ym;
-                       const cm = mm.slice(xm.end),
-                         Km = null !== (Om = null === (nm = Gr.exec(cm)) || void 0 === nm ? void 0 : nm[0]) && void 0 !== Om ? Om : "",
-                         ym = cm.slice(Km.length),
-                         em = fr.exec(ym),
-                         Fm = void 0 === (null === em || void 0 === em ? void 0 : em[1]) ? "" : null !== (gm = null === (Ym = /^\s*\)/.exec(ym.slice(em[0].length))) || void 0 === Ym ? void 0 : Ym[0]) && void 0 !== gm ? gm : null,
-                         bm = null === em || null === Fm ? null : {
-                           isInBrackets: void 0 !== em[1],
-                           words: em[2],
-                           length: em[0].length + Fm.length
-                         },
-                         Vm = mm.slice(0, xm.start);
-                       let Dm;
-                       if (null !== bm) Dm = bm.words;
-                       else {
- ... (4 more removed lines; see GitHub link above)
+                       function wY(UU, pU, aU) {
+                         const EU = JF(UU, SF(UU));
+                         if (null === EU || null === EU.cond) return null;
+                         const cU = (0, kd.g)(aU),
+                           XU = new RegExp(`^!\\s*([A-Za-z_$][\\w$]*)\\s*(?:\\[\\s*${cU}\\s*\\]|\\.has\\(\\s*${cU}\\s*\\))$`).exec(EU.cond.trim()),
+                           dU = null === XU || void 0 === XU ? void 0 : XU[1];
+                         if (void 0 === dU || !pU.has(dU)) return null;
+                         const HU = (0, kd.g)(dU),
+                           sU = new RegExp(`^${HU}\\s*(?:\\[\\s*${cU}\\s*\\]\\s*=(?!=)\\s*true|\\.add\\(\\s*${cU}\\s*\\))\\s*;?$`),
+                           hU = mY(EU.body.join("\n"));
+                         if (null === hU) return null;
+                         const DU = hU.filter((UU => !sU.test(UU)));
+                         if (DU.length !== hU.length - 1 || 0 === DU.length || iF(SF(DU.join("\n")), dU).length > 0) return null;
+                         const vU = /;\s*(?:\n|$)/.test(SF(EU.body.join("\n")));
+                         return DU.map((UU => vU && !UU.endsWith("}") ? `${UU};` : UU)).join("\n")
```

#### 1291. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19186-L19207` → after: `L20842-L20859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20842-L20859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20842-L20859) · [Before (L19186-L19207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19186-L19207)

```diff
-                       const um = lr(Dm, am);
-                       if (null === um) return null;
-                       const Pm = function(mm, xm) {
-                         return xm.spots.find((xm => aD(mm.x, mm.z, xm) && aD(mm.xEnd, mm.zEnd, xm)))
-                       }(xm, um);
-                       if (void 0 === Pm || Pm.share < rr) return null;
-                       const tm = "" !== um.category && Xm ? ` in ${um.category}` : "",
-                         Jm = xm.x === xm.xEnd && xm.z === xm.zEnd,
-                         Am = `where ${Pm.share}% of \`${um.event}\` events${tm} happen${Jm?" nearby":""}`,
-                         Zm = mm.slice(xm.start, xm.end);
-                       if (null !== bm) {
-                         const {
-                           isInBrackets: mm
-                         } = bm, Qm = Km.length + bm.length, am = `${Zm}${mm?` (${Am})`:`, ${Am}`}${!mm&&!Nr.test(cm.slice(Qm))?",":""}`;
-                         return {
-                           start: xm.start,
- ... (6 more removed lines; see GitHub link above)
+ 
+                       function OY(UU, pU, aU, EU) {
+                         var cU;
+                         const XU = SF(UU),
+                           dU = iF(XU, pU),
+                           HU = new RegExp(`^${(0,kd.g)(pU)}\\s*\\[\\s*([A-Za-z_$][\\w$]*)\\s*\\]\\s*\\.\\s*([A-Za-z_$][\\w$]*)`);
+                         let sU = null,
+                           hU = null,
+                           DU = !1;
+                         for (const nU of dU) {
+                           const UU = HU.exec(XU.slice(nU));
+                           if (null === UU || null !== sU && sU !== UU[1] || null !== hU && hU !== UU[2]) return null;
+                           sU = UU[1], hU = UU[2];
+                           const pU = XU.slice(nU + UU[0].length);
+                           if (/^\s*(?:[[.(]|\+\+|--|[-+*/%&|^?]=)/.test(pU)) return null;
+                           if (/^\s*=(?![=>])/.test(pU)) {
+ ... (2 more added lines; see GitHub link above)
```

#### 1292. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19210-L19219` → after: `L20862-L20867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20862-L20867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20862-L20867) · [Before (L19210-L19219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19210-L19219)

```diff
-                       }
-                       const km = !Nr.test(ym);
-                       return {
-                         start: xm.start,
-                         end: xm.end + Km.length,
-                         to: `${Zm}, ${Am}${km?",":""}`,
-                         layer: um,
-                         spot: {
-                           x: Pm.x,
-                           z: Pm.z
+                         if (null === sU || null === hU || !DU || EU.has(hU) || (null !== (cU = aU.declaredNames) && void 0 !== cU ? cU : []).includes(hU) || iF(XU, hU).length > 0) return null;
+                         let vU = "",
+                           AU = 0;
+                         for (const nU of dU) {
+                           const pU = HU.exec(XU.slice(nU));
+                           vU += `${UU.slice(AU,nU)}${hU}[${sU}]`, AU = nU + pU[0].length
```

#### 1293. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19224-L19234` → after: `L20872-L20894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20872-L20894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20872-L20894) · [Before (L19224-L19234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19224-L19234)

```diff
-                     function Cr(mm, xm) {
-                       const Qm = /^\s*\|/.test(mm) ? mm.indexOf("|", xm) : -1;
-                       if (-1 !== Qm) {
-                         const am = mm.lastIndexOf("|", xm - 1) + 1,
-                           Xm = mm.slice(am, Qm),
-                           Om = [...Xm.matchAll(Br)].some((mm => {
-                             var xm;
-                             return "heatmap" === (null === (xm = dQ(mm[1])) || void 0 === xm ? void 0 : xm.key)
-                           })),
-                           nm = am + Xm.trimEnd().length;
-                         return Om ? mm : `${mm.slice(0,nm)} [[Heatmap]]${mm.slice(nm)}`
+                       function UN(UU, pU, aU) {
+                         var EU;
+                         const cU = SF(UU),
+                           XU = new Set(null !== (EU = aU.declaredNames) && void 0 !== EU ? EU : []),
+                           dU = null === pU ? [] : jY(pU, aU),
+                           HU = [],
+                           sU = new Set((0, od.e)(cU, xY, od.n).map((UU => {
+                             let [pU] = UU;
+                             return pU
+                           })));
+                         for (const hU of sU) {
+                           const UU = Zn(cU, hU, {
+                             isFunctionOwn: !0
+                           });
+                           if (!NY.test(hU) || dU.includes(hU) || XU.has(hU) || UU || 0 === iF(cU, hU).length) continue;
+                           const pU = eY(hU),
+ ... (7 more added lines; see GitHub link above)
```

#### 1294. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19252-L19304` → after: `L20897-L20910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20897-L20910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20897-L20910) · [Before (L19252-L19304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19252-L19304)

```diff
-                     function Rr(mm, xm, Qm, am) {
-                       const {
-                         eventType: Xm,
-                         eventValue: Om
-                       } = Mr(Qm.event), nm = mm => null !== mm && mm.gameCategory === Qm.category && mm.eventType === Xm && mm.eventValue === Om, gm = mm => {
-                         const xm = function(mm, xm) {
-                           const Qm = [...mm.matchAll(Br)],
-                             am = mm => mm.replace(Br, "");
-                           return Qm.flatMap((Qm => {
-                             const Xm = dQ(Qm[1]);
-                             if (null === Xm) return [];
-                             if (!xn.has(Xm.key)) return [{
-                               key: Xm.key,
-                               selection: null
-                             }];
-                             const Om = am(mm.slice(0, Qm.index)),
- ... (37 more removed lines; see GitHub link above)
+                       function pN(UU, pU, aU) {
+                         var EU;
+                         if (null === aU || void 0 === aU || void 0 === aU.declaredNames) return null;
+                         const cU = UU.once,
+                           XU = null === cU ? [] : [cU.name];
+                         let dU = UU.code;
+                         const HU = null === UU.renamed ? [] : [UU.renamed],
+                           sU = [],
+                           hU = null === pU ? null : iY(pU, aU),
+                           DU = [],
+                           vU = (null === hU ? [] : jY(hU, aU)).filter((UU => /id$|player/i.test(UU)));
+                         for (const {
+                             from: lU,
+                             to: RU
```

#### 1295. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19306-L19349` → after: `L20912-L20918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20912-L20918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20912-L20918) · [Before (L19306-L19349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19306-L19349)

```diff
-                           return Qm
-                         }(xm),
-                         am = Qm >= xd ? Qm : xm.lastIndexOf(" ");
-                       return `${(am>=xd?xm.slice(0,am):(0,lO.n)(xm,md)).trimEnd()}\u2026`
-                     }
-                     const nd = 3,
-                       gd = /[A-Za-z_$][\w$]*(?![\w$])/g,
-                       Yd = /([A-Za-z_$][\w$]*)\s*\[\s*([A-Za-z_$][\w$]*)\s*\](\s*\.\s*[A-Za-z_$][\w$]*)?/g,
-                       vd = new Set(["player", "data", "by", "per", "map", "table", "all", "list"]),
-                       cd = new Set(["playerId", "playerID", "pid", "p", "id", "player", "plr", "playerid", "userId", "entityId"]),
-                       Kd = [{
-                         role: "attacker",
-                         pattern: /^(?:attack|attacker|attacking|killer|damager|damaging|hitter|shooter)$/
-                       }, {
-                         role: "victim",
-                         pattern: /^(?:victim|killed|damaged|hit|target|dead|died)$/
- ... (28 more removed lines; see GitHub link above)
+                           of UN(dU, hU, aU)) null === RU || iF(SF(dU), RU).length > 0 ? DU.push(lU) : (dU = eF(dU, SF(dU), lU, RU), HU.push({
+                           from: lU,
+                           to: RU
+                         }));
+                         let AU = en(dU, pU, aU, XU, vU);
+                         if (null === AU) return null;
+                         const nU = [...AU.unmade, ...AU.lines.filter((UU => {
```

#### 1296. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19351` → after: `L20920-L20925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20920-L20925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20920-L20925) · [Before (L19351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19351)

```diff
-                             pattern: Qm
+                             kind: pU
+                           } = UU;
+                           return "joinTime" === pU
+                         })).map((UU => {
+                           let {
+                             name: pU
```

#### 1297. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19371-L19382` → after: `L20928-L20940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20928-L20940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20928-L20940) · [Before (L19371-L19382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19371-L19382)

```diff
-                         }(Qm),
-                         Om = function(mm, xm, Qm) {
-                           const am = rA(mm, xm);
-                           let Xm = null;
-                           for (const gm of am) {
-                             var Om, nm;
-                             const am = new RegExp(`^${(0,lO.f)(xm)}\\s*\\[\\s*([A-Za-z_$][\\w$]*)\\s*\\](\\s*\\.\\s*[A-Za-z_$][\\w$]*)?`).exec(mm.slice(gm));
-                             if (null === am || !Qm.has(am[1])) return null;
-                             const Ym = null !== (Om = null === (nm = am[2]) || void 0 === nm ? void 0 : nm.replace(/[\s.]/g, "")) && void 0 !== Om ? Om : "";
-                             if (null !== Xm && Xm !== Ym) return null;
-                             Xm = Ym
-                           }
+                         }))];
+                         for (const lU of nU) {
+                           const UU = yY(lU, SF(dU), aU);
+                           null !== UU && 0 === iF(SF(dU), UU).length && (dU = eF(dU, SF(dU), lU, UU), HU.push({
+                             from: lU,
+                             to: UU
+                           }))
+                         }
+                         if (AU = en(dU, pU, aU, XU, vU), null === AU) return null;
+                         const MU = new Set([...AU.unmade, ...AU.lines.map((UU => {
+                           let {
+                             name: pU
+                           } = UU;
```

#### 1298. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19384-L19402` → after: `L20942-L20967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20942-L20967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20942-L20967) · [Before (L19384-L19402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19384-L19402)

```diff
-                         }(xm, mm, Xm);
-                       if (null === Om) return null;
-                       const nm = new Set(null !== (am = Qm.declaredNames) && void 0 !== am ? am : []),
-                         gm = new Map;
-                       for (const ym of function(mm) {
-                           var xm, Qm, am;
-                           return [...mm.events.flatMap((mm => {
-                             let {
-                               guard: xm,
-                               valueExpression: Qm,
-                               numberExpression: am
-                             } = mm;
-                             return [xm, Qm, am]
-                           })), ...mm.constants.map((mm => {
-                             let {
-                               usedIn: xm
- ... (3 more removed lines; see GitHub link above)
+                         }))]);
+                         if ("onPlayerJoin" === hU && null === cU) {
+                           const UU = jY("onPlayerJoin", aU)[0],
+                             pU = void 0 === UU ? null : wY(dU, MU, UU);
+                           null !== pU && (dU = pU, sU.push("joinGuard"))
+                         }
+                         var KU, VU;
+                         if (AU.unmade.includes("now") && iF(KU = SF(dU), VU = "now").every((UU => {
+                             const pU = KU.slice(0, UU),
+                               aU = KU.slice(UU + VU.length);
+                             return !(/[{,]\s*$/.test(pU) && /^\s*[,}]/.test(aU)) && !/^\s*(?:[([.]|=(?![=>])|\+\+|--|[-+*/%&|^]=)/.test(aU) && !/(?:\b(?:const|let|var)|\+\+|--)\s*$/.test(pU)
+                           })) && (dU = eF(dU, SF(dU), "now", "api.now()"), sU.push("apiNow")), AU = en(dU, pU, aU, XU, vU), null === AU) return null;
+                         const bU = new Set([...XU, ...null !== (EU = aU.declaredNames) && void 0 !== EU ? EU : []]);
+                         for (const lU of AU.unmade) {
+                           const UU = OY(dU, lU, aU, bU);
+                           null !== UU && (dU = UU, sU.push("flagTable"))
+ ... (10 more added lines; see GitHub link above)
```

#### 1299. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19407` → after: `L20972-L20973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20972-L20973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20972-L20973) · [Before (L19407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19407)

```diff
-                           })), ...(null !== (Qm = mm.calls) && void 0 !== Qm ? Qm : []).map((mm => {
+                           })),
+                           fU = rU.flatMap((UU => {
```

#### 1300. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19409` → after: `L20975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20975) · [Before (L19409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19409)

```diff
-                               line: xm
+                               joinLine: pU
```

#### 1301. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19411-L19412` → after: `L20977-L20987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20977-L20987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20977-L20987) · [Before (L19411-L19412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19411-L19412)

```diff
-                             return xm
-                           })), ...[...mm.callbacks, ...null !== (am = mm.functions) && void 0 !== am ? am : []].flatMap((mm => {
+                             return void 0 === pU ? [] : [pU]
+                           })),
+                           WU = [...DU, ...AU.unmade],
+                           qU = {
+                             code: dU,
+                             callback: hU,
+                             renames: HU,
+                             rewrites: sU
+                           };
+                         if (WU.length > 0 || TU.length + fU.length > ZY) {
+                           const UU = [...WU, ...rU.map((UU => {
```

#### 1302. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19414` → after: `L20989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20989) · [Before (L19414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19414)

```diff
-                               body: xm
+                               name: pU
```

#### 1303. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19416-L19461` → after: `L20991-L20997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR20991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L20991-L20997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L20991-L20997) · [Before (L19416-L19461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19416-L19461)

```diff
-                             return void 0 === xm ? [] : [xm.at.text, ...xm.next]
-                           }))].flatMap((mm => null === mm || void 0 === mm ? [] : [TA(mm)]))
-                         }(Qm))
-                         for (const xm of (0, MO.e)(ym, Yd, MO.n)) {
-                           var Ym, cm;
-                           const [, Qm, am, Om] = xm;
-                           if (!nm.has(Qm) || !Xm.has(am) || !bd(mm, Qm)) continue;
-                           const Km = null !== (Ym = gm.get(Qm)) && void 0 !== Ym ? Ym : new Set;
-                           Km.add(null !== (cm = null === Om || void 0 === Om ? void 0 : Om.replace(/[\s.]/g, "")) && void 0 !== cm ? cm : ""), gm.set(Qm, Km)
-                         }
-                       const Km = [...gm].filter((mm => {
-                         let [, xm] = mm;
-                         return xm.has(Om)
-                       }));
-                       return 1 === Km.length ? Km[0][0] : null
-                     }
- ... (30 more removed lines; see GitHub link above)
+                             return pU
+                           }))];
+                           return {
+                             ...qU,
+                             added: null,
+                             tiers: [...CU, "note"],
+                             unresolved: [...new Set(UU)]
```

#### 1304. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19536-L19594` → after: `L21000-L21008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21000-L21008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21000-L21008) · [Before (L19536-L19594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19536-L19594)

```diff
-                         of
-                         function(mm, xm, Qm) {
-                           var am;
-                           const Xm = TA(mm),
-                             Om = new Set(null !== (am = Qm.declaredNames) && void 0 !== am ? am : []),
-                             nm = null === xm ? [] : Vd(xm, Qm),
-                             gm = [],
-                             Ym = new Set((0, MO.e)(Xm, gd, MO.n).map((mm => {
-                               let [xm] = mm;
-                               return xm
-                             })));
-                           for (const cm of Ym) {
-                             const mm = ZK(Xm, cm, {
-                               isFunctionOwn: !0
-                             });
-                             if (!yd.test(cm) || nm.includes(cm) || Om.has(cm) || mm || 0 === rA(Xm, cm).length) continue;
- ... (43 more removed lines; see GitHub link above)
+                         return TU.length > 0 && CU.push(1 === TU.length && 0 === fU.length ? "addedLine" : "addedLines"), {
+                           ...qU,
+                           added: 0 === TU.length ? null : {
+                             top: TU,
+                             join: fU
+                           },
+                           tiers: CU,
+                           unresolved: []
+                         }
```

#### 1305. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19596-L19615` → after: `L21010-L21013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21010-L21013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21010-L21013) · [Before (L19596-L19615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19596-L19615)

```diff
-                       var Vm, Dm;
-                       if (em.unmade.includes("now") && rA(Vm = TA(nm), Dm = "now").every((mm => {
-                           const xm = Vm.slice(0, mm),
-                             Qm = Vm.slice(mm + Dm.length);
-                           return !(/[{,]\s*$/.test(xm) && /^\s*[,}]/.test(Qm)) && !/^\s*(?:[([.]|=(?![=>])|\+\+|--|[-+*/%&|^]=)/.test(Qm) && !/(?:\b(?:const|let|var)|\+\+|--)\s*$/.test(xm)
-                         })) && (nm = sA(nm, TA(nm), "now", "api.now()"), Ym.push("apiNow")), em = UK(nm, xm, Qm, Om, ym), null === em) return null;
-                       const um = new Set([...Om, ...null !== (am = Qm.declaredNames) && void 0 !== am ? am : []]);
-                       for (const om of em.unmade) {
-                         const mm = Zd(nm, om, Qm, um);
-                         null !== mm && (nm = mm, Ym.push("flagTable"))
-                       }
-                       if (em = UK(nm, xm, Qm, Om, ym), null === em) return null;
-                       const Pm = [];
-                       gm.length > 0 && Pm.push("renamed"), Ym.length > 0 && Pm.push("rewritten");
-                       const tm = [...null === Xm ? [] : [{
-                           name: Xm.name,
- ... (4 more removed lines; see GitHub link above)
+ 
+                       function aN(UU, pU, aU) {
+                         var EU, cU, XU, dU, HU;
+                         return null !== (dU = null === (HU = [...[...UU.callbacks, ...null !== (EU = UU.functions) && void 0 !== EU ? EU : []].map((UU => {
```

#### 1306. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19617` → after: `L21015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21015) · [Before (L19617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19617)

```diff
-                             line: xm
+                             body: pU
```

#### 1307. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19619-L19621` → after: `L21017-L21018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21017-L21018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21017-L21018) · [Before (L19619-L19621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19619-L19621)

```diff
-                           return xm
-                         })),
-                         Am = tm.flatMap((mm => {
+                           return null === pU || void 0 === pU ? void 0 : pU.at
+                         })), ...[...UU.constants, ...null !== (cU = UU.messages) && void 0 !== cU ? cU : [], ...null !== (XU = UU.calls) && void 0 !== XU ? XU : []].map((UU => {
```

#### 1308. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19623` → after: `L21020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21020) · [Before (L19623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19623)

```diff
-                             joinLine: xm
+                             at: pU
```

#### 1309. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19625-L19632` → after: `L21022-L21043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21022-L21043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21022-L21043) · [Before (L19625-L19632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19625-L19632)

```diff
-                           return void 0 === xm ? [] : [xm]
-                         })),
-                         Zm = [...Km, ...em.unmade],
-                         km = {
-                           code: nm,
-                           callback: cm,
-                           renames: gm,
-                           rewrites: Ym
+                           return pU
+                         }))].find((UU => void 0 !== UU && UU.source === pU && UU.line === aU))) || void 0 === HU ? void 0 : HU.text) && void 0 !== dU ? dU : null
+                       }
+ 
+                       function EN(UU, pU, aU) {
+                         var EU;
+                         if (null === pU || null === aU || void 0 === aU) return null;
+                         const {
+                           source: cU
+                         } = pU.at;
+                         if (!aU.sources.some((UU => {
+                             let {
+                               name: pU,
+                               kind: aU
+                             } = UU;
+                             return pU === cU && "file" === aU
+ ... (6 more added lines; see GitHub link above)
```

#### 1310. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19634-L19635` → after: `L21045-L21050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21045-L21050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21045-L21050) · [Before (L19634-L19635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19634-L19635)

```diff
-                       if (Zm.length > 0 || Jm.length + Am.length > nd) {
-                         const mm = [...Zm, ...tm.map((mm => {
+                         if (0 === UU.join.length) return [XU, pU];
+                         if ("insert" === pU.kind && "onPlayerJoin" === pU.name) return [XU, {
+                           ...pU,
+                           added: [...UU.join, ...pU.added]
+                         }];
+                         const dU = null === (EU = aU.callbacks.find((UU => {
```

#### 1311. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19639-L19646` → after: `L21054-L21057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21054-L21057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21054-L21057) · [Before (L19639-L19646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19639-L19646)

```diff
-                           return xm
-                         }))];
-                         return {
-                           ...km,
-                           added: null,
-                           tiers: [...Pm, "note"],
-                           unresolved: [...new Set(mm)]
-                         }
+                           return "onPlayerJoin" === pU
+                         }))) || void 0 === EU ? void 0 : EU.body;
+                         if (void 0 === dU || dU.at.source !== cU) return null;
+                         return [XU, ...[HZ("onPlayerJoin", dU, UU.join), pU].sort(((UU, pU) => UU.at.line - pU.at.line))]
```

#### 1312. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19648-L19652` → after: `L21059-L21073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21059-L21073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21059-L21073) · [Before (L19648-L19652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19648-L19652)

```diff
-                       return Jm.length > 0 && Pm.push(1 === Jm.length && 0 === Am.length ? "addedLine" : "addedLines"), {
-                         ...km,
-                         added: 0 === Jm.length ? null : {
-                           top: Jm,
-                           join: Am
+                       var cN = aU(10417);
+                       const XN = {
+                           one: 1,
+                           two: 2,
+                           three: 3,
+                           four: 4,
+                           five: 5,
+                           six: 6,
+                           seven: 7,
+                           eight: 8,
+                           nine: 9,
+                           ten: 10,
+                           fifteen: 15,
+                           twenty: 20,
+                           thirty: 30
```

#### 1313. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19654-L19655` → after: `L21075-L21079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21075-L21079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21075-L21079) · [Before (L19654-L19655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19654-L19655)

```diff
-                         tiers: Pm,
-                         unresolved: []
+                         dN = `(\\d+|${Object.keys(XN).join("|")})`;
+ 
+                       function HN(UU) {
+                         var pU;
+                         return null !== (pU = XN[UU.toLowerCase()]) && void 0 !== pU ? pU : Number(UU)
```

#### 1314. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19657` → after: `L21081-L21083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21081-L21083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21081-L21083) · [Before (L19657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19657)

```diff
-                     }
+                       const sN = /^- Stayed for (\d+) minutes or more: (\d+)% of sessions, so (\d+)% left\b[^(]*\(median custom game: (\d+)%/,
+                         hN = /^- Played (\d+) minutes or more: (\d+)% of sessions\b[^(]*\(median custom game: (\d+)%/,
+                         DN = /\bTarget to aim for: \d+(?:\.\d+)?% -> (\d+(?:\.\d+)?)% of sessions still going after (\d+) minutes?\b/;
```

#### 1315. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19659-L19669` → after: `L21085-L21141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21085-L21141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21085-L21141) · [Before (L19659-L19669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19659-L19669)

```diff
-                     function od(mm, xm, Qm) {
-                       var am, Xm, Om, nm, gm;
-                       return null !== (nm = null === (gm = [...[...mm.callbacks, ...null !== (am = mm.functions) && void 0 !== am ? am : []].map((mm => {
-                         let {
-                           body: xm
-                         } = mm;
-                         return null === xm || void 0 === xm ? void 0 : xm.at
-                       })), ...[...mm.constants, ...null !== (Xm = mm.messages) && void 0 !== Xm ? Xm : [], ...null !== (Om = mm.calls) && void 0 !== Om ? Om : []].map((mm => {
-                         let {
-                           at: xm
-                         } = mm;
+                       function vN(UU) {
+                         const pU = new Map,
+                           aU = new Map;
+                         let EU = null;
+                         for (const dU of UU.split(/\r?\n/)) {
+                           var cU;
+                           const UU = sN.exec(dU);
+                           null !== UU && pU.set(Number(UU[1]), {
+                             stayed: Number(UU[2]),
+                             left: Number(UU[3]),
+                             otherStayed: [Number(UU[4])]
+                           });
+                           const HU = hN.exec(dU);
+                           if (null !== HU) {
+                             const UU = Number(HU[2]);
+                             pU.set(Number(HU[1]), {
+ ... (41 more added lines; see GitHub link above)
```

#### 1316. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19671-L19672` → after: `L21143-L21149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21143-L21149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21143-L21149) · [Before (L19671-L19672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19671-L19672)

```diff
-                       }))].find((mm => void 0 !== mm && mm.source === xm && mm.line === Qm))) || void 0 === gm ? void 0 : gm.text) && void 0 !== nm ? nm : null
-                     }
+                       }
+                       const AN = /^(?:before|within|by|in the first|in under|under|less than)$/i,
+                         nN = /^(?:past|after|over|beyond|longer than|more than|at least|for|until|to)$/i,
+                         MN = /^(?:before|within|by|in the first|in under|under|past|after|over|beyond|in|at)$/i,
+                         KN = /^(?:at|to|for|until|around)$/i,
+                         VN = "before|within|by|in the first|in under|under|less than|past|after|over|beyond|longer than|more than|at least|for|until|to|at|in|around",
+                         bN = new RegExp(`\\b(?:(${VN})\\s+)?(?:the\\s+)?(first[\\s-]+)?${dN}[\\s-]*(?:minutes?|mins?)\\b(\\s+or\\s+(?:more|longer))?(\\s+mark\\b)?`, "gi");
```

#### 1317. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19674-L19732` → after: `L21151-L21153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21151-L21153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21151-L21153) · [Before (L19674-L19732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19674-L19732)

```diff
-                     function Sd(mm, xm, Qm) {
-                       var am;
-                       if (null === xm || null === Qm || void 0 === Qm) return null;
-                       const {
-                         source: Xm
-                       } = xm.at;
-                       if (!Qm.sources.some((mm => {
-                           let {
-                             name: xm,
-                             kind: Qm
-                           } = mm;
-                           return xm === Xm && "file" === Qm
-                         }))) return null;
-                       const Om = {
-                         kind: "top",
-                         source: Xm,
- ... (43 more removed lines; see GitHub link above)
+                       function CN(UU) {
+                         return void 0 !== UU[1] || void 0 !== UU[2] || /^the\s/i.test(UU[0]) || !(0, od.c)(UU, "\\d.,")
+                       }
```

#### 1318. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19734-L19740` → after: `L21155-L21159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21155-L21159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21155-L21159) · [Before (L19734-L19740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19734-L19740)

```diff
-                     function sd(mm) {
-                       var xm;
-                       return null !== (xm = rd[mm.toLowerCase()]) && void 0 !== xm ? xm : Number(mm)
-                     }
-                     const Gd = /^- Stayed for (\d+) minutes or more: (\d+)% of sessions, so (\d+)% left\b[^(]*\(median custom game: (\d+)%/,
-                       fd = /^- Played (\d+) minutes or more: (\d+)% of sessions\b[^(]*\(median custom game: (\d+)%/,
-                       hd = /\bTarget to aim for: \d+(?:\.\d+)?% -> (\d+(?:\.\d+)?)% of sessions still going after (\d+) minutes?\b/;
+                       function rN(UU) {
+                         return (0, od.e)(UU, bN, CN)
+                       }
+                       const TN = new RegExp(`\\b(?:(${VN}|during)\\s+)?(?:the\\s+|that\\s+|your\\s+)?first[\\s-]+minute\\b`, "gi"),
+                         fN = new RegExp(`\\b(?:(${VN})\\s+)?minute\\s+${dN}\\b(?!\\s?%)`, "gi");
```

#### 1319. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19742-L19760` → after: `L21161-L21177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21161-L21177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21161-L21177) · [Before (L19742-L19760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19742-L19760)

```diff
-                     function Ud(mm) {
-                       const xm = new Map,
-                         Qm = new Map;
-                       let am = null;
-                       for (const nm of mm.split(/\r?\n/)) {
-                         var Xm;
-                         const mm = Gd.exec(nm);
-                         null !== mm && xm.set(Number(mm[1]), {
-                           stayed: Number(mm[2]),
-                           left: Number(mm[3]),
-                           otherStayed: [Number(mm[4])]
-                         });
-                         const gm = fd.exec(nm);
-                         if (null !== gm) {
-                           const mm = Number(gm[2]);
-                           xm.set(Number(gm[1]), {
- ... (3 more removed lines; see GitHub link above)
+                       function WN(UU, pU, aU) {
+                         return aU || nN.test(UU) ? "stayed" : pU || AN.test(UU) ? "left" : null
+                       }
+ 
+                       function qN(UU) {
+                         const pU = [];
+                         for (const XU of rN(UU)) {
+                           var aU;
+                           const UU = null !== (aU = XU[1]) && void 0 !== aU ? aU : "";
+                           pU.push({
+                             minute: HN(XU[3]),
+                             start: XU.index,
+                             end: XU.index + XU[0].length,
+                             side: WN(UU, void 0 !== XU[2], void 0 !== XU[4]),
+                             isRemovable: MN.test(UU) && void 0 === XU[4] && void 0 === XU[5],
+                             isShareTime: !KN.test(UU) && void 0 === XU[5],
+ ... (1 more added lines; see GitHub link above)
```

#### 1320. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19763-L19773` → after: `L21180-L21191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21180-L21191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21180-L21191) · [Before (L19763-L19773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19763-L19773)

```diff
-                         const Ym = hd.exec(nm);
-                         null !== Ym && Qm.set(Number(Ym[2]), Number(Ym[1]));
-                         const cm = nm.split("|").map((mm => mm.trim()));
-                         if ("Still playing after" === cm[1]) {
-                           const mm = mm => cm.findIndex((xm => mm.test(xm)));
-                           am = {
-                             stayed: mm(/^this game: still/i),
-                             left: mm(/^this game: left/i),
-                             typical: mm(/^median.*still/i)
-                           };
-                           continue
+                         for (const XU of UU.matchAll(TN)) {
+                           var EU;
+                           const UU = null !== (EU = XU[1]) && void 0 !== EU ? EU : "";
+                           pU.push({
+                             minute: 1,
+                             start: XU.index,
+                             end: XU.index + XU[0].length,
+                             side: nN.test(UU) ? "stayed" : /^(?:in|within|during|by)$/i.test(UU) ? "left" : null,
+                             isRemovable: /^(?:in|within|during)$/i.test(UU),
+                             isShareTime: !KN.test(UU),
+                             isFirstMinute: !0
+                           })
```

#### 1321. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19775-L19784` → after: `L21193-L21211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21193-L21211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21193-L21211) · [Before (L19775-L19784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19775-L19784)

```diff
-                         nm.startsWith("|") || (am = null);
-                         const Km = /^(\d+) min$/.exec(null !== (Xm = cm[1]) && void 0 !== Xm ? Xm : "");
-                         if (null === am || null === Km) continue;
-                         const ym = mm => {
-                             var xm;
-                             const Qm = /^(\d+(?:\.\d+)?)%$/.exec(null !== (xm = cm[mm]) && void 0 !== xm ? xm : "");
-                             return null === Qm ? null : Number(Qm[1])
-                           },
-                           em = ym(am.stayed),
-                           Fm = ym(am.typical);
+                         for (const XU of UU.matchAll(fN)) {
+                           var cU;
+                           const UU = null !== (cU = XU[1]) && void 0 !== cU ? cU : "";
+                           pU.push({
+                             minute: HN(XU[2]),
+                             start: XU.index,
+                             end: XU.index + XU[0].length,
+                             side: WN(UU, !1, !1),
+                             isRemovable: !1,
+                             isShareTime: !KN.test(UU),
+                             isFirstMinute: !1
+                           })
+                         }
+                         return pU
+                       }
+                       const lN = /\b(?:leave|leaves|left|leaving|quit|quits|quitting|end|ends|ended|ending|drop|drops|dropped|dropping|drop-off|lose|loses|lost|losing|stop|stops|stopped|stopping|gone|give up|gives up|gave up|exit|exits|exited)\b/gi,
+ ... (3 more added lines; see GitHub link above)
```

#### 1322. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19786-L19790` → after: `L21213-L21215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21213-L21215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21213-L21215) · [Before (L19786-L19790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19786-L19790)

```diff
-                         if (null !== em) xm.set(Number(Km[1]), {
-                           stayed: em,
-                           left: null !== (Om = ym(am.left)) && void 0 !== Om ? Om : 100 - em,
-                           otherStayed: null === Fm ? [] : [Fm]
-                         })
+                         const EU = [...UU.matchAll(lN)].map((UU => [UU.index, "left"])).concat([...UU.matchAll(RN)].map((UU => [UU.index, "stayed"]))).sort(((UU, pU) => UU[0] - pU[0])),
+                           cU = pU ? EU.at(-1) : EU[0];
+                         return null !== (aU = null === cU || void 0 === cU ? void 0 : cU[1]) && void 0 !== aU ? aU : null
```

#### 1323. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19792-L19797` → after: `L21217-L21399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21217-L21399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21217-L21399) · [Before (L19792-L19797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19792-L19797)

```diff
-                       for (const [nm, gm] of Qm) {
-                         const mm = xm.get(nm);
-                         void 0 !== mm && xm.set(nm, {
-                           ...mm,
-                           otherStayed: [...mm.otherStayed, gm]
-                         })
+                       const PN = /[,;:!?()\u2014\u2013]|\[\[|\.(?!\d)|\s-\s|\b(?:so|but|and|while|which|because|whereas|compared|versus|vs)\b/gi;
+ 
+                       function IN(UU, pU, aU) {
+                         let EU = 0,
+                           cU = UU.length;
+                         for (const XU of UU.matchAll(PN))
+                           if (!/^and$/i.test(XU[0]) || !/\bbetween\s+\S+\s+$/i.test(UU.slice(0, XU.index)))
+                             if (XU.index + XU[0].length <= pU) EU = XU.index + XU[0].length;
+                             else if (XU.index >= aU) {
+                           cU = XU.index;
+                           break
+                         }
+                         return [EU, cU]
+                       }
+ 
+                       function ZN(UU, pU) {
+ ... (167 more added lines; see GitHub link above)
```

#### 1324. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19799-L19816` → after: `L21401-L21402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21401-L21402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21401-L21402) · [Before (L19799-L19816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19799-L19816)

```diff
-                       return xm
-                     }
-                     const Nd = /^(?:before|within|by|in the first|in under|under|less than)$/i,
-                       wd = /^(?:past|after|over|beyond|longer than|more than|at least|for|until|to)$/i,
-                       Id = /^(?:before|within|by|in the first|in under|under|past|after|over|beyond|in|at)$/i,
-                       Ed = /^(?:at|to|for|until|around)$/i,
-                       Bd = "before|within|by|in the first|in under|under|less than|past|after|over|beyond|longer than|more than|at least|for|until|to|at|in|around",
-                       pd = new RegExp(`\\b(?:(${Bd})\\s+)?(?:the\\s+)?(first[\\s-]+)?${dd}[\\s-]*(?:minutes?|mins?)\\b(\\s+or\\s+(?:more|longer))?(\\s+mark\\b)?`, "gi");
- 
-                     function ld(mm) {
-                       return void 0 !== mm[1] || void 0 !== mm[2] || /^the\s/i.test(mm[0]) || !(0, MO.b)(mm, "\\d.,")
-                     }
-                     const Md = new RegExp(`\\b(?:(${Bd}|during)\\s+)?(?:the\\s+|that\\s+|your\\s+)?first[\\s-]+minute\\b`, "gi"),
-                       Wd = new RegExp(`\\b(?:(${Bd})\\s+)?minute\\s+${dd}\\b(?!\\s?%)`, "gi");
- 
-                     function jd(mm, xm, Qm) {
- ... (2 more removed lines; see GitHub link above)
+                       const XL = /^(?:use|used|start|started|end|ended|join|leave|left|win|lose|reach|open|close|buy|on|off|pure|snapshot|total)$/i,
+                         dL = /\bsessions?\b|^(?:players?|games?|time|minutes?|plays?|rounds?|events?|items?|score)$/i;
```

#### 1325. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19818-L19859` → after: `L21404-L21410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21404-L21410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21404-L21410) · [Before (L19818-L19859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19818-L19859)

```diff
-                     function qd(mm) {
-                       const xm = [];
-                       for (const Om of function(mm) {
-                           return (0, MO.e)(mm, pd, ld)
-                         }(mm)) {
-                         var Qm;
-                         const mm = null !== (Qm = Om[1]) && void 0 !== Qm ? Qm : "";
-                         xm.push({
-                           minute: sd(Om[3]),
-                           start: Om.index,
-                           end: Om.index + Om[0].length,
-                           side: jd(mm, void 0 !== Om[2], void 0 !== Om[4]),
-                           isRemovable: Id.test(mm) && void 0 === Om[4] && void 0 === Om[5],
-                           isShareTime: !Ed.test(mm) && void 0 === Om[5],
-                           isFirstMinute: !1
-                         })
- ... (26 more removed lines; see GitHub link above)
+                       function HL(UU) {
+                         const pU = (0, nD.p)(UU).trim(),
+                           aU = pU.lastIndexOf(": ");
+                         if (aU <= 0) return [pU];
+                         const EU = pU.slice(0, aU),
+                           cU = pU.slice(aU + 2);
+                         return /^-?\d+$/.test(cU) ? [pU, ...(0, kd.J)(EU, cU)] : /[a-z]{3}/i.test(cU) && !XL.test(cU) ? [pU, EU, cU] : [pU, EU]
```

#### 1326. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19874-L19974` → after: `L21413-L21415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21413-L21415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21413-L21415) · [Before (L19874-L19974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19874-L19974)

```diff
-                     function Hd(mm, xm) {
-                       const Qm = mm.get(nx.h),
-                         am = mm.get(nx.d);
-                       return void 0 === Qm ? [] : xm.isFirstMinute ? [Qm.stayed, ...Qm.otherStayed] : xm.minute === nx.d && void 0 !== am && Qm.stayed > 0 ? [Math.round(100 * am.stayed / Qm.stayed)] : []
-                     }
-                     const ms = /(\d+(?:\.\d+)?)\s?%|(\d{1,3})\s+(?:in|out of)\s+(100|10)(?!\d|[.,]\d)/g,
-                       xs = /^\s*(?:longer|shorter|more|less|fewer|higher|lower|above|below|better|worse|bigger|smaller|faster|slower|points?|increase|decrease|rise|jump|gain)\b/i,
-                       Qs = /(?:->|\u2192|=>|\bto|\bfrom|\bby|\b(?:target|goal|aim)(?:\s+(?:is|of|for))?)\s*(?:the\s+|a\s+)?$/i,
-                       as = /^\s*(?:->|\u2192|=>|to\s+\d)/,
-                       Xs = /\b(?:target|goal|aim|check it worked|below|should|will|want|wants|if)\b/i,
-                       Os = /^[^.!?;,]*?\b(?:should|will)\b/i;
- 
-                     function ns(mm, xm, Qm) {
-                       const [am] = (0, lO.N)(mm, xm, Qm);
-                       return Xs.test(mm.slice(am, xm)) || Os.test(mm.slice(Qm))
-                     }
- ... (85 more removed lines; see GitHub link above)
+                       function sL(UU) {
+                         return `\`?${(0,kd.E)(UU)}\`?(?![\\w]|\\.\\d)`
+                       }
```

#### 1327. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L19976-L20004` → after: `L21417-L21421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21417-L21421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21417-L21421) · [Before (L19976-L20004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L19976-L20004)

```diff
-                     function Ts(mm) {
-                       const xm = new Map,
-                         Qm = new Map,
-                         am = new Map,
-                         Xm = new Set,
-                         Om = (mm, am) => {
-                           var Xm, Om;
-                           const nm = null !== (Xm = Qm.get(Ss(mm))) && void 0 !== Xm ? Xm : mm.trim();
-                           Qm.set(Ss(mm), nm);
-                           const gm = null !== (Om = xm.get(nm)) && void 0 !== Om ? Om : [];
-                           xm.set(nm, gm.includes(am) ? gm : [...gm, am])
-                         };
-                       let nm = null;
-                       for (const Fm of mm.split(/\r?\n/)) {
-                         if (Fm.startsWith("|")) {
-                           var gm, Ym;
- ... (13 more removed lines; see GitHub link above)
+                       function hL(UU, pU) {
+                         const aU = new Map;
+                         for (const dU of pU) {
+                           const UU = HL(dU).filter((UU => !dL.test(UU.trim())));
+                           for (const pU of UU) {
```

#### 1328. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20006-L20007` → after: `L21423-L21425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21423-L21425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21423-L21425) · [Before (L20006-L20007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20006-L20007)

```diff
-                             const xm = -1 === nm.value ? "" : null !== (cm = mm[nm.value]) && void 0 !== cm ? cm : "";
-                             Om("" === xm || "(none)" === xm ? am : `${am}: ${xm}`, Number(Qm[1]))
+                             const UU = EL(pU).replace(/[\s:_]+/g, " "),
+                               cU = null !== (EU = aU.get(UU)) && void 0 !== EU ? EU : [];
+                             aU.set(UU, cU.includes(dU) ? cU : [...cU, dU])
```

#### 1329. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20011-L20016` → after: `L21428-L21437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21428-L21437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21428-L21437) · [Before (L20011-L20016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20011-L20016)

```diff
-                         nm = null;
-                         const mm = Ds.exec(Fm);
-                         if (null !== mm && !mm[1].startsWith("the earliest is "))
-                           for (const am of mm[1].replace(/ and \d+ more$/, "").split(/,\s+(?![^()]*\))/)) {
-                             const mm = Ps.exec(am.trim());
-                             null !== mm && Om(mm[1], Number(mm[2]))
+                         const cU = [],
+                           XU = [...aU].sort(((UU, pU) => pU[0].length - UU[0].length));
+                         for (const [dU, HU] of XU)
+                           for (const pU of (0, od.e)(UU, new RegExp(sL(dU), "gi"), (0, od.l)("\\w`"))) {
+                             const UU = pU.index + pU[0].length;
+                             cU.some((aU => aU.start < UU && pU.index < aU.end)) || cU.push({
+                               start: pU.index,
+                               end: UU,
+                               events: HU
+                             })
```

#### 1330. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20018-L20051` → after: `L21439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21439) · [Before (L20018-L20051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20018-L20051)

```diff
-                         const xm = us.exec(Fm);
-                         null !== xm && Om(xm[1], Number(xm[2]));
-                         for (const Xm of Fm.matchAll(ts)) am.set(`${Ss(Xm[2])} > ${Ss(Xm[3])}`, {
-                           from: Xm[2].trim(),
-                           to: Xm[3].trim(),
-                           minutes: Number(Xm[1])
-                         });
-                         const Qm = Zs.exec(Fm);
-                         if (null !== Qm) {
-                           var Km, ym;
-                           const [mm, xm] = [Qm[1].trim(), Qm[2].trim()];
-                           Xm.add(mm), Xm.add(xm);
-                           const Om = As.exec(Fm),
-                             nm = `${Ss(mm)} > ${Ss(xm)}`;
-                           am.set(nm, {
-                             from: mm,
- ... (18 more removed lines; see GitHub link above)
+                         return cU.sort(((UU, pU) => UU.start - pU.start))
```

#### 1331. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20066-L20068` → after: `L21442-L21446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21442-L21446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21442-L21446) · [Before (L20066-L20068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20066-L20068)

```diff
-                     function Gs(mm) {
-                       return `\`?${(0,lO.G)(mm)}\`?(?![\\w]|\\.\\d)`
-                     }
+                       function DL(UU, pU) {
+                         var aU, EU;
+                         const cU = 10 ** (null !== (aU = null === (EU = UU.split(".")[1]) || void 0 === EU ? void 0 : EU.length) && void 0 !== aU ? aU : 0);
+                         return Math.round(Number(UU) * cU) === Math.round(pU * cU)
+                       }
```

#### 1332. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20070-L20094` → after: `L21448-L21450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21448-L21450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21448-L21450) · [Before (L20070-L20094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20070-L20094)

```diff
-                     function fs(mm, xm) {
-                       var Qm, am;
-                       const Xm = 10 ** (null !== (Qm = null === (am = mm.split(".")[1]) || void 0 === am ? void 0 : am.length) && void 0 !== Qm ? Qm : 0);
-                       return Math.round(Number(mm) * Xm) === Math.round(xm * Xm)
-                     }
-                     const hs = /^(\s+)(minutes?|mins)\b(?![\s*]+(?:gap|wait|delay|window|break|pause|mark)\b)/i,
-                       Us = /\b(?:a|an|the|this|that|its|their|your)[\s*]+$/i;
- 
-                     function Ns(mm, xm, Qm, am) {
-                       var Xm;
-                       const Om = function(mm, xm) {
-                           const Qm = Math.round(10 * mm) / 10;
-                           return xm.includes(".") ? Qm.toFixed(1) : String(Qm)
-                         }(am, mm.slice(xm, Qm)),
-                         nm = Us.test(mm.slice(0, xm)) ? null : hs.exec(mm.slice(Qm)),
-                         gm = null !== (Xm = null === nm || void 0 === nm ? void 0 : nm[2]) && void 0 !== Xm ? Xm : "",
- ... (9 more removed lines; see GitHub link above)
+                       function vL(UU, pU) {
+                         const aU = Math.round(10 * UU) / 10;
+                         return pU.includes(".") ? aU.toFixed(1) : String(aU)
```

#### 1333. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20096` → after: `L21452-L21453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21452-L21453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21452-L21453) · [Before (L20096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20096)

```diff
-                     }
+                       const AL = /^(\s+)(minutes?|mins)\b(?![\s*]+(?:gap|wait|delay|window|break|pause|mark)\b)/i,
+                         nL = /\b(?:a|an|the|this|that|its|their|your)[\s*]+$/i;
```

#### 1334. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20098-L20125` → after: `L21455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21455) · [Before (L20098-L20125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20098-L20125)

```diff
-                     function ws(mm, xm) {
-                       const Qm = new Set(xm.map(Ss));
-                       return [...new Set([...mm.minutes].flatMap((mm => {
-                         let [xm, am] = mm;
-                         return Qm.has(Ss(xm)) ? am : []
-                       })))]
-                     }
-                     const Is = "[\\s*]",
-                       Es = `(?:${Is}+(?:event|events|timing|time|purchase|purchases|rescue|rescues|death|deaths|kill|kills|quickly|early|usually|first|often|only|typically|then|now|already|is|are|was))*`,
-                       Bs = /\b(?:event|events|timing|time|purchases?|rescues?|deaths?|kills?)\b/i,
-                       ps = new RegExp(`^${Es}${Is}+(?:happens?|happened|fires?|fired|triggers?|triggered|comes?|came|occurs?|occurred|logged|starts?|started|begins?|began|arrives?|averages?|bought|reached|rescued|collected|shows up)(?:${Is}+(?:quickly|early))?(?:${Is}+(?:at|aroun … [truncated]
-                       ls = new RegExp(`^${Es}${Is}+(?:at|around|about)${Is}+$`, "i"),
-                       Ms = /(?:\b(?:buy|buys|buying|bought|reach|reaches|reaching|reached|hit|hits|hitting|get|gets|getting|got|trigger|triggers|triggering|triggered|fires|logs|use|uses|using|used|rescue|rescues|rescued)\s+(?:(?:the|a|an|their|your|its)\s+)?(?:first\s+)?|\bevents … [truncated]
-                       Ws = new RegExp(`^(?:(${Vs})[\\s-]*(?:minutes?|mins?|min)\\b|minute\\s+(${Vs})\\b)`, "i"),
-                       qs = /^\s+(?:in\b|into a game\b|on average\b)/i,
-                       zs = new RegExp(`^(\\s*\\(\\s*(?:(?:avg\\.?|average)(?:\\s+time)?|about|around|at|~)?\\s*)(${Vs})\\s*(?:minutes?|mins?|min)\\s*(?:in|into a game|avg|average|on average)?\\s*\\)`, "i"),
- ... (12 more removed lines; see GitHub link above)
+                       function ML(UU, pU, aU, EU) {
```

#### 1335. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20127-L20142` → after: `L21457-L21582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21457-L21582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21457-L21582) · [Before (L20127-L20142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20127-L20142)

```diff
-                         const Xm = /^\s+(?:and|to)\s+/i.exec(mm.slice(Qm.end)),
-                           Om = mm.slice(0, Qm.start).replace(/the\s+$/i, "");
-                         if (null === Xm || 1 !== Qm.events.length || !aG.test(Om)) return [];
-                         const nm = Qm.events[0],
-                           gm = Qm.end + Xm[0].length,
-                           Ym = xm.find((mm => mm.start === gm)),
-                           cm = void 0 === Ym ? /^(\d+)(?![\w.])/.exec(mm.slice(gm)) : null,
-                           Km = /^(.+): \d+$/.exec(nm),
-                           ym = 1 === (null === Ym || void 0 === Ym ? void 0 : Ym.events.length) ? Ym.events[0] : null !== cm && null !== Km ? `${Km[1]}: ${cm[1]}` : null;
-                         if (null === ym) return [];
-                         const em = null !== (am = null === Ym || void 0 === Ym ? void 0 : Ym.end) && void 0 !== am ? am : gm + cm[0].length,
-                           Fm = !/\bbetween\s+$/i.test(Om),
-                           bm = /\bmedian\b/i.test(mm),
-                           Vm = QG.exec(Om);
-                         if (null !== Vm) {
-                           const mm = Vm.index + Vm[0].indexOf(Vm[1]);
+                         const XU = vL(EU, UU.slice(pU, aU)),
+                           dU = nL.test(UU.slice(0, pU)) ? null : AL.exec(UU.slice(aU)),
+                           HU = null !== (cU = null === dU || void 0 === dU ? void 0 : dU[2]) && void 0 !== cU ? cU : "",
+                           sU = "1" === XU ? HU.replace(/s$/i, "") : /^minute$/i.test(HU) ? `${HU}s` : HU;
+                         return null === dU || sU === HU ? {
+                           start: pU,
+                           end: aU,
+                           text: XU
+                         } : {
+                           start: pU,
+                           end: aU + dU[0].length,
+                           text: `${XU}${dU[1]}${sU}`
+                         }
+                       }
+ 
+                       function KL(UU, pU) {
+ ... (110 more added lines; see GitHub link above)
```

#### 1336. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20150` → after: `L21590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21590) · [Before (L20150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20150)

```diff
-                             isTrail: !1,
+                             isTrail: !0,
```

#### 1337. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20153-L20189` → after: `L21593-L21595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21593-L21595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21593-L21595) · [Before (L20153-L20189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20153-L20189)

```diff
-                         }
-                         const Dm = XG.exec(mm.slice(em));
-                         if (null === Dm) return [];
-                         const um = em + Dm[0].lastIndexOf(Dm[1]);
-                         return [{
-                           from: nm,
-                           to: ym,
-                           figure: Dm[1],
-                           start: um,
-                           end: um + Dm[1].length,
-                           isOrdered: Fm,
-                           isTrail: !0,
-                           isMedian: bm
-                         }]
-                       }))
-                     }
- ... (21 more removed lines; see GitHub link above)
+                         }))
+                       }
+                       const LL = new RegExp(`^[^.,;:!?()\\d]{0,40}?\\b(${kN})[\\s-]*(?:minutes?|mins?|min)\\s+later\\b`, "i");
```

#### 1338. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20191-L20207` → after: `L21597-L21614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21597-L21614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21597-L21614) · [Before (L20191-L20207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20191-L20207)

```diff
-                     function YG(mm, xm) {
-                       var Qm;
-                       const am = mm.steps.find((mm => {
-                         const [Qm, am] = [Ss(mm.from), Ss(mm.to)];
-                         return Qm === Ss(xm.from) && am === Ss(xm.to) || !xm.isOrdered && Qm === Ss(xm.to) && am === Ss(xm.from)
-                       }));
-                       if (void 0 !== am && null === am.minutes) return {
-                         step: null,
-                         difference: null
-                       };
-                       const Xm = ws(mm, [xm.from]),
-                         Om = ws(mm, [xm.to]),
-                         nm = 1 === Xm.length && 1 === Om.length ? Math.round(10 * (Om[0] - Xm[0])) / 10 : null,
-                         gm = null === nm || xm.isOrdered ? nm : Math.abs(nm);
-                       return {
-                         step: null !== (Qm = null === am || void 0 === am ? void 0 : am.minutes) && void 0 !== Qm ? Qm : null,
- ... (1 more removed lines; see GitHub link above)
+                       function GL(UU, pU) {
+                         return pU.flatMap(((aU, EU) => {
+                           const cU = LL.exec(UU.slice(aU.end)),
+                             XU = UU.slice(0, aU.start).search(/[.!?](?!\d)(?:[^.!?]|\d\.(?=\d))*$/),
+                             dU = pU.slice(0, EU).filter((UU => UU.start > XU && UU.events.join() !== aU.events.join())).at(-1);
+                           if (null === cU || void 0 === dU || 1 !== dU.events.length || 1 !== aU.events.length) return [];
+                           const HU = aU.end + cU[0].lastIndexOf(cU[1]);
+                           return [{
+                             from: dU.events[0],
+                             to: aU.events[0],
+                             figure: cU[1],
+                             start: HU,
+                             end: HU + cU[1].length,
+                             isOrdered: !0,
+                             isTrail: !1,
+                             isMedian: !1
+ ... (2 more added lines; see GitHub link above)
```

#### 1339. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20215-L20235` → after: `L21617-L21639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21617-L21639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21617-L21639) · [Before (L20215-L20235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20215-L20235)

```diff
-                     function eG(mm, xm, Qm) {
-                       return xm.flatMap((xm => {
-                         var am, Xm, Om, nm;
-                         const gm = KG.exec(mm.slice(0, xm.start)),
-                           Ym = yG.exec(mm.slice(xm.end)),
-                           cm = ws(Qm, xm.events);
-                         if (null === gm || null === Ym || 1 !== cm.length) return [];
-                         const Km = gm.index,
-                           ym = mm.slice(mm.lastIndexOf(". ", Km) + 1, Km),
-                           em = vG.exec(ym);
-                         if (null === em || !cG.test(ym)) return [];
-                         const Fm = Number(null !== (am = null !== (Xm = em[1]) && void 0 !== Xm ? Xm : em[3]) && void 0 !== am ? am : 0),
-                           bm = Number(null !== (Om = null !== (nm = em[2]) && void 0 !== nm ? nm : em[4]) && void 0 !== Om ? Om : 1),
-                           Vm = cm[0];
-                         return Vm > bm || Vm < Fm - (/^after$/i.test(gm[1]) ? .5 : 0) ? [{
-                           start: Km,
- ... (5 more removed lines; see GitHub link above)
+                       function SL(UU, pU) {
+                         var aU;
+                         const EU = UU.steps.find((UU => {
+                           const [aU, EU] = [EL(UU.from), EL(UU.to)];
+                           return aU === EL(pU.from) && EU === EL(pU.to) || !pU.isOrdered && aU === EL(pU.to) && EU === EL(pU.from)
+                         }));
+                         if (void 0 !== EU && null === EU.minutes) return {
+                           step: null,
+                           difference: null
+                         };
+                         const cU = KL(UU, [pU.from]),
+                           XU = KL(UU, [pU.to]),
+                           dU = 1 === cU.length && 1 === XU.length ? Math.round(10 * (XU[0] - cU[0])) / 10 : null,
+                           HU = null === dU || pU.isOrdered ? dU : Math.abs(dU);
+                         return {
+                           step: null !== (aU = null === EU || void 0 === EU ? void 0 : EU.minutes) && void 0 !== aU ? aU : null,
+ ... (7 more added lines; see GitHub link above)
```

#### 1340. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20237-L20287` → after: `L21641-L21660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21641-L21660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21641-L21660) · [Before (L20237-L20287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20237-L20287)

```diff
-                     function FG(mm, xm, Qm) {
-                       if (0 === xm.minutes.size) return [];
-                       const am = (mm, xm) => Qm.every((Qm => {
-                           let [am, Xm] = Qm;
-                           return Xm <= mm || am >= xm
-                         })),
-                         Xm = function(mm, xm) {
-                           const Qm = new Map;
-                           for (const nm of xm) {
-                             const mm = ss(nm).filter((mm => !ds.test(mm.trim())));
-                             for (const xm of mm) {
-                               var am;
-                               const mm = Ss(xm).replace(/[\s:_]+/g, " "),
-                                 Xm = null !== (am = Qm.get(mm)) && void 0 !== am ? am : [];
-                               Qm.set(mm, Xm.includes(nm) ? Xm : [...Xm, nm])
-                             }
- ... (35 more removed lines; see GitHub link above)
+                       function tL(UU, pU, aU) {
+                         return pU.flatMap((pU => {
+                           var EU, cU, XU, dU;
+                           const HU = eL.exec(UU.slice(0, pU.start)),
+                             sU = QL.exec(UU.slice(pU.end)),
+                             hU = KL(aU, pU.events);
+                           if (null === HU || null === sU || 1 !== hU.length) return [];
+                           const DU = HU.index,
+                             vU = UU.slice(UU.lastIndexOf(". ", DU) + 1, DU),
+                             AU = iL.exec(vU);
+                           if (null === AU || !jL.test(vU)) return [];
+                           const nU = Number(null !== (EU = null !== (cU = AU[1]) && void 0 !== cU ? cU : AU[3]) && void 0 !== EU ? EU : 0),
+                             MU = Number(null !== (XU = null !== (dU = AU[2]) && void 0 !== dU ? dU : AU[4]) && void 0 !== XU ? XU : 1),
+                             KU = hU[0];
+                           return KU > MU || KU < nU - (/^after$/i.test(HU[1]) ? .5 : 0) ? [{
+                             start: DU,
+ ... (4 more added lines; see GitHub link above)
```

#### 1341. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20289-L20348` → after: `L21662-L21688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21662-L21688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21662-L21688) · [Before (L20289-L20348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20289-L20348)

```diff
-                       const gm = new Set(nm.map((mm => mm.start)));
-                       for (const Ym of function(mm, xm) {
-                           return xm.flatMap((xm => {
-                             var Qm, am, Xm, Om;
-                             const nm = mm.slice(xm.end),
-                               gm = new RegExp(`^${Es}`, "i").exec(nm)[0],
-                               Ym = zs.exec(nm.slice(gm.length));
-                             if (null !== Ym) {
-                               const mm = xm.end + gm.length,
-                                 Qm = mm + Ym[1].length;
-                               return [{
-                                 events: xm.events,
-                                 figure: Ym[2],
-                                 start: Qm,
-                                 end: Qm + Ym[2].length,
-                                 dropStart: mm,
- ... (44 more removed lines; see GitHub link above)
+ 
+                       function JL(UU, pU, aU) {
+                         if (0 === pU.minutes.size) return [];
+                         const EU = (UU, pU) => aU.every((aU => {
+                             let [EU, cU] = aU;
+                             return cU <= UU || EU >= pU
+                           })),
+                           cU = hL(UU, [...pU.minutes.keys(), ...pU.unTimed]),
+                           XU = [],
+                           dU = [...NL(UU, cU), ...GL(UU, cU)];
+                         for (const sU of dU) {
+                           const {
+                             step: aU,
+                             difference: cU
+                           } = SL(pU, sU), dU = [aU, cU].some((UU => null !== UU && DL(sU.figure, UU)));
+                           if (!EU(sU.start, sU.end) || dU || null === aU && null === cU) continue;
+ ... (11 more added lines; see GitHub link above)
```

#### 1342. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20350-L20351` → after: `L21690-L21709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21690-L21709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21690-L21709) · [Before (L20350-L20351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20350-L20351)

```diff
-                           });
-                           continue
+                           })
+                         }
+                         const HU = new Set(dU.map((UU => UU.start)));
+                         for (const sU of PL(UU, cU)) {
+                           const aU = IL.test(UU.slice(Math.max(0, sU.start - 12), sU.start)),
+                             cU = ZL.test(UU.slice(sU.end));
+                           if (!EU(sU.start, sU.end) || aU || cU || HU.has(sU.start)) continue;
+                           const dU = KL(pU, sU.events);
+                           if (0 === dU.length) {
+                             -1 !== sU.dropStart && EU(sU.dropStart, sU.dropEnd) && XU.push({
+                               start: sU.dropStart,
+                               end: sU.dropEnd,
+                               text: ""
+                             });
+                             continue
+                           }
+ ... (4 more added lines; see GitHub link above)
```

#### 1343. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20353-L20356` → after: `L21711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21711) · [Before (L20353-L20356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20353-L20356)

```diff
-                         const cm = nm.some((mm => fs(Ym.figure, mm))),
-                           [Km] = (0, lO.N)(mm, Ym.start, Ym.end),
-                           ym = mG.test(mm.slice(Km, Ym.start)) || xG.test(mm.slice(Ym.end));
-                         1 !== nm.length || cm || ym || ns(mm, Ym.start, Ym.end) || Om.push(Ns(mm, Ym.start, Ym.end, nm[0]))
+                         return [...XU, ...tL(UU, cU, pU)]
```

#### 1344. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20358-L20370` → after: `L21713-L21718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21713-L21718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21713-L21718) · [Before (L20358-L20370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20358-L20370)

```diff
-                       return [...Om, ...eG(mm, Xm, xm)]
-                     }
-                     const bG = /(\d{1,3}(?:,\d{3})+|\d+)(?![\w%]|[.,:/-]\d)/g,
-                       VG = /\bsince logging began\b|\ball[- ]time\b/i,
-                       DG = /\b(?:past week|last 7 days|this week)\b/i,
-                       uG = /\((?:last 7 days|past week|this week)\b[^)]*\)/gi,
-                       PG = /(\d{1,3}(?:,\d{3})+|\d+)(?=\s+players\b)/g,
-                       tG = /\b[a-z_]+:\s+[\w ]{1,40}?\s$/;
- 
-                     function JG(mm) {
-                       const xm = mm.input.slice(0, mm.index);
-                       return tG.test(xm) && !/\bof\s$/.test(xm)
-                     }
+                       const yL = /(\d{1,3}(?:,\d{3})+|\d+)(?![\w%]|[.,:/-]\d)/g,
+                         kL = /\bsince logging began\b|\ball[- ]time\b/i,
+                         oL = /\b(?:past week|last 7 days|this week)\b/i,
+                         gL = /\((?:last 7 days|past week|this week)\b[^)]*\)/gi,
+                         mL = /(\d{1,3}(?:,\d{3})+|\d+)(?=\s+players\b)/g,
+                         wL = /\b[a-z_]+:\s+[\w ]{1,40}?\s$/;
```

#### 1345. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20372-L20387` → after: `L21720-L21723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21720-L21723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21720-L21723) · [Before (L20372-L20387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20372-L20387)

```diff
-                     function AG(mm) {
-                       return (0, MO.e)(mm, PG, JG)
-                     }
-                     const ZG = /\bsessions per player\b/i,
-                       kG = /^\s*plays back\b/i,
-                       oG = /(\d+(?:\.\d+)?)(%?)/g,
-                       SG = /^\s*times\s+(?:the|as|more|a)\b/i,
-                       TG = /^\s*(?:above|below)\s+(?:the\s+)?(?:median|typical)/i,
-                       rG = /(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?(%)?/g;
- 
-                     function dG(mm) {
-                       var xm, Qm;
-                       const am = mm.replace(/^[\s*_`]+/, "").replace(/^(?:(?:of|the|all|your|my|those|these|in|a|an)\b[\s`*_]*|\d[\d,.]*\s+)+/i, ""),
-                         Xm = null !== (xm = null === (Qm = /^[a-z_]+/i.exec(am)) || void 0 === Qm ? void 0 : Qm[0].toLowerCase()) && void 0 !== xm ? xm : "";
-                       return Xm.length > 3 && Xm.endsWith("s") && !Xm.endsWith("ss") ? Xm.slice(0, -1) : Xm
-                     }
+                       function OL(UU) {
+                         const pU = UU.input.slice(0, UU.index);
+                         return wL.test(pU) && !/\bof\s$/.test(pU)
+                       }
```

#### 1346. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20389-L20391` → after: `L21725-L21733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21725-L21733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21725-L21733) · [Before (L20389-L20391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20389-L20391)

```diff
-                     function sG(mm) {
-                       return (0, MO.e)(mm, bG, (0, MO.k)("\\w.,:/-")).map((mm => Number(mm[1].replace(/,/g, ""))))
-                     }
+                       function UG(UU) {
+                         return (0, od.e)(UU, mL, OL)
+                       }
+                       const pG = /\bsessions per player\b/i,
+                         aG = /^\s*plays back\b/i,
+                         EG = /(\d+(?:\.\d+)?)(%?)/g,
+                         cG = /^\s*times\s+(?:the|as|more|a)\b/i,
+                         XG = /^\s*(?:above|below)\s+(?:the\s+)?(?:median|typical)/i,
+                         dG = /(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?(%)?/g;
```

#### 1347. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20393-L20395` → after: `L21735-L21740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21735-L21740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21735-L21740) · [Before (L20393-L20395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20393-L20395)

```diff
-                     function GG(mm, xm) {
-                       for (const Qm of xm) mm.add(Qm)
-                     }
+                       function HG(UU) {
+                         var pU, aU;
+                         const EU = UU.replace(/^[\s*_`]+/, "").replace(/^(?:(?:of|the|all|your|my|those|these|in|a|an)\b[\s`*_]*|\d[\d,.]*\s+)+/i, ""),
+                           cU = null !== (pU = null === (aU = /^[a-z_]+/i.exec(EU)) || void 0 === aU ? void 0 : aU[0].toLowerCase()) && void 0 !== pU ? pU : "";
+                         return cU.length > 3 && cU.endsWith("s") && !cU.endsWith("ss") ? cU.slice(0, -1) : cU
+                       }
```

#### 1348. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20397-L20401` → after: `L21742-L21743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21742-L21743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21742-L21743) · [Before (L20397-L20401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20397-L20401)

```diff
-                     function fG(mm, xm, Qm, am) {
-                       for (const Xm of (0, MO.e)(mm, oG, MO.r)) {
-                         const Om = Number(Xm[1]),
-                           nm = mm.slice(Xm.index + Xm[0].length);
-                         "%" === Xm[2] ? TG.test(nm) && Qm.add(Om) : kG.test(nm) ? am.add(Om) : !Xm[1].includes(".") && !/^\s*times\b/i.test(nm) || SG.test(nm) || xm.add(Om)
+                       function sG(UU) {
+                         return (0, od.e)(UU, yL, (0, od.l)("\\w.,:/-")).map((UU => Number(UU[1].replace(/,/g, ""))))
```

#### 1349. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20405-L20452` → after: `L21746-L21747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21746-L21747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21746-L21747) · [Before (L20405-L20452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20405-L20452)

```diff
-                     function hG(mm) {
-                       const xm = new Set,
-                         Qm = new Set,
-                         am = new Set,
-                         Xm = new Set,
-                         Om = new Set,
-                         nm = new Set;
-                       let gm = !1,
-                         Ym = !1,
-                         cm = new Set,
-                         Km = "";
-                       const ym = new Map;
-                       for (const Vm of (0, MO.e)(mm, rG, MO.r)) {
-                         var em;
-                         const xm = Number(`${Vm[1].replace(/,/g,"")}${null!==(em=Vm[2])&&void 0!==em?em:""}`);
-                         if ("%" === Vm[3] || void 0 === Vm[2] && xm >= 1e3) {
- ... (32 more removed lines; see GitHub link above)
+                       function hG(UU, pU) {
+                         for (const aU of pU) UU.add(aU)
```

#### 1350. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20476-L20499` → after: `L21750-L21796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21750-L21796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21750-L21796) · [Before (L20476-L20499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20476-L20499)

```diff
-                     function HG(mm, xm, Qm, am, Xm) {
-                       var Om;
-                       const nm = mm.slice(0, xm),
-                         gm = mm.slice(xm + Qm),
-                         Ym = () => ({
-                           noun: "sessions",
-                           side: RG(nm, gm, Xm)
-                         });
-                       if (NG.test(gm) || /[+-]$/.test(nm)) return {
-                         noun: "other"
-                       };
-                       const cm = gm.split(/\breached /)[0],
-                         Km = 1 === (null !== (Om = mm.match(/\u2192/g)) && void 0 !== Om ? Om : []).length ? WG.exec(mm) : null,
-                         ym = () => {
-                           var mm, xm, Qm, am, Xm;
-                           return null !== (mm = null !== (xm = null === (Qm = iG.exec(cm)) || void 0 === Qm || null === (am = Qm[1]) || void 0 === am ? void 0 : am.trim()) && void 0 !== xm ? xm : null === Km || void 0 === Km || null === (Xm = Km[1]) || void 0 === Xm ? void 0 : Xm … [truncated]
- ... (8 more removed lines; see GitHub link above)
+                       function DG(UU, pU, aU, EU) {
+                         for (const cU of (0, od.e)(UU, EG, od.r)) {
+                           const XU = Number(cU[1]),
+                             dU = UU.slice(cU.index + cU[0].length);
+                           "%" === cU[2] ? XG.test(dU) && aU.add(XU) : aG.test(dU) ? EU.add(XU) : !cU[1].includes(".") && !/^\s*times\b/i.test(dU) || cG.test(dU) || pU.add(XU)
+                         }
+                       }
+ 
+                       function vG(UU) {
+                         const pU = new Set,
+                           aU = new Set,
+                           EU = new Set,
+                           cU = new Set,
+                           XU = new Set,
+                           dU = new Set;
+                         let HU = !1,
+ ... (31 more added lines; see GitHub link above)
```

#### 1351. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20501-L20504` → after: `L21798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21798) · [Before (L20501-L20504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20501-L20504)

```diff
-                       };
-                       if (EG.test(nm)) {
-                         var Fm, bm, Vm;
-                         const mm = null !== (Fm = null === (bm = [...nm.matchAll(IG)].at(-1)) || void 0 === bm || null === (Vm = bm[1]) || void 0 === Vm ? void 0 : Vm.trim()) && void 0 !== Fm ? Fm : null;
+                         const MU = UU => UU >= 10;
```

#### 1352. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20509-L20510` → after: `L21857-L21870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21857-L21870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21857-L21870) · [Before (L20509-L20510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20509-L20510)

```diff
-                             to: mm,
-                             isLost: !0
+                             to: AU[1].trim(),
+                             isLost: !1
+                           }
+                         };
+                         if (VG.test(dU)) {
+                           var nU, MU, KU;
+                           const UU = null !== (nU = null === (MU = [...dU.matchAll(KG)].at(-1)) || void 0 === MU || null === (KU = MU[1]) || void 0 === KU ? void 0 : KU.trim()) && void 0 !== nU ? nU : null;
+                           return {
+                             noun: "players",
+                             step: {
+                               from: vU(),
+                               to: UU,
+                               isLost: !0
+                             }
```

#### 1353. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20513-L20537` → after: `L21873-L21884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21873-L21884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21873-L21884) · [Before (L20513-L20537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20513-L20537)

```diff
-                       }
-                       const Dm = pG.test(nm) ? BG.exec(gm) : null;
-                       var um, Pm;
-                       if (null !== Dm) return {
-                         noun: "players",
-                         step: {
-                           from: null !== (um = null === Km || void 0 === Km || null === (Pm = Km[1]) || void 0 === Pm ? void 0 : Pm.trim()) && void 0 !== um ? um : null,
-                           to: Dm[1].trim(),
-                           isLost: !1
-                         }
-                       };
-                       const tm = lG.exec(gm);
-                       if (null !== tm) return {
-                         noun: "players",
-                         step: {
-                           from: tm[1].trim(),
- ... (9 more removed lines; see GitHub link above)
+                         const VU = CG.test(dU) ? bG.exec(HU) : null;
+                         var bU, CU;
+                         if (null !== VU) return {
+                           noun: "players",
+                           step: {
+                             from: null !== (bU = null === DU || void 0 === DU || null === (CU = DU[1]) || void 0 === CU ? void 0 : CU.trim()) && void 0 !== bU ? bU : null,
+                             to: VU[1].trim(),
+                             isLost: !1
+                           }
+                         };
+                         const rU = rG.exec(HU);
+                         if (null !== rU) return {
```

#### 1354. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20541` → after: `L21888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21888) · [Before (L20541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20541)

```diff
-                             to: mm,
+                             to: rU[2].trim(),
```

#### 1355. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20564-L20589` → after: `L21919-L21945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21919-L21945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21919-L21945) · [Before (L20564-L20589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20564-L20589)

```diff
-                     function mf(mm) {
-                       const xm = new Map,
-                         Qm = new Set;
-                       let am = "",
-                         Xm = [],
-                         Om = "";
-                       for (const Ym of ub(mm).split(/\r?\n/))
-                         if (Ym.startsWith("#")) am = Ym, Om = Ym;
-                         else {
-                           Ym.startsWith("|") && !Om.startsWith("|") && (Xm = Ym.split("|")), Om = Ym;
-                           for (const mm of (0, MO.e)(Ym, UG, MO.r)) {
-                             var nm, gm;
-                             const Om = Ym.startsWith("|") && null !== (nm = Xm[Ym.slice(0, mm.index).split("|").length - 1]) && void 0 !== nm ? nm : "",
-                               cm = HG(Ym, mm.index, mm[0].length, am, Om),
-                               Km = Number(mm[1]);
-                             if (xm.set(Km, [...null !== (gm = xm.get(Km)) && void 0 !== gm ? gm : [], cm]), "players" === cm.noun && null !== cm.step)
- ... (10 more removed lines; see GitHub link above)
+                       function zG(UU) {
+                         const pU = new Map,
+                           aU = new Set;
+                         let EU = "",
+                           cU = [],
+                           XU = "";
+                         for (const sU of dC(UU).split(/\r?\n/))
+                           if (sU.startsWith("#")) EU = sU, XU = sU;
+                           else {
+                             sU.startsWith("|") && !XU.startsWith("|") && (cU = sU.split("|")), XU = sU;
+                             for (const UU of (0, od.e)(sU, AG, od.r)) {
+                               var dU, HU;
+                               const XU = sU.startsWith("|") && null !== (dU = cU[sU.slice(0, UU.index).split("|").length - 1]) && void 0 !== dU ? dU : "",
+                                 hU = xG(sU, UU.index, UU[0].length, EU, XU),
+                                 DU = Number(UU[1]);
+                               if (pU.set(DU, [...null !== (HU = pU.get(DU)) && void 0 !== HU ? HU : [], hU]), "players" === hU.noun && null !== hU.step)
+ ... (11 more added lines; see GitHub link above)
```

#### 1356. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20591-L20626` → after: `L21947-L21972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21947-L21972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21947-L21972) · [Before (L20591-L20626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20591-L20626)

```diff
-                     }
-                     const xf = /(\d+(?:\.\d+)?)\s?%/g,
-                       Qf = /(\d{1,3})\s+(?:in|out of)\s+(100|10)(?!\d|[.,]\d)/g,
-                       af = "(?:(?:all|your|the|new|those|these|my)\\s+)*",
-                       Xf = new RegExp(`^(\\s+of\\s+)(${af})(players|people)\\b(?!['\u2019])`, "i"),
-                       Of = new RegExp(`^(\\s+of\\s+)(${af})(sessions|plays)\\b(?!['\u2019])`, "i"),
-                       nf = new RegExp(`^(\\s+)(${af})(players|people|kids)\\b(?!['\u2019])`, "i"),
-                       gf = "(?=\\s+(?:(?:for|past|longer|over|beyond|more\\s+than|at least|until)\\b|\\d))",
-                       Yf = [
-                         [/^(\s+)(?:who\s+)?(?:(?:leave|quit)(?:\s+(?:the|your|this)\s+game)?|stop playing|drop off|drop out|give up)\b/i, "end", "left"],
-                         [/^(\s+)(?:who\s+)?(?:left(?:\s+(?:the|your|this)\s+game)?|stopped playing|dropped off|gave up)\b/i, "ended", "left"],
-                         [/^(\s+)(?:(?:leaving|quitting)(?:\s+(?:the|your|this)\s+game)?|stopping|dropping off|dropping out|giving up)\b/i, "ending", "left"],
-                         [new RegExp(`^(\\s+)(?:who\\s+)?(?:stay|play)${gf}`, "i"), "last", "stayed"],
-                         [new RegExp(`^(\\s+)(?:who\\s+)?(?:stayed|played)${gf}`, "i"), "lasted", "stayed"],
-                         [new RegExp(`^(\\s+)(?:staying|playing|continuing to play)${gf}`, "i"), "lasting", "stayed"],
-                         [/^(\s+)(?:who\s+)?(?:keep playing|stay on)\b/i, "keep going", "stayed"],
- ... (20 more removed lines; see GitHub link above)
+                       const BG = /(\d+(?:\.\d+)?)\s?%/g,
+                         uG = /(\d{1,3})\s+(?:in|out of)\s+(100|10)(?!\d|[.,]\d)/g,
+                         YG = "(?:(?:all|your|the|new|those|these|my)\\s+)*",
+                         NG = new RegExp(`^(\\s+of\\s+)(${YG})(players|people)\\b(?!['\u2019])`, "i"),
+                         LG = new RegExp(`^(\\s+of\\s+)(${YG})(sessions|plays)\\b(?!['\u2019])`, "i"),
+                         GG = new RegExp(`^(\\s+)(${YG})(players|people|kids)\\b(?!['\u2019])`, "i"),
+                         SG = "(?=\\s+(?:(?:for|past|longer|over|beyond|more\\s+than|at least|until)\\b|\\d))",
+                         iG = [
+                           [/^(\s+)(?:who\s+)?(?:(?:leave|quit)(?:\s+(?:the|your|this)\s+game)?|stop playing|drop off|drop out|give up)\b/i, "end", "left"],
+                           [/^(\s+)(?:who\s+)?(?:left(?:\s+(?:the|your|this)\s+game)?|stopped playing|dropped off|gave up)\b/i, "ended", "left"],
+                           [/^(\s+)(?:(?:leaving|quitting)(?:\s+(?:the|your|this)\s+game)?|stopping|dropping off|dropping out|giving up)\b/i, "ending", "left"],
+                           [new RegExp(`^(\\s+)(?:who\\s+)?(?:stay|play)${SG}`, "i"), "last", "stayed"],
+                           [new RegExp(`^(\\s+)(?:who\\s+)?(?:stayed|played)${SG}`, "i"), "lasted", "stayed"],
+                           [new RegExp(`^(\\s+)(?:staying|playing|continuing to play)${SG}`, "i"), "lasting", "stayed"],
+                           [/^(\s+)(?:who\s+)?(?:keep playing|stay on)\b/i, "keep going", "stayed"],
+                           [/^(\s+)(?:who\s+)?(?:make it|get) past\b/i, "last past", "stayed"],
+ ... (10 more added lines; see GitHub link above)
```

#### 1357. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20628-L20636` → after: `L21974-L21991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21974-L21991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21974-L21991) · [Before (L20628-L20636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20628-L20636)

```diff
-                     function tf(mm, xm) {
-                       var Qm, am;
-                       const Xm = 10 ** (null !== (Qm = null === (am = xm.split(".")[1]) || void 0 === am ? void 0 : am.length) && void 0 !== Qm ? Qm : 0),
-                         Om = Math.round(Number(xm) * Xm);
-                       return [...mm.shares].flatMap((mm => {
-                         let [xm, Qm] = mm;
-                         return Math.round(xm * Xm) === Om ? Qm : []
-                       }))
-                     }
+                       function kG(UU) {
+                         return `${UU.split(/[\s:]+/).filter((UU=>""!==UU)).map(kd.j).join("[`:\\s]+")}(?![\\w])`}function oG(UU,pU,aU){return(0,od.e)(UU,new RegExp(kG(pU),aU),(0,od.l)("\\w"))}function gG(UU,pU){return oG(UU,pU,"i").length>0}function mG(UU,pU){const aU=oG(pU,UU,"g … [truncated]
+                         "===pU[UU.index-1]&&"
+                         `"===pU[UU.index+UU[0].length],cU=aU.find((UU=>!EU(UU)));if(void 0!==cU)return cU[0];if(void 0!==aU[0])return`\
+                         `${aU[0][0]}\``;
+                         const XU = /^(.+?):\s*(\d+)$/.exec(UU);
+                         return null === XU ? `\`${UU}\`` : `${XU[1]} ${XU[2]}`
+                       }
+ 
+                       function wG(UU, pU) {
+                         var aU, EU;
+                         const cU = 10 ** (null !== (aU = null === (EU = pU.split(".")[1]) || void 0 === EU ? void 0 : EU.length) && void 0 !== aU ? aU : 0),
+                           XU = Math.round(Number(pU) * cU);
+                         return [...UU.shares].flatMap((UU => {
+                           let [pU, aU] = UU;
+                           return Math.round(pU * cU) === XU ? aU : []
+ ... (2 more added lines; see GitHub link above)
```

#### 1358. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20638-L20641` → after: `L21993-L21998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR21993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L21993-L21998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L21993-L21998) · [Before (L20638-L20641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20638-L20641)

```diff
-                     function Jf(mm) {
-                       const xm = new Set(mm.map((mm => mm.noun)));
-                       return 1 === xm.size ? [...xm][0] : null
-                     }
+                       function OG(UU, pU, aU) {
+                         return "100" === aU ? wG(UU, pU) : [...UU.shares].flatMap((UU => {
+                           let [aU, EU] = UU;
+                           return Math.round(aU / 10) === Number(pU) ? EU : []
+                         }))
+                       }
```

#### 1359. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20643-L20645` → after: `L22000-L22003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22000-L22003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22000-L22003) · [Before (L20643-L20645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20643-L20645)

```diff
-                     function Af(mm) {
-                       return mm.toLowerCase().replace(/[`:]/g, " ").replace(/\s+/g, " ").trim()
-                     }
+                       function US(UU) {
+                         const pU = new Set(UU.map((UU => UU.noun)));
+                         return 1 === pU.size ? [...pU][0] : null
+                       }
```

#### 1360. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20647-L20662` → after: `L22005-L22007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22005-L22007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22005-L22007) · [Before (L20647-L20662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20647-L20662)

```diff
-                     function Zf(mm) {
-                       var xm;
-                       const Qm = mm.flatMap((mm => "players" === mm.noun && null !== mm.step ? [mm.step] : [])),
-                         am = Qm[0];
-                       if (void 0 === am || Qm.length < mm.length) return null;
-                       const Xm = mm => new Set(Qm.flatMap((xm => {
-                           const Qm = mm(xm);
-                           return null === Qm ? [] : [Af(Qm)]
-                         }))),
-                         Om = null === (xm = Qm.find((mm => null !== mm.from))) || void 0 === xm ? void 0 : xm.from;
-                       return Qm.every((mm => mm.isLost === am.isLost && null !== mm.to)) && 1 === Xm((mm => mm.to)).size && Xm((mm => mm.from)).size <= 1 ? {
-                         from: null !== Om && void 0 !== Om ? Om : null,
-                         to: am.to,
-                         isLost: am.isLost
-                       } : null
-                     }
+                       function pS(UU) {
+                         return UU.toLowerCase().replace(/[`:]/g, " ").replace(/\s+/g, " ").trim()
+                       }
```

#### 1361. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20664-L20675` → after: `L22009-L22024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22009-L22024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22009-L22024) · [Before (L20664-L20675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20664-L20675)

```diff
-                     function kf(mm, xm) {
-                       const Qm = mm.filter((mm => "players" === mm.noun && null !== mm.step && [mm.step.from, mm.step.to].some((mm => null !== mm && uf(xm, mm)))));
-                       if (Qm.length > 0) return mm.filter((mm => "players" === mm.noun && null !== mm.step && Qm.some((xm => {
-                         var Qm, am;
-                         return "players" === xm.noun && Af(null !== (Qm = xm.step.to) && void 0 !== Qm ? Qm : "") === Af(null !== (am = mm.step.to) && void 0 !== am ? am : "")
-                       }))));
-                       if (/\b(?:minutes?|min|seconds?)\b/i.test(xm)) {
-                         const xm = mm.filter((mm => "sessions" === mm.noun));
-                         return xm.length > 0 ? xm : mm
-                       }
-                       return mm
-                     }
+                       function aS(UU) {
+                         var pU;
+                         const aU = UU.flatMap((UU => "players" === UU.noun && null !== UU.step ? [UU.step] : [])),
+                           EU = aU[0];
+                         if (void 0 === EU || aU.length < UU.length) return null;
+                         const cU = UU => new Set(aU.flatMap((pU => {
+                             const aU = UU(pU);
+                             return null === aU ? [] : [pS(aU)]
+                           }))),
+                           XU = null === (pU = aU.find((UU => null !== UU.from))) || void 0 === pU ? void 0 : pU.from;
+                         return aU.every((UU => UU.isLost === EU.isLost && null !== UU.to)) && 1 === cU((UU => UU.to)).size && cU((UU => UU.from)).size <= 1 ? {
+                           from: null !== XU && void 0 !== XU ? XU : null,
+                           to: EU.to,
+                           isLost: EU.isLost
+                         } : null
+                       }
```

#### 1362. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20677-L20679` → after: `L22026-L22037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22026-L22037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22026-L22037) · [Before (L20677-L20679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20677-L20679)

```diff
-                     function of(mm) {
-                       return [...mm.matchAll(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g)].map((mm => [mm.index, mm.index + mm[0].length]))
-                     }
+                       function ES(UU, pU) {
+                         const aU = UU.filter((UU => "players" === UU.noun && null !== UU.step && [UU.step.from, UU.step.to].some((UU => null !== UU && gG(pU, UU)))));
+                         if (aU.length > 0) return UU.filter((UU => "players" === UU.noun && null !== UU.step && aU.some((pU => {
+                           var aU, EU;
+                           return "players" === pU.noun && pS(null !== (aU = pU.step.to) && void 0 !== aU ? aU : "") === pS(null !== (EU = UU.step.to) && void 0 !== EU ? EU : "")
+                         }))));
+                         if (/\b(?:minutes?|min|seconds?)\b/i.test(pU)) {
+                           const pU = UU.filter((UU => "sessions" === UU.noun));
+                           return pU.length > 0 ? pU : UU
+                         }
+                         return UU
+                       }
```

#### 1363. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20681-L20686` → after: `L22039-L22041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22039-L22041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22039-L22041) · [Before (L20681-L20686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20681-L20686)

```diff
-                     function Sf(mm, xm, Qm) {
-                       return Qm.every((Qm => {
-                         let [am, Xm] = Qm;
-                         return Xm <= mm || am >= xm || mm <= am && Xm <= xm
-                       }))
-                     }
+                       function cS(UU) {
+                         return [...UU.matchAll(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g)].map((UU => [UU.index, UU.index + UU[0].length]))
+                       }
```

#### 1364. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20688-L20690` → after: `L22043-L22048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22043-L22048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22043-L22048) · [Before (L20688-L20690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20688-L20690)

```diff
-                     function Tf(mm, xm) {
-                       return /^[A-Z]/.test(xm) ? mm.charAt(0).toUpperCase() + mm.slice(1) : mm
-                     }
+                       function XS(UU, pU, aU) {
+                         return aU.every((aU => {
+                           let [EU, cU] = aU;
+                           return cU <= UU || EU >= pU || UU <= EU && cU <= pU
+                         }))
+                       }
```

#### 1365. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20692-L20716` → after: `L22050-L22052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22050-L22052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22050-L22052) · [Before (L20692-L20716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20692-L20716)

```diff
-                     function rf(mm, xm) {
-                       let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-                       const am = of(mm);
-                       return (0, MO.e)(mm, Qm ? Qf : xf, MO.r).flatMap((Xm => {
-                         const Om = Xm.index + Xm[0].length;
-                         if (!am.every((mm => {
-                             let [xm, Qm] = mm;
-                             return Qm <= Xm.index || xm >= Om
-                           }))) return [];
-                         const [nm, gm] = (0, lO.N)(mm, Xm.index), Ym = mm.slice(nm, gm), cm = /[,;:](?=\s)|[.!?](?!\d)/.exec(mm.slice(Om, gm)), Km = mm.slice(Math.max(nm, Xm.index - 60), null === cm ? gm : Om + cm.index), ym = Qm ? function(mm, xm, Qm) {
-                           return "100" === Qm ? tf(mm, xm) : [...mm.shares].flatMap((mm => {
-                             let [Qm, am] = mm;
-                             return Math.round(Qm / 10) === Number(xm) ? am : []
-                           }))
-                         }(xm.facts, Xm[1], Xm[2]) : tf(xm.facts, Xm[1]);
-                         return [{
- ... (9 more removed lines; see GitHub link above)
+                       function dS(UU, pU) {
+                         return UU.slice(...(0, kd.K)(UU, pU))
+                       }
```

#### 1366. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20718-L20766` → after: `L22054-L22056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22054-L22056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22054-L22056) · [Before (L20718-L20766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20718-L20766)

```diff
-                     function df(mm, xm, Qm, am) {
-                       var Xm, Om, nm;
-                       let {
-                         start: gm,
-                         end: Ym,
-                         facts: cm,
-                         before: Km,
-                         clause: ym
-                       } = xm;
-                       const em = Jf(cm),
-                         Fm = mm.slice(Ym),
-                         bm = "sessions" === em ? (am ? nf : Xf).exec(Fm) : "players" !== em || am ? null : Of.exec(Fm),
-                         Vm = null === bm && "sessions" === em && /^(?:players|people|kids)$/i.test(null !== (Xm = null === (Om = vf.exec(Km)) || void 0 === Om ? void 0 : Om[1]) && void 0 !== Xm ? Xm : "");
-                       if (null === bm && !Vm || null === em) return [];
-                       const Dm = null !== bm && void 0 !== bm ? bm : ["", am ? " " : " of ", ""],
-                         um = /\ball\b/i.test(Dm[2]) ? "all " : "",
- ... (33 more removed lines; see GitHub link above)
+                       function HS(UU, pU) {
+                         return /^[A-Z]/.test(pU) ? UU.charAt(0).toUpperCase() + UU.slice(1) : UU
+                       }
```

#### 1367. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20768-L20788` → after: `L22058-L22076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22058-L22076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22058-L22076) · [Before (L20768-L20788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20768-L20788)

```diff
-                     function sf(mm) {
-                       var xm;
-                       const Qm = /^(\d[\d,]*)(\.\d+)?([kK])?$/.exec(mm);
-                       return null === Qm || void 0 !== Qm[2] && void 0 === Qm[3] ? null : Math.round(Number(`${Qm[1].replace(/,/g,"")}${null!==(xm=Qm[2])&&void 0!==xm?xm:""}`) * (void 0 === Qm[3] ? 1 : 1e3))
-                     }
-                     const Gf = /\b(?:all[- ]time|ever|total|in total|since logging|altogether|so far)\b/i,
-                       ff = /\b(?:(?:this|a|per|past|last|that|each|every)\s+(?:week|7 days)|weekly)\b/i,
-                       hf = /\b(?:(?:this|per|past|last|each|every)\s+(?:day|month|\d+\s+days?)|today|yesterday|daily|monthly)\b/i,
-                       Uf = /^\s*(?:seconds?|secs?|s\b|minutes?|mins?|hours?|days?|blocks?|coins?|gold|hp|damage|times|x\b|y\b|z\b)/i,
-                       Nf = /\b[xyz]\s*[:=]?\s*-?$/i,
-                       wf = /^\s+(?:of\s+(?:your|the|all|these|those|my)\s+)?(?:[A-Za-z_]+\s+)?(?:players?|people|kids|deaths?|kills?)\b/i;
- 
-                     function If(mm, xm, Qm) {
-                       var am;
-                       const Xm = wf.exec(mm.slice(xm)),
-                         Om = xm + (null !== (am = null === Xm || void 0 === Xm ? void 0 : Xm[0].length) && void 0 !== am ? am : 0);
- ... (5 more removed lines; see GitHub link above)
+                       function sS(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+                         const EU = cS(UU);
+                         return (0, od.e)(UU, aU ? uG : BG, od.r).flatMap((cU => {
+                           const XU = cU.index + cU[0].length;
+                           if (!EU.every((UU => {
+                               let [pU, aU] = UU;
+                               return aU <= cU.index || pU >= XU
+                             }))) return [];
+                           const [dU, HU] = (0, kd.K)(UU, cU.index), sU = UU.slice(dU, HU), hU = /[,;:](?=\s)|[.!?](?!\d)/.exec(UU.slice(XU, HU)), DU = UU.slice(Math.max(dU, cU.index - 60), null === hU ? HU : XU + hU.index), vU = aU ? OG(pU.facts, cU[1], cU[2]) : wG(pU.facts, cU[1 … [truncated]
+                           return [{
+                             start: cU.index,
+                             end: XU,
+                             facts: ES(vU, sU),
+                             sentence: sU,
+                             before: UU.slice(dU, cU.index),
+ ... (3 more added lines; see GitHub link above)
```

#### 1368. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20794-L20811` → after: `L22079-L22096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22079-L22096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22079-L22096) · [Before (L20794-L20811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20794-L20811)

```diff
-                     function pf(mm, xm) {
-                       return xm ? String(mm) : mm.toLocaleString("en-US")
-                     }
-                     const lf = {
-                         return: "play",
-                         returns: "plays",
-                         returned: "played",
-                         returning: "playing",
-                         "come back": "play",
-                         "comes back": "plays",
-                         "came back": "played",
-                         "coming back": "playing"
-                       },
-                       Mf = /\b(return|returns|returned|returning|come back|comes back|came back|coming back)(?:\s+to\s+play)?\s+((?:about|around|nearly)\s+)?$/i,
-                       Wf = /^(\s+)(?:returns|return visits|comebacks)(?=\s+(?:per|a|each|for each)\s+(?:player|person)\b)/i,
-                       jf = /^(\s+more\s+)(?:players|people)\s+(?:come back|return)\b/i;
- ... (2 more removed lines; see GitHub link above)
+                       function hS(UU, pU, aU, EU, cU) {
+                         const XU = UU.slice(aU),
+                           dU = iG.find((UU => {
+                             let [pU] = UU;
+                             return pU.test(XU)
+                           })),
+                           HU = /[,;:](?=\s)|[.!?](?!\d)/.exec(XU),
+                           sU = XU.slice(0, null === HU ? XU.length : HU.index),
+                           hU = yG.test(sU) || cU.facts.stepNames.some((UU => gG(sU, UU))),
+                           DU = wG(cU.facts, EU).map((UU => "sessions" === UU.noun ? UU.side : null));
+                         if (void 0 === dU || hU || !DU.every((UU => null === UU || UU === dU[2]))) return !1;
+                         const vU = `${UU.slice(0,pU)}${EU}% of players${UU.slice(aU)}`,
+                           AU = sS(vU, cU).find((UU => UU.start === pU));
+                         return void 0 !== AU && DS(vU, AU, cU, !1).length > 0
+                       }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 1369. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20813-L20822` → after: `L22098-L22116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22098-L22116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22098-L22116) · [Before (L20813-L20822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20813-L20822)

```diff
-                           start: am,
-                           end: Xm
-                         } = Qm;
-                         const Om = mm.slice(am, Xm),
-                           nm = /^(?:many|a\s+lot\s+of|lots\s+of)\b/i.exec(Om);
-                         if (null !== nm) return [{
-                           start: am,
-                           end: am + nm[0].length,
-                           text: Tf("some", Om),
-                           kind: "overstatement"
+                           start: HU,
+                           end: sU,
+                           facts: hU,
+                           before: DU,
+                           clause: vU
+                         } = pU;
+                         const AU = US(hU),
+                           nU = UU.slice(sU),
+                           MU = "sessions" === AU ? (EU ? GG : NG).exec(nU) : "players" !== AU || EU ? null : LG.exec(nU),
+                           KU = null === MU && "sessions" === AU && /^(?:players|people|kids)$/i.test(null !== (cU = null === (XU = jG.exec(DU)) || void 0 === XU ? void 0 : XU[1]) && void 0 !== cU ? cU : "");
+                         if (null === MU && !KU || null === AU) return [];
+                         const VU = null !== MU && void 0 !== MU ? MU : ["", EU ? " " : " of ", ""],
+                           bU = /\ball\b/i.test(VU[2]) ? "all " : "",
+                           CU = `${VU[1]}${bU}${"sessions"===AU?aU.sessionsWord:AU}`;
+                         if ("players" === AU) return [{
+                           start: sU,
+ ... (3 more added lines; see GitHub link above)
```

#### 1370. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20824-L20846` → after: `L22118-L22134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22118-L22134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22118-L22134) · [Before (L20824-L20846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20824-L20846)

```diff
-                         const gm = /^(?:the\s+)?(?:most|majority)(\s+of)?(.*)$/is.exec(Om);
-                         if (null === gm) return [];
-                         const Ym = gm[2],
-                           cm = /^\s*\(\s*(\d+(?:\.\d+)?)%\s*\)/.exec(mm.slice(Xm));
-                         if (null !== cm && "sessions" === Jf(tf(xm.facts, cm[1])) && function(mm, xm, Qm, am, Xm) {
-                             const Om = mm.slice(Qm),
-                               nm = Yf.find((mm => {
-                                 let [xm] = mm;
-                                 return xm.test(Om)
-                               })),
-                               gm = /[,;:](?=\s)|[.!?](?!\d)/.exec(Om),
-                               Ym = Om.slice(0, null === gm ? Om.length : gm.index),
-                               cm = bf.test(Ym) || Xm.facts.stepNames.some((mm => uf(Ym, mm))),
-                               Km = tf(Xm.facts, am).map((mm => "sessions" === mm.noun ? mm.side : null));
-                             if (void 0 === nm || cm || !Km.every((mm => null === mm || mm === nm[2]))) return !1;
-                             const ym = `${mm.slice(0,xm)}${am}% of players${mm.slice(Qm)}`,
- ... (7 more removed lines; see GitHub link above)
+                         const rU = yG.test(vU) || aU.facts.stepNames.some((UU => gG(vU, UU))) || /^\s*\([^)]*\bplayers\b/i.test(nU.slice(VU[0].length)),
+                           TU = nU.slice(VU[0].length),
+                           fU = iG.find((UU => {
+                             let [pU] = UU;
+                             return pU.test(TU)
+                           }));
+                         if (rU || void 0 === fU && (KU || /^\s+who\b/i.test(TU))) return [];
+                         const WU = UU.slice(0, HU),
+                           qU = null !== (dU = null === fU || void 0 === fU ? void 0 : fU[2]) && void 0 !== dU ? dU : eG.test(WU) ? "stayed" : QG.test(WU) ? "left" : null;
+                         if (EU && null === qU) return [];
+                         const lU = hU.map((UU => "sessions" === UU.noun ? UU.side : null));
+                         if (!(null === qU || lU.includes(qU) && lU.every((UU => null === UU || UU === qU)))) return [];
+                         if (void 0 === fU) return [{
+                           start: sU,
+                           end: sU + VU[0].length,
+                           text: CU,
+ ... (1 more added lines; see GitHub link above)
```

#### 1371. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20848-L20852` → after: `L22136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22136) · [Before (L20848-L20852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20848-L20852)

```diff
-                         const Km = (0, MO.e)(function(mm, xm) {
-                             return mm.slice(...(0, lO.N)(mm, xm))
-                           }(mm, am), xf, MO.r).map((mm => Number(mm[1]))),
-                           ym = null === cm ? Math.max(...Km) : Number(cm[1]),
-                           em = /^\s+(?:your|the|all|these|those|my|them)\b/i.test(Ym);
+                         const [RU, FU] = fU, PU = RU.exec(TU);
```

#### 1372. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20854-L20857` → after: `L22138-L22141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22138-L22141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22138-L22141) · [Before (L20854-L20857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20854-L20857)

```diff
-                           start: am,
-                           end: Xm,
-                           text: Tf((ym >= 45 ? "nearly half of" : ym >= 30 ? em ? "many of" : "many" : em ? "some of" : "some") + Ym, Om),
-                           kind: "overstatement"
+                           start: sU,
+                           end: sU + VU[0].length + PU[0].length,
+                           text: `${CU}${PU[1]}${/\bwho\b/i.test(PU[0])?"that ":""}${FU}`,
+                           kind: "noun"
```

#### 1373. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20859-L20868` → after: `L22143-L22213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22143-L22213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22143-L22213) · [Before (L20859-L20868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20859-L20868)

```diff
-                       }))
-                     }, function(mm, xm) {
-                       const Qm = [...xm.facts.shares].flatMap((mm => {
-                         let [xm, Qm] = mm;
-                         return Qm.flatMap((mm => {
-                           if ("players" !== mm.noun || null === mm.step) return [];
-                           const Qm = [mm.step.from, mm.step.to].flatMap((mm => {
-                             const xm = null === mm || void 0 === mm ? void 0 : mm.split(": ")[1];
-                             return null === mm ? [] : void 0 !== xm && /^[a-z_]{4,}$/i.test(xm) ? [mm, xm] : [mm]
-                           }));
+                       }
+ 
+                       function vS(UU) {
+                         var pU;
+                         const aU = /^(\d[\d,]*)(\.\d+)?([kK])?$/.exec(UU);
+                         return null === aU || void 0 !== aU[2] && void 0 === aU[3] ? null : Math.round(Number(`${aU[1].replace(/,/g,"")}${null!==(pU=aU[2])&&void 0!==pU?pU:""}`) * (void 0 === aU[3] ? 1 : 1e3))
+                       }
+                       const AS = /\b(?:all[- ]time|ever|total|in total|since logging|altogether|so far)\b/i,
+                         nS = /\b(?:(?:this|a|per|past|last|that|each|every)\s+(?:week|7 days)|weekly)\b/i,
+                         MS = /\b(?:(?:this|per|past|last|each|every)\s+(?:day|month|\d+\s+days?)|today|yesterday|daily|monthly)\b/i,
+                         KS = /^\s*(?:seconds?|secs?|s\b|minutes?|mins?|hours?|days?|blocks?|coins?|gold|hp|damage|times|x\b|y\b|z\b)/i,
+                         VS = /\b[xyz]\s*[:=]?\s*-?$/i,
+                         bS = /^\s+(?:of\s+(?:your|the|all|these|those|my)\s+)?(?:[A-Za-z_]+\s+)?(?:players?|people|kids|deaths?|kills?)\b/i;
+ 
+                       function CS(UU, pU, aU) {
+                         var EU;
+ ... (55 more added lines; see GitHub link above)
```

#### 1374. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20870-L20874` → after: `L22215-L22218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22215-L22218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22215-L22218) · [Before (L20870-L20874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20870-L20874)

```diff
-                             value: xm,
-                             names: Qm
-                           }, {
-                             value: 100 - xm,
-                             names: Qm
+                             start: EU,
+                             end: cU,
+                             text: HS((vU >= 45 ? "nearly half of" : vU >= 30 ? AU ? "many of" : "many" : AU ? "some of" : "some") + sU, XU),
+                             kind: "overstatement"
```

#### 1375. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L20877-L20999` → after: `L22221-L22361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22221-L22361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22221-L22361) · [Before (L20877-L20999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L20877-L20999)

```diff
-                       }));
-                       return bs(mm, xm.facts.timeMarks, Qm, uf).map((mm => ({
-                         ...mm,
-                         kind: "timeMark"
-                       })))
-                     }, function(mm, xm) {
-                       return [...rf(mm, xm).flatMap((Qm => df(mm, Qm, xm, !1))), ...rf(mm, xm, !0).flatMap((Qm => df(mm, Qm, xm, !0)))]
-                     }, function(mm, xm) {
-                       return rf(mm, xm).flatMap((Qm => {
-                         var am;
-                         let {
-                           start: Xm,
-                           end: Om,
-                           facts: nm
-                         } = Qm;
-                         const gm = Zf(nm);
- ... (107 more removed lines; see GitHub link above)
+                       }, function(UU, pU) {
+                         const aU = [...pU.facts.shares].flatMap((UU => {
+                           let [pU, aU] = UU;
+                           return aU.flatMap((UU => {
+                             if ("players" !== UU.noun || null === UU.step) return [];
+                             const aU = [UU.step.from, UU.step.to].flatMap((UU => {
+                               const pU = null === UU || void 0 === UU ? void 0 : UU.split(": ")[1];
+                               return null === UU ? [] : void 0 !== pU && /^[a-z_]{4,}$/i.test(pU) ? [UU, pU] : [UU]
+                             }));
+                             return [{
+                               value: pU,
+                               names: aU
+                             }, {
+                               value: 100 - pU,
+                               names: aU
+                             }]
+ ... (125 more added lines; see GitHub link above)
```

#### 1376. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21002-L21022` → after: `L22364-L22402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22364-L22402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22364-L22402) · [Before (L21002-L21022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21002-L21022)

```diff
-                       }
-                       return nm
-                     }, function(mm, xm) {
-                       const {
-                         playsPerPlayer: Qm,
-                         playsPerPlayerShares: am
-                       } = xm.facts.periods;
-                       if (0 === Qm.size) return [];
-                       const Xm = of(mm);
-                       return (0, MO.e)(mm, /(\d+(?:\.\d+)?)(%?)/g, MO.r).flatMap((xm => {
-                         var Om, nm, gm;
-                         const Ym = Number(xm[1]),
-                           cm = xm.index + xm[0].length;
-                         if (!Sf(xm.index, cm, Xm)) return [];
-                         const Km = mm.slice(cm);
-                         if ("%" === xm[2]) {
- ... (5 more removed lines; see GitHub link above)
+                         return dU
+                       }, function(UU, pU) {
+                         const {
+                           playsPerPlayer: aU,
+                           playsPerPlayerShares: EU
+                         } = pU.facts.periods;
+                         if (0 === aU.size) return [];
+                         const cU = cS(UU);
+                         return (0, od.e)(UU, /(\d+(?:\.\d+)?)(%?)/g, od.r).flatMap((pU => {
+                           var XU, dU, HU;
+                           const sU = Number(pU[1]),
+                             hU = pU.index + pU[0].length;
+                           if (!XS(pU.index, hU, cU)) return [];
+                           const DU = UU.slice(hU);
+                           if ("%" === pU[2]) {
+                             const UU = EU.has(sU) ? RS.exec(DU) : null;
+ ... (23 more added lines; see GitHub link above)
```

#### 1377. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21026-L21045` → after: `L22421-L22422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22421-L22422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22421-L22422) · [Before (L21026-L21045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21026-L21045)

```diff
-                         const ym = 10 ** (null !== (Om = null === (nm = xm[1].split(".")[1]) || void 0 === nm ? void 0 : nm.length) && void 0 !== Om ? Om : 0);
-                         if (![...Qm].some((mm => Math.round(mm * ym) === Math.round(Ym * ym)))) return [];
-                         const em = Wf.exec(Km);
-                         if (null !== em) return [{
-                           start: cm,
-                           end: cm + em[0].length,
-                           text: `${em[1]}plays`,
-                           kind: "plays"
-                         }];
-                         const Fm = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(Km) ? Mf.exec(mm.slice(0, xm.index)) : null;
-                         if (null === Fm) return [];
-                         const bm = lf[Fm[1].toLowerCase().replace(/\s+/g, " ")];
-                         return [{
-                           start: xm.index - Fm[0].length,
-                           end: xm.index,
-                           text: `${Tf(bm,Fm[1])} ${null!==(gm=Fm[2])&&void 0!==gm?gm:""}`,
- ... (4 more removed lines; see GitHub link above)
+                         return cU + UU.slice(XU)
+                       }
```

#### 1378. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21047-L21051` → after: `L22424-L22428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22424-L22428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22424-L22428) · [Before (L21047-L21051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21047-L21051)

```diff
-                     function zf(mm, xm) {
-                       const Qm = mm.split("\n");
-                       let am = !1;
-                       return Qm.map(((mm, Xm) => eY.test(mm) ? (am = !am && FY(Qm, Xm, Qm.length), mm) : am ? mm : xm(mm))).join("\n")
-                     }
+                       function IS(UU, pU) {
+                         const aU = UU.split("\n");
+                         let EU = !1;
+                         return aU.map(((UU, cU) => ED.test(UU) ? (EU = !EU && cD(aU, cU, aU.length), UU) : EU ? UU : pU(UU))).join("\n")
+                       }
```

#### 1379. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21053-L21079` → after: `L22430-L22442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22430-L22442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22430-L22442) · [Before (L21053-L21079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21053-L21079)

```diff
-                     function Lf(mm, xm, Qm) {
-                       const am = [],
-                         Xm = {
-                           facts: xm,
-                           goodStages: Qm,
-                           markdown: mm,
-                           sessionsWord: arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? "play sessions" : "sessions",
-                           checked: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
-                         },
-                         Om = zf(mm, (mm => qf.reduce(((mm, xm) => function(mm, xm, Qm) {
-                           const am = of(mm);
-                           let Xm = "",
-                             Om = 0;
-                           for (const nm of [...xm].sort(((mm, xm) => mm.start - xm.start))) {
-                             if (nm.start < Om || !Sf(nm.start, nm.end, am)) continue;
-                             const xm = mm.slice(nm.start, nm.end);
- ... (11 more removed lines; see GitHub link above)
+                       function ZS(UU, pU, aU) {
+                         const EU = [],
+                           cU = {
+                             facts: pU,
+                             goodStages: aU,
+                             markdown: UU,
+                             sessionsWord: arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? "play sessions" : "sessions",
+                             checked: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
+                           };
+                         return {
+                           markdown: IS(UU, (UU => FS.reduce(((UU, pU) => PS(UU, pU(UU, cU), EU)), UU))),
+                           repairs: EU
+                         }
```

#### 1380. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21081-L21095` → after: `L22444-L22483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22444-L22483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22444-L22483) · [Before (L21081-L21095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21081-L21095)

```diff
-                     }
-                     const Cf = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
-                       Rf = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
- 
-                     function Hf(mm, xm) {
-                       const Qm = [];
-                       return zf(mm, (mm => {
-                         const am = mm.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
-                         for (const Xm of Sb(am, xm)) {
-                           const mm = am.slice(Xm.index + Xm.raw.length, Xm.index + Xm.raw.length + 40),
-                             xm = Xm.raw.endsWith("%") && !Rf.test(mm);
-                           Qm.push({
-                             isChecked: Xm.isChecked,
-                             isAboutPlayers: xm || Cf.test(mm)
-                           })
+                       const xS = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
+                         zS = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
+ 
+                       function BS(UU, pU) {
+                         const aU = [];
+                         return IS(UU, (UU => {
+                           const EU = UU.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
+                           for (const cU of KC(EU, pU)) {
+                             const UU = EU.slice(cU.index + cU.raw.length, cU.index + cU.raw.length + 40),
+                               pU = cU.raw.endsWith("%") && !zS.test(UU);
+                             aU.push({
+                               isChecked: cU.isChecked,
+                               isAboutPlayers: pU || xS.test(UU)
+                             })
+                           }
+                           return UU
+ ... (24 more added lines; see GitHub link above)
```

#### 1381. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21097-L21108` → after: `L22485-L22489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22485-L22489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22485-L22489) · [Before (L21097-L21108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21097-L21108)

```diff
-                         return mm
-                       })), Qm
-                     }
-                     const mh = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
-                       xh = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
- 
-                     function Qh(mm) {
-                       const xm = mh.exec(mm);
-                       if (null === xm) return null;
-                       const Qm = mm.slice(xm[0].length);
-                       return `${xm[1]}${Qm.charAt(0).toUpperCase()}${Qm.slice(1)}`
-                     }
+                         return {
+                           markdown: EU.join("\n"),
+                           dropped: cU
+                         }
+                       }
```

#### 1382. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21110-L21136` → after: `L22491-L22534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22491-L22534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22491-L22534) · [Before (L21110-L21136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21110-L21136)

```diff
-                     function ah(mm) {
-                       let xm = 0;
-                       const Qm = [],
-                         am = mm.sections.map((mm => {
-                           if ("fixFirst" !== mm.key && "tryNext" !== mm.key) return mm;
-                           const am = function(mm) {
-                               const xm = mm.split("\n");
-                               let Qm = !1;
-                               return xm.map(((mm, am) => {
-                                 const Xm = eY.test(mm),
-                                   Om = Qm || Xm;
-                                 return Xm && (Qm = !Qm && FY(xm, am, xm.length)), {
-                                   text: mm,
-                                   isCode: Om
-                                 }
-                               }))
- ... (11 more removed lines; see GitHub link above)
+                       function YS(UU, pU, aU) {
+                         const EU = UU.flatMap((UU => BS(UU, pU)));
+                         return !UU.some((UU => UU.split("\n").some((UU => cR(UU, aU).length > 0)))) && EU.length > 0 && EU.every((UU => UU.isChecked))
+                       }
+                       const NS = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
+                         LS = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
+ 
+                       function GS(UU) {
+                         const pU = NS.exec(UU);
+                         if (null === pU) return null;
+                         const aU = UU.slice(pU[0].length);
+                         return `${pU[1]}${aU.charAt(0).toUpperCase()}${aU.slice(1)}`
+                       }
+ 
+                       function SS(UU) {
+                         const pU = UU.split("\n");
+ ... (28 more added lines; see GitHub link above)
```

#### 1383. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21139-L21141` → after: `L22557-L22604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22557-L22604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22557-L22604) · [Before (L21139-L21141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21139-L21141)

```diff
-                           return {
-                             ...mm,
-                             markdown: Xm.join("\n").trim()
+                         } else {
+                           const UU = EU.findIndex((UU => "fixFirst" === UU.key));
+                           EU.splice(UU + 1, 0, {
+                             key: "tryNext",
+                             heading: wh("tryNext", !1),
+                             markdown: aU.join("\n")
+                           })
+                         }
+                         return {
+                           layout: {
+                             ...UU,
+                             sections: EU.filter((UU => "" !== UU.markdown))
+                           },
+                           moved: aU.length,
+                           unlabelled: pU
+                         }
+ ... (32 more added lines; see GitHub link above)
```

#### 1384. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21143-L21166` → after: `L22606-L22607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22606-L22607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22606-L22607) · [Before (L21143-L21166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21143-L21166)

```diff
-                         }));
-                       if (0 === Qm.length) return {
-                         layout: 0 === xm ? mm : {
-                           ...mm,
-                           sections: am
-                         },
-                         moved: 0,
-                         unlabelled: xm
-                       };
-                       const Xm = am.findIndex((mm => "tryNext" === mm.key));
-                       if (-1 !== Xm) {
-                         const mm = am[Xm],
-                           xm = /^\s*[-*+]\s/.test(mm.markdown) || "" === mm.markdown ? "\n" : "\n\n";
-                         am[Xm] = {
-                           ...mm,
-                           markdown: `${Qm.join("\n")}${xm}${mm.markdown}`.trim()
- ... (8 more removed lines; see GitHub link above)
+                         }
+                         return null
```

#### 1385. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21168-L21174` → after: `L22609-L22650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22609-L22650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22609-L22650) · [Before (L21168-L21174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21168-L21174)

```diff
-                       return {
-                         layout: {
-                           ...mm,
-                           sections: am.filter((mm => "" !== mm.markdown))
-                         },
-                         moved: Qm.length,
-                         unlabelled: xm
+ 
+                       function Ui(UU, pU, aU) {
+                         const EU = wS(UU),
+                           cU = aU.events.filter((UU => {
+                             const pU = wS(UU.eventType);
+                             return UU.isLiteralType && (EU === pU || EU.startsWith(`${pU}: `))
+                           }));
+                         if (cU.some((UU => wS(UU.eventType) === EU)) && JS.test(pU)) return !0;
+                         const XU = (0, od.e)(pU, yS, (0, od.l)("\\w$")).map((UU => UU[1]));
+                         return XU.length > 0 && !XU.some((UU => cU.some((pU => new RegExp(`(?:^|[^\\w$])${(0,kd.g)(UU)}(?![\\w$])`).test(pU.where)))))
+                       }
+ 
+                       function ai(UU) {
+                         return UU.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").replace(/^\[[ xX]?\]\s*/, "").replace(tS, "").replace(/\[\[[^\]\n]*\]\]/g, " ").trim()
+                       }
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 1386. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21192-L21244` → after: `L22653-L22689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22653-L22689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22653-L22689) · [Before (L21192-L21244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21192-L21244)

```diff
-                     function bh(mm, xm) {
-                       if (null === xm || void 0 === xm || mm.length > eh) return null;
-                       const Qm = function(mm) {
-                           return mm.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").replace(/^\[[ xX]?\]\s*/, "").replace(gh, "").replace(/\[\[[^\]\n]*\]\]/g, " ").trim()
-                         }(mm),
-                         am = Xh.exec(Qm);
-                       if (null !== am) {
-                         var Xm, Om;
-                         const mm = Qm.slice(am[0].length),
-                           nm = Oh.exec(mm),
-                           gm = null !== nm && (/\b(?:log|event|analytics)/i.test(am[0]) || nh.test(mm.slice(nm[0].length))) ? function(mm, xm) {
-                             const Qm = Fh(mm);
-                             for (const am of xm.events) {
-                               if (!am.isLiteralType) continue;
-                               const xm = Fh(am.eventType);
-                               if (Qm === xm) return {
- ... (37 more removed lines; see GitHub link above)
+                       function ci(UU, pU) {
+                         if (null === pU || void 0 === pU) return {
+                           markdown: UU,
+                           hidden: []
+                         };
+                         const aU = UU.split("\n"),
+                           EU = [];
+                         let cU = !1;
+                         for (let DU = 0; DU < aU.length;) {
+                           const UU = aU[DU];
+                           if (ED.test(UU) && (cU = !cU), cU || !kC.test(UU)) {
+                             DU++;
+                             continue
+                           }
+                           const {
+                             end: XU,
+ ... (21 more added lines; see GitHub link above)
```

#### 1387. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21247-L21256` → after: `L22692-L22701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22692-L22701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22692-L22701) · [Before (L21247-L21256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21247-L21256)

```diff
-                       return null
-                     }
-                     const Vh = 1e3,
-                       Dh = /[.!?](?=\s|\*|_|$)/;
-                     const uh = new Set(["ver", "dver", "version", "revision"]),
-                       Ph = /^(["'`])v?\d+(?:\.\d+){1,3}\1$/i;
-                     const th = /\b(?:raise|raising|bump|bumping|increase|increasing|increment|change|changing|update|updating|set|setting|switch|lower|decrease|reduce|tweak|adjust)\b/i;
- 
-                     function Jh(mm, xm) {
-                       const Qm = function(mm) {
+                       const Xi = 1e3,
+                         di = /[.!?](?=\s|\*|_|$)/;
+ 
+                       function Hi(UU) {
+                         return UU.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((UU => "" !== UU))
+                       }
+                       const si = new Set(["ver", "dver", "version", "revision"]),
+                         Di = /^(["'`])v?\d+(?:\.\d+){1,3}\1$/i;
+ 
+                       function vi(UU) {
```

#### 1388. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21262-L21264` → after: `L22707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22707) · [Before (L21262-L21264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21262-L21264)

```diff
-                           const am = function(mm) {
-                               return mm.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((mm => "" !== mm))
-                             }(xm).some((mm => uh.has(mm))) || Ph.test(Qm.trim()),
+                           const EU = Hi(pU).some((UU => si.has(UU))) || Di.test(aU.trim()),
```

#### 1389. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21268-L21280` → after: `L22711-L22712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22711-L22712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22711-L22712) · [Before (L21268-L21280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21268-L21280)

```diff
-                       }(xm);
-                       if (0 === Qm.length) return !1;
-                       const am = Ah(mm),
-                         Xm = Qm.flatMap((mm => {
-                           if (/^[a-z]+$/.test(mm)) {
-                             const xm = am.indexOf(`\`${mm}\``);
-                             return -1 === xm ? [] : [xm + 1]
-                           }
-                           const xm = (0, MO.e)(am, new RegExp(`${(0,lO.h)(mm)}(?![\\w$])`), MO.n)[0];
-                           return void 0 === xm ? [] : [xm.index]
-                         }));
-                       return Xm.length > 0 && th.test(am.slice(0, Math.min(...Xm)))
-                     }
+                       }
+                       const Ai = /\b(?:raise|raising|bump|bumping|increase|increasing|increment|change|changing|update|updating|set|setting|switch|lower|decrease|reduce|tweak|adjust)\b/i;
```

#### 1390. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21282-L21317` → after: `L22714-L22721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22714-L22721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22714-L22721) · [Before (L21282-L21317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21282-L21317)

```diff
-                     function Ah(mm) {
-                       const xm = Dh.exec(mm);
-                       if (null === xm) return mm;
-                       const Qm = xm.index + 1;
-                       return mm.slice(0, Qm + /^(?:\s*\[\[[^\]\n]*\]\])*/.exec(mm.slice(Qm))[0].length)
-                     }
-                     const Zh = /\b(?:earlier|sooner|later|again|instead|every|when|before|after)\b/i,
-                       kh = /\b(?:add|adding|create|show|send|display|put|write|make|give)\b\s+(?:a|an)\s+(?:(?:new|short|simple|quick|clear|friendly|small|big|fun|brief|one-line|on-screen|chat|pop-?up|custom|personal|personalised|personalized)\s+)*(?:welcome|welcoming|greeting|jo … [truncated]
-                       oh = /\b(?:change|changing|replace|replacing|rewrite|rewriting|edit|editing|update|updating|reword|existing|current|instead of)\b/i;
- 
-                     function Sh(mm, xm) {
-                       const {
-                         digest: Qm,
-                         roles: am,
-                         grounds: Xm
-                       } = xm;
- ... (20 more removed lines; see GitHub link above)
+                       function ni(UU, pU) {
+                         const aU = vi(pU);
+                         if (0 === aU.length) return !1;
+                         const EU = Mi(UU),
+                           cU = aU.flatMap((UU => {
+                             if (/^[a-z]+$/.test(UU)) {
+                               const pU = EU.indexOf(`\`${UU}\``);
+                               return -1 === pU ? [] : [pU + 1]
```

#### 1391. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21319-L21333` → after: `L22723-L22751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22723-L22751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22723-L22751) · [Before (L21319-L21333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21319-L21333)

```diff
-                             of xm.constants) {
-                             if (!Qm.has(Om)) continue;
-                             const mm = {
-                               name: Om,
-                               value: (0, ov.r)(nm)
-                             };
-                             am.set(Om, mm);
-                             const xm = (0, ov.w)(Om, Xm);
-                             null !== xm && am.set(xm, mm)
-                           }
-                           return Mv(mm, am).length > 0
-                         }(Ah(Om), Qm, xm.infra)) return "unrelatedConstant";
-                       if (gm && Jh(nm, Qm)) return "versionConstant";
-                       const Ym = nA(mm, Xm, Qm);
-                       return null === Ym || "badge" !== Ym.kind && Zh.test(nm) ? gm && kh.test(nm) && !oh.test(nm) && function(mm) {
+                             const pU = (0, od.e)(EU, new RegExp(`${(0,kd.j)(UU)}(?![\\w$])`), od.n)[0];
+                             return void 0 === pU ? [] : [pU.index]
+                           }));
+                         return cU.length > 0 && Ai.test(EU.slice(0, Math.min(...cU)))
+                       }
+ 
+                       function Mi(UU) {
+                         const pU = di.exec(UU);
+                         if (null === pU) return UU;
+                         const aU = pU.index + 1;
+                         return UU.slice(0, aU + /^(?:\s*\[\[[^\]\n]*\]\])*/.exec(UU.slice(aU))[0].length)
+                       }
+ 
+                       function Ki(UU) {
+                         return UU.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").replace(/^(?:\*\*[^*\n]{1,40}\*\*|__[^_\n]{1,40}__)\s*:?\s*/, "").trim()
+                       }
+ ... (13 more added lines; see GitHub link above)
```

#### 1392. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21335` → after: `L22753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22753) · [Before (L21335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21335)

```diff
-                         return (null !== (xm = mm.messages) && void 0 !== xm ? xm : []).some((mm => {
+                         return (null !== (pU = UU.messages) && void 0 !== pU ? pU : []).some((UU => {
```

#### 1393. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21340-L21342` → after: `L22758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22758) · [Before (L21340-L21342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21340-L21342)

```diff
-                           return "onPlayerJoin" === function(mm) {
-                             return mm.split(" > ")[0]
-                           }(xm) || /\bwelcome?\b/i.test(Qm)
+                           return "onPlayerJoin" === Ti(pU) || /\bwelcome?\b/i.test(aU)
```

#### 1394. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21344-L21372` → after: `L22760-L22839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22760-L22839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22760-L22839) · [Before (L21344-L21372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21344-L21372)

```diff
-                       }(Qm) ? "secondWelcome" : null : "alreadyHas"
-                     }
-                     const Th = 1e4,
-                       rh = {
-                         speed: "Speed",
-                         strength: "Damage",
-                         defense: "Damage Reduction",
-                         invisibility: "Invisible",
-                         jump: "Jump Boost",
-                         regeneration: "Health Regen",
-                         haste: "Haste",
-                         "double jump": "Double Jump",
-                         "heat resistance": "Heat Resistance",
-                         "mining yield": "Mining Yield"
-                       },
-                       dh = new Set(["speed", "strength", "defense", "jump", "regeneration", "haste", "mining yield"]),
- ... (13 more removed lines; see GitHub link above)
+                       }
+ 
+                       function Wi(UU, pU) {
+                         const {
+                           digest: aU,
+                           roles: EU,
+                           grounds: cU
+                         } = pU;
+                         if (UU.length > Xi) return null;
+                         const XU = Ki(UU),
+                           dU = Vi(XU),
+                           HU = null !== aU && void 0 !== aU;
+                         if (XA(Mi(XU), null, EU, !1).some((UU => {
+                             let {
+                               kind: pU
+                             } = UU;
+ ... (64 more added lines; see GitHub link above)
```

#### 1395. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21374-L21376` → after: `L22841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22841) · [Before (L21374-L21376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21374-L21376)

```diff
-                     function ph(mm, xm) {
-                       const Qm = (0, lO.h)(xm.toLowerCase());
-                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Qm}(?![\\p{L}\\p{N}])`, "u").test(function(mm) {
+                       function Gi(UU) {
```

#### 1396. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21378-L21379` → after: `L22843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22843) · [Before (L21378-L21379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21378-L21379)

```diff
-                       }(mm))
-                     }
+                       }
```

#### 1397. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21381-L21386` → after: `L22845-L22848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22845-L22848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22845-L22848) · [Before (L21381-L21386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21381-L21386)

```diff
-                     function lh(mm, xm) {
-                       const Qm = [];
-                       let am = !1;
-                       for (let Xm = xm.start + 1; Xm < xm.end; Xm++) eY.test(mm[Xm]) ? am = !am : am && Qm.push(Xm);
-                       return Qm
-                     }
+                       function Si(UU, pU) {
+                         const aU = (0, kd.j)(pU.toLowerCase());
+                         return new RegExp(`(?:^|[^\\p{L}\\p{N}])${aU}(?![\\p{L}\\p{N}])`, "u").test(Gi(UU))
+                       }
```

#### 1398. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21388-L21401` → after: `L22850-L22876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22850-L22876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22850-L22876) · [Before (L21388-L21401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21388-L21401)

```diff
-                     function Mh(mm, xm, Qm) {
-                       const am = [];
-                       for (const Xm of lh(mm, xm)) {
-                         const xm = mm[Xm],
-                           Om = xm.replace(sh, ((mm, xm, am, Xm, Om) => {
-                             const nm = Xm.toLowerCase().trim(),
-                               gm = rh[nm];
-                             return void 0 === gm || ph(Qm, `${Xm} Potion`) ? mm : `api.applyEffect(${xm}, ${am}${gm}${am}, ${Th}, { inbuiltLevel: ${Om&&dh.has(nm)?2:1} })`
-                           }));
-                         Om !== xm && (mm[Xm] = Om, am.push({
-                           kind: "potionEffect",
-                           from: xm.trim(),
-                           to: Om.trim()
-                         }))
+                       function ii(UU, pU) {
+                         const aU = [];
+                         let EU = !1;
+                         for (let cU = pU.start + 1; cU < pU.end; cU++) ED.test(UU[cU]) ? EU = !EU : EU && aU.push(cU);
+                         return aU
+                       }
+ 
+                       function ji(UU, pU, aU) {
+                         const EU = [];
+                         for (const cU of ii(UU, pU)) {
+                           const pU = UU[cU],
+                             XU = pU.replace(Pi, ((UU, pU, EU, cU, XU) => {
+                               const dU = cU.toLowerCase().trim(),
+                                 HU = Ri[dU];
+                               return void 0 === HU || Si(aU, `${cU} Potion`) ? UU : `api.applyEffect(${pU}, ${EU}${HU}${EU}, ${li}, { inbuiltLevel: ${XU&&Fi.has(dU)?2:1} })`
+                             }));
+ ... (11 more added lines; see GitHub link above)
```

#### 1399. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21403` → after: `L22878-L22910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22878-L22910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22878-L22910) · [Before (L21403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21403)

```diff
-                       if (am.length > 0) {
+ 
+                       function ei(UU, pU, aU, EU) {
+                         const cU = Li(aU.to),
+                           XU = Li(aU.from),
+                           dU = UU.slice(pU.start, pU.end).join("\n");
+                         if (!Yi.test(cU) || cU.length > 40 || !Si(dU, XU) && !Si(dU, cU)) return [];
+                         const HU = ii(UU, pU).map((pU => UU[pU])).join("\n");
+                         if (Si(HU, cU)) return [];
+                         const sU = cU.replace(/\s*\d+$/, "");
+                         if (sU !== cU && "" !== sU && Si(HU, sU) && !Si(HU, XU)) return [];
+                         const hU = [],
+                           DU = new Map;
+                         for (const AU of ii(UU, pU)) {
+                           const pU = UU[AU];
+                           if (!Zi.test(pU)) continue;
+                           const XU = pU.replace(xi, ((UU, pU, XU) => {
+ ... (17 more added lines; see GitHub link above)
```

#### 1400. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21405` → after: `L22912-L22915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22912-L22915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22912-L22915) · [Before (L21405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21405)

```diff
-                         for (let am = xm.start + 1; am < xm.end; am++) Qm.has(am) || eY.test(mm[am]) || (mm[am] = mm[am].replace(Gh, ((mm, xm, Qm, am) => void 0 === xm ? am : `${xm[0]}${Qm}${am}`)))
+                         for (let AU = pU.start; AU < pU.end; AU++)
+                           if (!vU.has(AU) && !ED.test(UU[AU]))
+                             for (const [pU, aU] of DU) UU[AU] = UU[AU].split(`"${pU}"`).join(`"${aU}"`);
+                         return hU
```

#### 1401. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21410-L21440` → after: `L22918-L22925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22918-L22925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22918-L22925) · [Before (L21410-L21440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21410-L21440)

```diff
-                     function ih(mm, xm, Qm, am) {
-                       const Xm = Bh(Qm.to),
-                         Om = Bh(Qm.from),
-                         nm = mm.slice(xm.start, xm.end).join("\n");
-                       if (!Ih.test(Xm) || Xm.length > 40 || !ph(nm, Om) && !ph(nm, Xm)) return [];
-                       const gm = lh(mm, xm).map((xm => mm[xm])).join("\n");
-                       if (ph(gm, Xm)) return [];
-                       const Ym = Xm.replace(/\s*\d+$/, "");
-                       if (Ym !== Xm && "" !== Ym && ph(gm, Ym) && !ph(gm, Om)) return [];
-                       const cm = [],
-                         Km = new Map;
-                       for (const em of lh(mm, xm)) {
-                         const xm = mm[em];
-                         if (!fh.test(xm)) continue;
-                         const Om = xm.replace(hh, ((mm, xm, Om) => {
-                           if (ph(Om, Xm)) return mm;
- ... (15 more removed lines; see GitHub link above)
+                       function Qi(UU, pU, aU) {
+                         const {
+                           nextChange: EU
+                         } = eC(UU), cU = null === EU || null === pU ? null : xf(EU, pU, aU, null);
+                         return null === cU || "flowStep" !== cU.measure.kind && "progressStep" !== cU.measure.kind ? null : {
+                           from: cU.measure.from,
+                           to: cU.measure.to
+                         }
```

#### 1402. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21451-L21476` → after: `L22928-L22948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22928-L22948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22928-L22948) · [Before (L21451-L21476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21451-L21476)

```diff
-                     function qh(mm) {
-                       return !("longer" !== mm.kind && "wait" !== mm.kind || null !== mm.hazard || null === mm.value || ! function(mm, xm) {
-                         const Qm = `${(0,lO.h)(mm)}(?![\\w$])`,
-                           am = "(?:[^;]*[^;\\w$.])?";
-                         return [new RegExp(`\\bsetTimeout\\s*\\(${am}${Qm}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${am}${Qm}`), new RegExp(`(?:^|[^\\w$.])${Qm}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*- … [truncated]
-                       }(mm.name, mm.usedIn)) && ((0, lO.x)(mm.name).some((mm => Wh.has(mm))) || jh.test(mm.usedIn))
-                     }
-                     const zh = /\bless (?:waiting|wait|down ?time|idle time)\b|\bwait(?:ing)? less\b|\bshorter (?:waits?|waiting)\b|\b(?:less|reduc(?:e|es|ed|ing)|lower(?:s|ing)?|cut(?:s|ting)?) (?:\w+ )?frustrat\w*|\bless frustrating\b|\bless punishing\b|\b(?:faster|sooner|quick … [truncated]
-                       Lh = /\bmore (?:\w+ )?time\b|\btime to (?:regroup|recover|rest|breathe|think|plan|prepare|heal|reset)\b|\bregroup|\bbreath(?:e|ing)\b|\bbreak\b|\bslow(?:er|s)? (?:down|the pace|pacing)\b|\bstrategic|\bharder\b|\bmore punishing\b|\b(?:die|dies|dying|lose|lose … [truncated]
-                       Ch = /\b(?:not|no|never|nobody|without|cannot)\b|\b\w+n['\u2019]t\b/i,
-                       Rh = /\b(?:because|since)\b[^,;]*/gi;
- 
-                     function Hh(mm, xm, Qm, am) {
-                       const Xm = Math.min((0, lO.P)(mm, xm), Qm);
-                       let Om = mm.slice(xm, Xm),
-                         nm = Xm;
- ... (10 more removed lines; see GitHub link above)
+                       function ti(UU, pU, aU, EU) {
+                         if (null === pU || void 0 === pU || UU.length > kd.v) return {
+                           markdown: UU,
+                           swaps: []
+                         };
+                         const cU = UU.split("\n"),
+                           XU = cr(cU);
+                         if (null === XU) return {
+                           markdown: UU,
+                           swaps: []
+                         };
+                         const dU = JSON.stringify(pU),
+                           HU = `${null!==aU&&void 0!==aU?aU:""}\n${dU}\n${dU.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
+                           sU = [...ji(cU, XU, HU), ...null === EU ? [] : ei(cU, XU, EU, HU)];
+                         return 0 === sU.length ? {
+                           markdown: UU,
+ ... (5 more added lines; see GitHub link above)
```

#### 1403. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21478` → after: `L22950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22950) · [Before (L21478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21478)

```diff
-                     }
+                       const Ji = new Set(["respawn", "countdown", "lobby", "wait", "waiting"]);
```

#### 1404. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21480-L21506` → after: `L22952-L22957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22952-L22957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22952-L22957) · [Before (L21480-L21506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21480-L21506)

```diff
-                     function mU(mm, xm) {
-                       const Qm = Mv(mm, xm);
-                       return Qm.flatMap(((xm, am) => {
-                         var Xm, Om;
-                         if (xm.to <= xm.from) return [];
-                         const nm = null !== (Xm = null === (Om = Qm[am + 1]) || void 0 === Om ? void 0 : Om.start) && void 0 !== Xm ? Xm : mm.length,
-                           gm = Hh(mm, xm.end, nm, xm.constant);
-                         return ! function(mm, xm) {
-                           const Qm = mm.exec(xm);
-                           return null !== Qm && !Ch.test(xm.slice(0, Qm.index))
-                         }(zh, gm.text) || Lh.test(gm.text) ? [] : [{
-                           change: xm,
-                           goalEnd: gm.end
-                         }]
-                       }))
-                     }
- ... (11 more removed lines; see GitHub link above)
+                       function yi(UU, pU) {
+                         const aU = `${(0,kd.j)(UU)}(?![\\w$])`,
+                           EU = "(?:[^;]*[^;\\w$.])?";
+                         return [new RegExp(`\\bsetTimeout\\s*\\(${EU}${aU}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${EU}${aU}`), new RegExp(`(?:^|[^\\w$.])${aU}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*- … [truncated]
+                       }
+                       const ki = /\[\s*(?:pid|playerId|player|p)\s*\]/;
```

#### 1405. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21508-L21511` → after: `L22959-L22965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22959-L22965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22959-L22965) · [Before (L21508-L21511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21508-L21511)

```diff
-                     function vU(mm) {
-                       const xm = `\`${mm.event}\``;
-                       return mm.clusterShare >= 90 ? `where your ${xm} events happen` : mm.clusterShare >= 50 ? `where most of your ${xm} events happen` : `where the most ${xm} events happen`
-                     }
+                       function oi(UU) {
+                         return !("longer" !== UU.kind && "wait" !== UU.kind || null !== UU.hazard || null === UU.value || !yi(UU.name, UU.usedIn)) && ((0, kd.z)(UU.name).some((UU => Ji.has(UU))) || ki.test(UU.usedIn))
+                       }
+                       const gi = /\bless (?:waiting|wait|down ?time|idle time)\b|\bwait(?:ing)? less\b|\bshorter (?:waits?|waiting)\b|\b(?:less|reduc(?:e|es|ed|ing)|lower(?:s|ing)?|cut(?:s|ting)?) (?:\w+ )?frustrat\w*|\bless frustrating\b|\bless punishing\b|\b(?:faster|sooner|qui … [truncated]
+                         mi = /\bmore (?:\w+ )?time\b|\btime to (?:regroup|recover|rest|breathe|think|plan|prepare|heal|reset)\b|\bregroup|\bbreath(?:e|ing)\b|\bbreak\b|\bslow(?:er|s)? (?:down|the pace|pacing)\b|\bstrategic|\bharder\b|\bmore punishing\b|\b(?:die|dies|dying|lose|lo … [truncated]
+                         wi = /\b(?:not|no|never|nobody|without|cannot)\b|\b\w+n['\u2019]t\b/i,
+                         Oi = /\b(?:because|since)\b[^,;]*/gi;
```

#### 1406. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21513-L21515` → after: `L22967-L22969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22967-L22969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22967-L22969) · [Before (L21513-L21515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21513-L21515)

```diff
-                     function cU(mm) {
-                       return mm.map((mm => String(Number(mm.trim())))).join(",")
-                     }
+                       function Uj(UU) {
+                         return (0, kd.z)(UU.name).filter((UU => Ji.has(UU) || "cooldown" === UU || "delay" === UU))
+                       }
```

#### 1407. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21517-L21531` → after: `L22971-L22984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22971-L22984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22971-L22984) · [Before (L21517-L21531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21517-L21531)

```diff
-                     function KU(mm, xm, Qm) {
-                       var am, Xm, Om;
-                       const nm = (null !== (am = null === (Xm = mm.match(/`/g)) || void 0 === Xm ? void 0 : Xm.length) && void 0 !== am ? am : 0) % 2 === 1,
-                         gm = !XU.test(mm) || /\/\/|\/\*/.test(mm) || nm ? null : null !== (Om = (0, MO.e)(mm, aU, (0, MO.k)("\\w."))[0]) && void 0 !== Om ? Om : null;
-                       if (null === gm) return mm;
-                       const Ym = cU([gm[1], gm[2], gm[3]]),
-                         cm = Qm.has(Ym) ? null : function(mm, xm) {
-                           const Qm = xm.swaps.find((xm => "finishBlock" !== xm.source && cU(xm.to.split(",")) === mm));
-                           if ("hotspot" === (null === Qm || void 0 === Qm ? void 0 : Qm.source)) return "the spot with the most deaths";
-                           if ("event" === (null === Qm || void 0 === Qm ? void 0 : Qm.source) && void 0 !== Qm.event) return vU(Qm.event).replace(/`/g, "");
-                           const am = xm.codePlaces.filter((xm => cU(xm.position) === mm));
-                           return 1 !== am.length ? null : `your ${"spawn"===am[0].place?"spawn point":"lobby"} from ${am[0].from}`
-                         }(Ym, xm);
-                       return null === cm ? mm : (Qm.add(Ym), `${mm.trimEnd()} // ${cm}`)
-                     }
+                       function pj(UU, pU, aU, EU) {
+                         const cU = Math.min((0, kd.N)(UU, pU), aU);
+                         let XU = UU.slice(pU, cU),
+                           dU = cU;
+                         const HU = UU.slice(cU, aU),
+                           sU = (0, kd.N)(HU, 0),
+                           hU = HU.slice(0, sU),
+                           DU = Uj(EU),
+                           vU = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(hU) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(hU) && DU.some((UU => new RegExp(`\\b${UU}`, "i").test(hU)));
+                         return "" !== HU.trim() && vU && (XU = `${XU} ${hU}`, dU = cU + sU), {
+                           text: XU.replace(Oi, " "),
+                           end: dU
+                         }
+                       }
```
