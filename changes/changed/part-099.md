# Changed — Bundle Modifications Report (Part 099 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `99 / 182` (**287** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 098](part-098.md) · [Part 100 →](part-100.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/153.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/153.js` (109 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6)

#### 38. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1331-L1424` → after: `L3508-L3517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3508-L3517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3508-L3517) · [Before (L1331-L1424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1331-L1424)

```diff
-     function mb(hh) {
-       var bh;
-       const {
-         t: Bh
-       } = (0, oh.D)(), {
-         pages: kh,
-         landing: Oh
-       } = hh, vh = (0, xh.useRef)(null), Zh = (0, xh.useRef)(null), Rh = (0, xh.useRef)(null), [Th] = (0, xh.useState)(null !== (bh = null === Oh || void 0 === Oh ? void 0 : Oh.page) && void 0 !== bh ? bh : null), Hh = null !== Th && kh.includes(Th) ? [Th, ...kh.filter((hh => hh  … [truncated]
-         const bh = Rb(Zb(hh.manage.state.rules, (hh => hh.value)));
-         return Math.max(1, Math.ceil(bh.length / fb))
-       })), Xh = Hh.flatMap((hh => "rules" === hh ? Array(fh).fill(hh) : [hh])), Kh = function(hh, bh) {
-         const [Bh, Vh] = (0, xh.useState)(hh), kh = Bh >= bh;
-         return kh && Bh !== 1 / 0 && Vh(1 / 0), (0, xh.useLayoutEffect)((() => {
-           if (kh) return;
-           let hh = !0;
-           return (0, th.g)().then((() => {
- ... (78 more removed lines; see GitHub link above)
+     function em(mm, xm) {
+       return ym(mm, [nm], xm)
+     }
+ 
+     function Fm(mm, xm) {
+       return ym(mm, [Om, Ym], xm)
+     }
+ 
+     function bm(mm, xm) {
+       return ym(mm, [Om, gm], xm)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1428-L1431` → after: `L3521-L3524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3521-L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3521-L3524) · [Before (L1428-L1431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1428-L1431)

```diff
-       return void 0 === (null === hh || void 0 === hh ? void 0 : hh.page) ? null : {
-         page: hh.page,
-         seq: hh.seq
-       }
+       const xm = cm;
+       if (mm.byteLength < xm + 8) return !1;
+       const Qm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
+       return Qm.getUint32(xm, !0) === am && Qm.getUint32(xm + 4, !0) !== Xm
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1435-L1460` → after: `L3528-L3531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3528-L3531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3528-L3531) · [Before (L1435-L1460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1435-L1460)

```diff
-       let {
-         leaderboard: bh
-       } = hh;
-       const Bh = (0, Zh.b)(),
-         Rh = (0, vh.l)((0, kh.d)()),
-         nh = (0, Oh.j)(),
-         [oh, Wh] = (0, xh.useState)((() => wb(nh))),
-         [Th, Hh] = (0, xh.useState)(null);
-       return (0, xh.useEffect)((() => {
-         null === nh && (0, Vh.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, xh.useEffect)((() => {
-         null !== nh && (Wh((hh => (null === hh || void 0 === hh ? void 0 : hh.seq) === nh.seq ? hh : wb(nh))), void 0 !== nh.focusName && "players" === nh.page ? Hh({
-           name: nh.focusName,
- ... (10 more removed lines; see GitHub link above)
+       const xm = cm;
+       if (mm.byteLength < xm + 12) return !1;
+       const Qm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
+       return Qm.getUint32(xm, !0) === am && Qm.getUint32(xm + 4, !0) === Om && Qm.getUint32(xm + 8, !0) === gm
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1463` → after: `L3534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3534) · [Before (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1463)

```diff
-   42792: (hh, bh, Bh) => {
+   42145: (mm, xm, Qm) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1465-L1466` → after: `L3536-L3539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3536-L3539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3536-L3539) · [Before (L1465-L1466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1465-L1466)

```diff
-       e: () => nh,
-       h: () => Zh
+       d: () => Xm,
+       h: () => Km,
+       j: () => nm,
+       l: () => Ym
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1468-L1472` → after: `L3541-L3550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3541-L3550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3541-L3550) · [Before (L1468-L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1468-L1472)

```diff
-     var xh = Bh(1950),
-       Vh = Bh(2678),
-       kh = Bh(2639);
-     const Oh = 1e4;
-     let vh = 0;
+     var am = Qm(41938);
+     class Xm extends Error {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         super(`${mm}: the module trapped${Qm?" in an earlier call":""}: ${String(xm)}`, {
+           cause: xm
+         }), this.site = mm, this.trap = xm, this.earlier = Qm, this.name = "ModuleTrapError", xm instanceof Error && void 0 !== xm.stack && (this.stack = `${this.name}: ${this.message}\n${xm.stack}`)
+       }
+     }
+     const Om = new WeakMap;
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1475-L1497` → after: `L3553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3553) · [Before (L1475-L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1475-L1497)

```diff
-       const bh = ++vh;
-       return new Promise((Bh => {
-         const vh = bh => {
-             Zh(), clearTimeout(Rh), !1 === (null === bh || void 0 === bh ? void 0 : bh.ok) && (0, xh.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: hh.type
-             }), Bh(bh)
-           },
-           Zh = Vh.c.subscribe("lobbyManage", (hh => {
-             const Bh = function(hh, bh) {
-               var Bh;
-               return null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.results.find((hh => hh.requestId === bh))) && void 0 !== Bh ? Bh : null
-             }(hh, bh);
-             null !== Bh && vh(Bh)
-           })),
-           Rh = setTimeout((() => {
- ... (7 more removed lines; see GitHub link above)
+       return Om.has(mm)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1499-L1552` → after: `L3555-L3557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3555-L3557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3555-L3557) · [Before (L1499-L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1499-L1552)

```diff
-     const Rh = [{
-       translationKey: "lobbyManageEntry:noAnswer"
-     }];
-     class nh {
-       constructor(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zh;
-         this.onChange = hh, this.sendAction = bh, this.pending = new Map, this.statuses = new Map
-       }
-       send(hh, bh, Bh) {
-         var xh;
-         return this.statuses.delete(bh), this.pending.set(bh, (null !== (xh = this.pending.get(bh)) && void 0 !== xh ? xh : 0) + 1), this.sendAction(hh).then((hh => {
-           var xh;
-           const Vh = null !== hh && void 0 !== hh ? hh : {
-               requestId: -1,
-               ok: !1,
-               message: Rh
- ... (38 more removed lines; see GitHub link above)
+ 
+     function gm(mm, xm) {
+       Om.has(mm) || Om.set(mm, xm)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1563-L1568` → after: `L3560-L3561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3560-L3561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3560-L3561) · [Before (L1563-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1563-L1568)

```diff
-     function kh(hh, bh, Bh) {
-       return bh.map((bh => {
-         if ("string" === typeof bh) return bh;
-         const xh = "str" in bh ? bh.str : bh;
-         return "string" === typeof xh ? xh : "entityName" in xh ? xh.entityName : "translationKey" in xh ? hh(xh.translationKey, (0, Vh.t)(xh.params, Bh)) : ""
-       })).join("")
+     function Ym(mm, xm) {
+       return !!(0, am.c)(xm) && (gm(mm, xm), !0)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1571-L1574` → after: `L3568-L3597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3568-L3597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3568-L3597) · [Before (L1571-L1574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1571-L1574)

```diff
-     function Oh(hh, bh, Bh, kh, Oh) {
-       return Oh - kh < 6e4 ? hh(`${Bh}JustNow`) : hh(Bh, {
-         time: (0, xh.R)((0, Vh.p)(bh, Bh), kh, Oh)
-       })
+     function Km(mm, xm, Qm) {
+       let nm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
+       return Om.has(mm) ? Promise.reject(new Xm(xm, Om.get(mm), !0)) : new Promise(((Om, Ym) => {
+         const Km = Qm => {
+             gm(mm, Qm), Fm(), Ym(new Xm(xm, Qm))
+           },
+           ym = mm => {
+             mm instanceof WebAssembly.RuntimeError ? Km(mm) : (Fm(), Ym(mm))
+           },
+           em = cm.map((mm => {
+             let [xm, Qm] = mm;
+             return [xm, mm => {
+               const xm = Qm(mm);
+               (0, am.c)(xm) && Km(xm)
+             }]
+           })),
+ ... (14 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1577` → after: `L3600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3600) · [Before (L1577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1577)

```diff
-   42798: (hh, bh, Bh) => {
+   42251: (mm, xm, Qm) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1585` → after: `L3616-L3620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3616-L3620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3616-L3620) · [Before (L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1585)

```diff
-       k: () => kh
+       k: () => zm,
+       o: () => jm,
+       r: () => Wm,
+       t: () => qm,
+       x: () => Mm
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1587` → after: `L3622-L3661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3622-L3661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3622-L3661) · [Before (L1587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1587)

```diff
-     const xh = 2;
+     var am = Qm(896),
+       Xm = Qm(8532),
+       Om = Qm(42254),
+       nm = Qm(42260);
+     const gm = 1,
+       Ym = 18,
+       cm = 19,
+       Km = 20,
+       ym = 21,
+       em = 22,
+       Fm = 25,
+       bm = 23,
+       Vm = 24,
+       Dm = {
+         [gm]: "link",
+         2: "draw",
+ ... (24 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1590-L1593` → after: `L3664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3664) · [Before (L1590-L1593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1590-L1593)

```diff
-       const xh = hh.filter((hh => hh.name !== bh)),
-         Vh = xh.filter((hh => "none" === hh.role)).sort(((hh, bh) => bh.at - hh.at)),
-         kh = xh.filter((hh => "none" !== hh.role)).sort(((hh, bh) => Bh.indexOf(hh.role) - Bh.indexOf(bh.role) || bh.at - hh.at));
-       return [...hh.some((hh => hh.name === bh)) && null !== bh ? [bh] : [], ...[...Vh, ...kh].map((hh => hh.name))]
+       return mm === Ym ? "program retry" : mm === gm ? "program link" : mm === ym ? "program link stall" : mm === em ? "program link pending" : mm === Fm ? "program preview link pending" : mm === cm || mm === Km || mm === bm || mm === Vm ? `program ${xm} ${Qm}` : "program"
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1597-L1603` → after: `L3679-L3737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3679-L3737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3679-L3737) · [Before (L1597-L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1597-L1603)

```diff
-       const Bh = hh.banned.map((hh => hh.name)),
-         xh = new Set(Bh);
-       return {
-         here: Vh(hh.here, bh, hh.roles.map((hh => hh.role))),
-         away: hh.away.filter((hh => !xh.has(hh.name))).map((hh => hh.name)),
-         banned: Bh
-       }
+       return mm !== Xm.I.RenderInternal ? null : xm === Pm ? "recovered" : xm === tm ? "failed" : null
+     }
+ 
+     function Zm(mm, xm) {
+       return void 0 !== mm && null !== xm && mm.includes("model code") ? `${xm} pack: ${mm}` : mm
+     }
+ 
+     function km(mm) {
+       return "recovered" === mm ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
+     }
+     const om = {
+         0: "transform",
+         1: "object",
+         2: "instance batch",
+         3: "material",
+         4: "terrain part",
+ ... (43 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1607-L1618` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3765) · [Before (L1607-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1607-L1618)

```diff
-       const xh = new Set([...hh.here, ...hh.away, ...hh.banned]),
-         Vh = kh(bh, Bh),
-         Oh = bh => {
-           const Bh = Vh[bh].filter((hh => !xh.has(hh)));
-           for (const hh of Bh) xh.add(hh);
-           return [...hh[bh], ...Bh]
-         };
-       return {
-         here: Oh("here"),
-         away: Oh("away"),
-         banned: Oh("banned")
-       }
+       return mm === Xm.I.RenderSerialLinks && (xm & (1 << Bm) - 1) === Qm ? xm >>> Bm : null
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1622-L1638` → after: `L3769-L3773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3769-L3773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3769-L3773) · [Before (L1622-L1638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1622-L1638)

```diff
-       const Bh = hh.here.find((hh => hh.name === bh));
-       if (Bh) return {
-         section: "here",
-         player: Bh
-       };
-       const xh = hh.banned.find((hh => hh.name === bh));
-       if (xh) return {
-         section: "banned",
-         bannedAt: xh.at
-       };
-       const Vh = hh.away.find((hh => hh.name === bh));
-       return Vh ? {
-         section: "away",
-         player: Vh
-       } : {
-         section: "gone"
- ... (1 more removed lines; see GitHub link above)
+       return mm === Xm.I.RenderSerialLinks && (255 & xm) === rm
+     }
+ 
+     function Mm(mm, xm) {
+       return mm === Xm.I.RenderSerialLinks && (void 0 !== sm[255 & xm] || null !== pm(mm, xm, Im) || null !== pm(mm, xm, Em))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1641-L1646` → after: `L3776-L3778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3776-L3778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3776-L3778) · [Before (L1641-L1646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1641-L1646)

```diff
-       gamemode: !1,
-       roles: [],
-       fixedRole: null,
-       kick: !1,
-       ban: !1,
-       unban: !1
+       8: "view",
+       9: "minute",
+       10: "loss"
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1649-L1651` → after: `L3781-L3782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3781-L3782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3781-L3782) · [Before (L1649-L1651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1649-L1651)

```diff
-     function Rh(hh) {
-       const bh = hh.can.roles.filter((bh => "none" !== bh || "none" !== hh.role));
-       return bh.some((bh => bh !== hh.role)) ? bh : []
+     function Wm(mm, xm) {
+       return mm === Xm.I.RenderSerialLinks && void 0 !== Nm[xm]
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1655-L1670` → after: `L3786-L3790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3786-L3790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3786-L3790) · [Before (L1655-L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1655-L1670)

```diff
-       if ("banned" === hh.section) return {
-         ...Zh,
-         unban: !0
-       };
-       if ("gone" === hh.section) return Zh;
-       const {
-         player: Bh
-       } = hh, xh = "here" === hh.section, Vh = Rh(Bh), kh = xh && bh && null !== Bh.gamemode && Bh.can.gamemode;
-       return {
-         gamemode: kh,
-         roles: Vh,
-         fixedRole: 0 !== Vh.length || "none" === Bh.role && !kh ? null : Bh.role,
-         kick: xh && Bh.can.kick,
-         ban: Bh.can.ban,
-         unban: !1
-       }
+       return mm === Xm.I.RenderInternal && (xm >>> 8 & 255) === em
+     }
+ 
+     function qm(mm, xm) {
+       return mm === Xm.I.RenderInternal && (xm >>> 8 & 255) === Fm
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1674` → after: `L3794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3794) · [Before (L1674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1674)

```diff
-       return hh.here.filter((hh => hh.name !== bh && "none" === hh.role && hh.can.kick)).length
+       return mm === Xm.I.RenderSerialLinks && void 0 !== im[15 & xm]
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1676-L1684` → after: `L3796-L3803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3796-L3803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3796-L3803) · [Before (L1676-L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1676-L1684)

```diff
-   },
-   43002: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Oh,
-       f: () => vh
-     });
-     var xh = Bh(52),
-       Vh = Bh(4869),
-       kh = Bh(42792);
+     const Lm = {
+       1280: "invalid enum",
+       1281: "invalid value",
+       1282: "invalid operation",
+       1285: "out of memory",
+       1286: "invalid framebuffer operation",
+       37442: "context lost"
+     };
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1686-L1710` → after: `L3805-L3807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3805-L3807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3805-L3807) · [Before (L1686-L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1686-L1710)

```diff
-     function Oh() {
-       const hh = (0, Vh.h)("lobbyManage"),
-         [bh, Bh] = (0, xh.useReducer)((hh => hh + 1), 0),
-         [Oh] = (0, xh.useState)((() => new kh.e(Bh)));
-       return (0, xh.useEffect)((() => {
-         const hh = Oh.nextDeadline();
-         if (null === hh) return;
-         const bh = setTimeout((() => {
-           Oh.expire(Date.now()), Bh()
-         }), Math.max(0, hh - Date.now()));
-         return () => {
-           clearTimeout(bh)
-         }
-       })), (0, xh.useMemo)((() => null === hh ? null : {
-         state: hh,
-         send: (hh, bh, xh) => {
- ... (9 more removed lines; see GitHub link above)
+     function Cm(mm, xm) {
+       var Qm;
+       return null !== (Qm = mm[xm]) && void 0 !== Qm ? Qm : (0, nm.e)(xm)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1714-L1725` → after: `L3811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3811) · [Before (L1714-L1725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1714-L1725)

```diff
-       const [hh, bh] = (0, xh.useState)(new Map);
-       return {
-         get: bh => hh.get(bh),
-         hold: (0, xh.useCallback)(((hh, Bh, xh) => {
-           bh((bh => new Map(bh).set(hh, Bh))), xh.then((() => {
-             bh((bh => {
-               const Bh = new Map(bh);
-               return Bh.delete(hh), Bh
-             }))
-           }))
-         }), [])
-       }
+       return (0, nm.e)((0, Om.b)())
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1734-L1791` → after: `L3814-L3827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3814-L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3814-L3827) · [Before (L1734-L1791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1734-L1791)

```diff
-     function Vh(hh) {
-       let {
-         pages: bh,
-         bodyRef: Bh,
-         innerRef: Vh,
-         tabsRef: kh,
-         mountedCount: Oh,
-         lastMounted: vh,
-         placeFocused: Zh
-       } = hh;
-       const Rh = (0, xh.useRef)(new Map),
-         [nh, oh] = (0, xh.useState)(null),
-         Wh = (0, xh.useRef)(nh),
-         Th = (0, xh.useRef)(0),
-         [Hh, th] = (0, xh.useState)(bh[0]),
-         fh = null !== nh && void 0 !== nh ? nh : bh.includes(Hh) ? Hh : bh[0],
- ... (42 more removed lines; see GitHub link above)
+     function Hm(mm, xm) {
+       switch (mm) {
+         case Xm.I.RenderSceneRowNotDrawn:
+           return {
+             words: ` ${Cm(om,xm)}`, instance: String(xm), group: String(mm)
+           };
+         case Xm.I.RenderChunkMeshNotDrawn: {
+           const Qm = 0 === (128 & xm) ? "" : " shortage",
+             am = xm >>> 8;
+           return {
+             words: ` ${Cm(Sm,127&xm)}${Qm}${0===am?"":` kind ${(0,nm.e)(am)}`}`,
+             instance: String(xm),
+             group: String(mm)
+           }
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1793-L1819` → after: `L3829-L3923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3829-L3923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3829-L3923) · [Before (L1793-L1819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1793-L1819)

```diff
-       }), []);
-       const ih = (0, xh.useRef)(new Map);
-       return {
-         lit: fh,
-         held: nh,
-         jumpTo: hh => {
-           Kh(hh), mh(hh)
-         },
-         placeHeld: wh,
-         sectionRef: hh => {
-           let bh = ih.current.get(hh);
-           return void 0 === bh && (bh = bh => {
-             bh ? Rh.current.set(hh, bh) : Rh.current.delete(hh)
-           }, ih.current.set(hh, bh)), bh
-         },
-         scrollerProps: {
- ... (11 more removed lines; see GitHub link above)
+         case Xm.I.RenderInternal: {
+           const Qm = Cm(Jm, 255 & xm),
+             am = xm >>> 8 & 255;
+           if (0 === am) {
+             const am = Am(mm, xm);
+             return null !== am ? {
+               words: ` ${Qm}`,
+               instance: String(xm),
+               group: "model pack retry",
+               gpuDetails: {
+                 modelPackRetry: am
+               }
+             } : {
+               words: ` ${Qm}`,
+               instance: String(xm),
+               group: String(mm)
+ ... (79 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1824-L1836` → after: `L3930-L3931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3930-L3931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3930-L3931) · [Before (L1824-L1836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1824-L1836)

```diff
-   },
-   42921: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => oh
-     });
-     var xh = Bh(52),
-       Vh = Bh(1326),
-       kh = Bh.n(Vh),
-       Oh = Bh(2240),
-       vh = Bh(1924),
-       Zh = Bh(1937),
-       Rh = Bh(1835),
-       nh = Bh(1364);
+     const mx = 2,
+       xx = new Map;
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1840-L1896` → after: `L3935-L3938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3935-L3938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3935-L3938) · [Before (L1840-L1896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1840-L1896)

```diff
-         label: bh,
-         icon: Bh,
-         placeholder: Vh,
-         onSubmit: oh
-       } = hh;
-       const Wh = (0, xh.useRef)(null),
-         [Th, Hh] = (0, xh.useState)(""),
-         [th, fh] = (0, xh.useState)("Enter"),
-         [Xh, Kh] = (0, xh.useState)(null);
-       (0, xh.useEffect)((() => {
-         if ("Success" !== th && "Error" !== th) return;
-         const hh = setTimeout((() => {
-           "Success" === th && Wh.current && (Wh.current.value = "", Hh("")), fh("Enter")
-         }), "Success" === th ? 1e3 : 4e3);
-         return () => {
-           clearTimeout(hh)
- ... (41 more removed lines; see GitHub link above)
+         group: xm,
+         instance: Qm
+       } = mm, am = xx.get(xm);
+       return void 0 === am && (am = [], xx.set(xm, am)), !am.includes(Qm) && (am.length >= mx || (am.push(Qm), !1))
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1917-L1968` → after: `L3941-L3946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3941-L3946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3941-L3946) · [Before (L1917-L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1917-L1968)

```diff
-     function oh(hh) {
-       let {
-         visibility: bh,
-         onPick: Bh
-       } = hh;
-       const {
-         t: Vh
-       } = (0, Oh.D)(), oh = (0, xh.useRef)([]);
-       return (0, Zh.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": Vh("worldSocial:whoCanJoin"),
-         children: nh.map(((hh, xh) => {
-           const Oh = hh === bh;
-           return (0, Zh.jsxs)("button", {
-             ref: hh => {
- ... (36 more removed lines; see GitHub link above)
+     function ax() {
+       return xx.size > 0
+     }
+ 
+     function Xx() {
+       xx.clear()
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1971` → after: `L3949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3949) · [Before (L1971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1971)

```diff
-   42916: (hh, bh, Bh) => {
+   42334: (mm, xm, Qm) => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1975-L1978` → after: `L3954-L4001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R3954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L3954-L4001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L3954-L4001) · [Before (L1975-L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1975-L1978)

```diff
-     var xh = Bh(1467),
-       Vh = Bh(3860),
-       kh = Bh(7290),
-       Oh = Bh(1364);
+     var am = Qm(6531),
+       Xm = Qm(6538),
+       Om = Qm(2365),
+       nm = Qm(23),
+       gm = Qm(7347),
+       Ym = Qm(6444),
+       cm = Qm(941),
+       Km = Qm(32),
+       ym = (Qm(6485), Qm(6502));
+     const em = "lowFullModelDraw";
+ 
+     function Fm() {
+       const mm = (0, cm.y)(),
+         xm = null === mm ? void 0 : function(mm) {
+           return "adreno_6" === mm ? (0, ym.f)() ? .1 : 1 : "adreno_7" === mm ? .1 : void 0
+         }(mm);
+ ... (32 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1981-L1995` → after: `L4004-L4158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4004-L4158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4004-L4158) · [Before (L1981-L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1981-L1995)

```diff
-       let {
-         pW: bh,
-         children: Bh,
-         ...vh
-       } = hh;
-       const {
-         t: Zh
-       } = (0, xh.D)();
-       return (0, Oh.jsx)("div", {
-         className: "WhitelistTickRow",
-         "data-click-sound": "on",
-         onClick: () => {
-           bh.onChange(!bh.on)
-         },
-         children: (0, Oh.jsx)(Vh.g, {
+       var xm;
+       return null !== (xm = mm.harnessPolicy) && void 0 !== xm ? xm : dm
+     }
+     class Gm {
+       constructor(mm) {
+         this.deps = mm, this.pagePack = void 0, this.loaded = null, this.policy = dm, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
+           status: "none"
+         }))).then((async mm => (this.loaded = mm, "active" === mm.status && (this.handOverToPreviews(mm.pack, sm(mm)), this.policy = await this.homePolicy(mm), this.handOver()), mm)))
+       }
+       async join(mm) {
+         this.leave();
+         const xm = this.game,
+           [Qm, Om] = await Promise.all([this.pagePack, this.policyOf(mm)]);
+         if (xm !== this.game || "none" === Qm.status || rm) return null;
+         const nm = "active" === Qm.status ? (0, am.v)(Qm.pack, Om) : (0, Xm.p)(Qm.variants, Om);
+         if (nm && "active" === Qm.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
+ ... (139 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1997-L2017` → after: `L4160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4160) · [Before (L1997-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L1997-L2017)

```diff
-           opensProfileCard: !1,
-           children: (0, Oh.jsxs)("div", {
-             className: "WhitelistTickRowActions",
-             "data-click-sound": "off",
-             onClick: hh => {
-               hh.stopPropagation()
-             },
-             children: [Bh, (0, Oh.jsx)("label", {
-               className: "WhitelistTickRowTick",
-               children: (0, Oh.jsx)(kh.c, {
-                 checked: bh.on,
-                 disabled: !1,
-                 ariaLabel: Zh("worldSocial:letJoin", {
-                   playerName: vh.playerSocialPreview.name
-                 }),
-                 onChange: hh => {
- ... (5 more removed lines; see GitHub link above)
+           policy: xm
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2019` → after: `L4162-L4169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4162-L4169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4162-L4169) · [Before (L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2019)

```diff
-       })
+       }
+       homePolicy(mm) {
+         const xm = this.deps.likelyGame();
+         return null !== mm.harnessPolicy || null === xm ? Promise.resolve(sm(mm)) : this.policyOf(xm)
+       }
+       policyOf(mm) {
+         return this.deps.policyOf(mm).catch((mm => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", mm), dm)))
+       }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2021-L2040` → after: `L4171-L4172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4171-L4172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4171-L4172) · [Before (L2021-L2040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2021-L2040)

```diff
-   },
-   42908: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Kh
-     });
-     var xh = Bh(52),
-       Vh = Bh(1326),
-       kh = Bh.n(Vh),
-       Oh = Bh(1467),
-       vh = Bh(2150),
-       Zh = Bh(87),
-       Rh = Bh(19),
-       nh = Bh(1950),
-       oh = Bh(6017),
-       Wh = Bh(7226),
-       Th = Bh(39615),
- ... (4 more removed lines; see GitHub link above)
+     const fm = "wasmShaderPackNotice";
+     let hm = !1;
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2042-L2077` → after: `L4174-L4217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4174-L4217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4174-L4217) · [Before (L2042-L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2042-L2077)

```diff
-     function Kh(hh) {
-       let {
-         worldCode: bh,
-         message: Bh,
-         discordInvite: Vh,
-         pending: Kh
-       } = hh;
-       const {
-         t: mh
-       } = (0, Oh.D)(), {
-         isTouchScreen: wh
-       } = (0, Rh.m)(["isTouchScreen"]), [lh] = (0, xh.useState)(wh), Ch = Zh.featureFlags.canUseInviteLinks || (0, oh.c)(), ih = (0, Th.j)(Ch && null === Bh), [Yh, Qh] = (0, oh.k)(), Lh = (0, xh.useRef)(null);
-       if (null !== Bh) return (0, Xh.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, Xh.jsx)(th.b, {
-           name: "lock"
- ... (20 more removed lines; see GitHub link above)
+     function Um(mm, xm, Xm, Om, cm) {
+       let Km = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+       const ym = "compatibility_mode" === (null === cm || void 0 === cm ? void 0 : cm.reason),
+         em = ym ? null : mm,
+         bm = ym ? null : xm,
+         Dm = Promise.all([Promise.resolve().then((() => Qm(6464))), Promise.resolve().then((() => Qm(6511)))]).then((mm => {
+           let [{
+             noteShaderPackPresetRenderer: xm
+           }, {
+             noteShaderPackPresetV2Renderer: Qm,
+             presetV2RendererOf: am
+           }] = mm;
+           xm((() => Promise.resolve(null !== em && "webgpu" === (null === cm || void 0 === cm ? void 0 : cm.backend)))), Qm(am(null !== em, cm))
+         })).catch((mm => {
+           Om("the shader pack preset test could not load", mm)
+         }));
+ ... (28 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2080-L2099` → after: `L4220-L4228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4220-L4228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4220-L4228) · [Before (L2080-L2099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2080-L2099)

```diff
-           })
-         };
-       return (0, Xh.jsxs)("div", {
-         className: kh()("WorldSocialLinkRow", {
-           WorldSocialLinkRowShares: dh
-         }),
-         children: [!Ch && (0, Xh.jsx)("span", {
-           className: "WorldSocialCodeLabel",
-           children: mh("worldSocial:worldCode")
-         }), (0, Xh.jsx)(fh.c, {
-           as: "input",
-           level: 2,
-           surface: "input",
-           ref: Lh,
-           className: "WorldSocialLink",
-           readOnly: !0,
- ... (4 more removed lines; see GitHub link above)
+             const Qm = (0, am.n)(gm.builtIn) && (null !== mm || Fm());
+             return {
+               status: "active",
+               pack: {
+                 builtIn: gm.builtIn,
+                 plantless: Qm
+               },
+               harnessPolicy: Om()
+             }
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2101-L2126` → after: `L4230-L4277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4230-L4277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4230-L4277) · [Before (L2101-L2126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2101-L2126)

```diff
-         }), (0, Xh.jsxs)(Hh.c, {
-           className: "WorldSocialCopy",
-           disabled: Kh || null === ph,
-           onClick: () => {
-             Ih(!1)
-           },
-           children: [(0, Xh.jsx)(th.b, {
-             name: Yh ? "check" : "copy"
-           }), " ", mh(Yh ? "general:copied" : "general:copy")]
-         }), Vh && (0, Xh.jsxs)(Hh.c, {
-           className: "WorldSocialCopy",
-           disabled: Kh,
-           onClick: Wh.openDiscordInvite,
-           children: [(0, Xh.jsx)(th.b, {
-             name: "user-plus"
-           }), " ", mh("general:invite")]
- ... (10 more removed lines; see GitHub link above)
+           const {
+             shaderPackTextures: Ym
+           } = await Qm.e(168).then((() => Qm(11074)));
+           return {
+             status: "active",
+             pack: {
+               variants: gm.variants,
+               layers: Ym().layers,
+               keepCircleShadows: gm.keepCircleShadows
+             },
+             harnessPolicy: Om()
+           }
+         }(Km, Om)),
+         policyOf: Nm,
+         likelyGame: Vm.i,
+         core: em,
+ ... (32 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2130` → after: `L4291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4291) · [Before (L2130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2130)

```diff
-   42913: (hh, bh, Bh) => {
+   42268: (mm, xm, Qm) => {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2133-L2134` → after: `L4294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4294) · [Before (L2133-L2134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2133-L2134)

```diff
-       h: () => Wh,
-       i: () => oh
+       f: () => Om
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2136-L2157` → after: `L4296-L4307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4296-L4307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4296-L4307) · [Before (L2136-L2157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2136-L2157)

```diff
-     var xh = Bh(391),
-       Vh = Bh(1467),
-       kh = Bh(2139),
-       Oh = Bh(3860),
-       vh = Bh(3306),
-       Zh = Bh(1924),
-       Rh = Bh(42916),
-       nh = Bh(1364);
- 
-     function oh(hh, bh) {
-       var Bh;
-       return {
-         isError: !1,
-         name: hh,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== bh && void 0 !== bh ? bh : {},
- ... (6 more removed lines; see GitHub link above)
+     var am = Qm(8528);
+     const Xm = new Map([
+       [1, "entities"],
+       [2, "particle bursts"],
+       [3, "particle systems"],
+       [4, "particle rings"],
+       [5, "particle opts"],
+       [6, "particle updates"],
+       [7, "view model"],
+       [8, "animations"],
+       [9, "text"]
+     ]);
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2160-L2202` → after: `L4310-L4311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4310-L4311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4310-L4311) · [Before (L2160-L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2160-L2202)

```diff
-       let {
-         player: bh,
-         isFriend: Bh = !1,
-         status: xh,
-         showLocation: Zh = void 0 === xh,
-         pW: oh,
-         onSendFriendRequest: Wh,
-         actions: Th,
-         zIndex: Hh
-       } = hh;
-       const {
-         t: th
-       } = (0, Vh.D)();
-       let fh = xh;
-       null !== oh && void 0 !== oh && oh.on && (fh = (0, nh.jsxs)(nh.Fragment, {
-         children: [null !== xh && void 0 !== xh ? xh : (0, nh.jsx)(vh.c, {
- ... (27 more removed lines; see GitHub link above)
+       const xm = Xm.get(mm >>> am.Hd.STORE_SHIFT);
+       return void 0 === xm ? "unnamed store full" : `${xm} full at ${mm&am.Hd.ROWS}`
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2206-L2232` → after: `L4315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4315) · [Before (L2206-L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2206-L2232)

```diff
-       let {
-         row: bh,
-         pW: Bh,
-         canInvite: xh,
-         pending: kh,
-         invited: Oh,
-         onInvite: vh,
-         zIndex: Rh
-       } = hh;
-       const {
-         t: oh
-       } = (0, Vh.D)(), Th = "online" === bh.place ? Zh.c : Zh.f;
-       return (0, nh.jsx)(Wh, {
-         player: bh.friend,
-         isFriend: !0,
-         status: "here" === bh.place ? oh("worldSocial:inThisWorld") : void 0,
- ... (11 more removed lines; see GitHub link above)
+       return "store " + (mm >>> am.Hd.STORE_SHIFT)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2235` → after: `L4318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4318) · [Before (L2235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2235)

```diff
-   42899: (hh, bh, Bh) => {
+   42371: (mm, xm, Qm) => {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2239` → after: `L4324-L4325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4324-L4325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4324-L4325) · [Before (L2239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2239)

```diff
-       k: () => Th
+       l: () => Km,
+       m: () => em
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2241-L2245` → after: `L4327-L4335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4327-L4335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4327-L4335) · [Before (L2241-L2245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2241-L2245)

```diff
-     var xh = Bh(52),
-       Vh = Bh(3127),
-       kh = Bh(2678),
-       Oh = Bh(1391),
-       vh = Bh(2150);
+     var am = Qm(42e3),
+       Xm = Qm(42373);
+     const Om = "atlas:",
+       nm = 3e4;
+     class gm extends Error {
+       constructor(mm, xm) {
+         super(`fetching ${mm} answered HTTP ${xm}`), this.url = mm, this.status = xm, this.name = "TerrainTextureFetchError"
+       }
+     }
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2248-L2255` → after: `L4338-L4375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4338-L4375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4338-L4375) · [Before (L2248-L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2248-L2255)

```diff
-       const bh = {
-         lobbyName: hh,
-         answer: null,
-         response: Vh.e.getSocialSettings(hh)
-       };
-       return bh.response.then((hh => {
-         bh.answer = hh
-       })), bh
+       if (!mm.startsWith(Om)) return null;
+       const xm = Number(mm.slice(Om.length));
+       return Number.isInteger(xm) && xm >= 0 ? xm : null
+     }
+     async function cm() {
+       const mm = await Qm.e(9).then((() => Qm(40004)));
+       return {
+         atlasSheets: mm.blockAtlasUrls,
+         texture: xm => {
+           var Qm, am, Om;
+           return null !== (Qm = null !== (am = null !== (Om = mm.animatedBlockTextures[xm]) && void 0 !== Om ? Om : mm.rotatedBlockTextures[xm]) && void 0 !== am ? am : Xm.b[xm]) && void 0 !== Qm ? Qm : null
+         }
+       }
+     }
+     async function Km(mm) {
+       const xm = new AbortController,
+ ... (22 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2257` → after: `L4377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4377) · [Before (L2257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2257)

```diff
-     const Rh = new Map;
+     const ym = 8192;
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2260` → after: `L4380-L4397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4380-L4397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4380-L4397) · [Before (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2260)

```diff
-       Rh.set(hh.lobbyName, hh)
+       const {
+         width: xm,
+         height: Qm
+       } = mm, Xm = Math.max(1, Math.min(Qm, ym)), Om = (0, am.h)(xm, Xm, {
+         willReadFrequently: !0
+       });
+       if (!Om) throw new Error("no 2D context to read the texture back");
+       Om.globalCompositeOperation = "copy";
+       const nm = new Uint8Array(xm * Qm * 4);
+       for (let am = 0; am < Qm; am += Xm) {
+         const gm = Math.min(Xm, Qm - am);
+         Om.drawImage(mm, 0, am, xm, gm, 0, 0, xm, gm), nm.set(Om.getImageData(0, 0, xm, gm).data, am * xm * 4)
+       }
+       return {
+         width: xm,
+         height: Qm,
+ ... (2 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2262-L2266` → after: `L4399-L4459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4399-L4459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4399-L4459) · [Before (L2262-L2266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2262-L2266)

```diff
-     const oh = new Map;
- 
-     function Wh() {
-       var hh, bh;
-       return null !== (hh = null === (bh = Oh.userContextManager.peekCurrentUserContextOwner()) || void 0 === bh ? void 0 : bh.whamm) && void 0 !== hh ? hh : null
+     async function Fm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Km;
+       const am = [],
+         Xm = await Promise.all(mm.map((async mm => {
+           var Xm, nm;
+           const gm = null !== (Xm = null === (nm = xm.decoded) || void 0 === nm ? void 0 : nm.call(xm, mm)) && void 0 !== Xm ? Xm : null,
+             cm = null === gm ? function(mm, xm) {
+               if (mm.startsWith(Om)) {
+                 var Qm;
+                 const am = Ym(mm);
+                 return null === am ? null : null !== (Qm = xm.atlasSheets[am]) && void 0 !== Qm ? Qm : null
+               }
+               return xm.texture(mm)
+             }(mm, xm) : null,
+             Km = null !== gm && void 0 !== gm ? gm : null === cm ? null : Qm(cm);
+           if (null === Km) return am.push({
+ ... (45 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2269-L2279` → after: `L4463-L4478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4463-L4478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4463-L4478) · [Before (L2269-L2279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2269-L2279)

```diff
-     function Th(hh) {
-       const [bh] = (0, xh.useState)((() => function(hh) {
-         var bh;
-         const Bh = null !== (bh = Rh.get(hh)) && void 0 !== bh ? bh : null;
-         return null !== Bh && void 0 !== Bh && Bh.answer && "error" in Bh.answer ? null : Bh
-       }(hh))), [Bh] = (0, xh.useState)((() => function(hh, bh) {
-         if (null !== bh && void 0 !== bh && bh.answer && "settings" in bh.answer) return {
-           settings: bh.answer.settings,
-           cached: !1
-         };
-         const Bh = function(hh) {
+     function Vm() {}
+     class Dm {
+       constructor(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm,
+           Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
+         this.core = mm, this.retryMs = xm, this.keepBelow = Qm, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
+       }
+       async swap(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cm,
+           Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const am = ++this.started,
+           Xm = {
+             decode: Qm.decode,
+             wholeAtlas: Qm.wholeAtlas
+           };
+         return this.loadAndHandOver(xm, Xm, mm, (() => {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2281-L2286` → after: `L4480-L4489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4480-L4489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4480-L4489) · [Before (L2281-L2286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2281-L2286)

```diff
-           if (!hh) return null;
-           const Bh = "owner" === hh.you.role || "coOwner" === hh.you.role;
-           return {
-             visibility: hh.visibility,
-             canManage: Bh,
-             whitelist: Bh ? [...null !== (bh = hh.whitelist) && void 0 !== bh ? bh : []] : []
+           return am < this.landed || !1 === (null === (mm = Qm.wanted) || void 0 === mm ? void 0 : mm.call(Qm))
+         }), {
+           onTaken: (mm, Qm) => {
+             this.landed = am, this.current = {
+               mine: am,
+               sources: xm,
+               load: Xm,
+               RK: mm,
+               failed: Qm
+             }
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2288-L2291` → after: `L4491-L4502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4491-L4502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4491-L4502) · [Before (L2288-L2291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2288-L2291)

```diff
-         }(kh.c.get("lobbyManage"));
-         if (Bh) return {
-           settings: Bh,
-           cached: !1
+         })
+       }
+       restore(mm) {
+         var xm;
+         const Qm = this.current;
+         if (null === Qm) return Promise.resolve(null);
+         if ((null === (xm = this.restoring) || void 0 === xm ? void 0 : xm.mine) === Qm.mine) return this.restoring.done;
+         const am = {
+           mine: Qm.mine,
+           done: this.restoreLanded(Qm, mm).finally((() => {
+             this.restoring === am && (this.restoring = null)
+           }))
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2293-L2298` → after: `L4504-L4525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4504-L4525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4504-L4525) · [Before (L2293-L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2293-L2298)

```diff
-         const xh = oh.get(hh),
-           Vh = Wh(),
-           Oh = xh && null !== Vh && xh.account === Vh && !xh.settings.canManage ? xh.settings : null;
-         return {
-           settings: Oh,
-           cached: null !== Oh
+         return this.restoring = am, am.done
+       }
+       get isRestoring() {
+         return null !== this.restoring && this.restoring.mine === this.landed
+       }
+       async restoreLanded(mm, xm) {
+         const Qm = () => this.landed !== mm.mine,
+           {
+             RK: am
+           } = mm;
+         if (null !== am) return this.stopped() ? null : this.core.setTerrainTextures(am.names, am.textures, am.sizes);
+         let Xm = xm;
+         for (let Om = 0;; Om++) {
+           const xm = this.retryMs.at(Om),
+             am = {
+               allOrNothingExcept: void 0 === xm ? void 0 : mm.failed
+ ... (6 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2300-L2358` → after: `L4527-L4569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4527-L4569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4527-L4569) · [Before (L2300-L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2300-L2358)

```diff
-       }(hh, bh))), [Oh, Zh] = (0, xh.useState)(Bh.settings), [nh, Th] = (0, xh.useState)(null === Bh.settings || Bh.cached), [Hh, th] = (0, xh.useState)(!0), fh = (0, xh.useRef)(Oh);
-       fh.current = Oh;
-       const Xh = (0, xh.useRef)(Bh.cached),
-         Kh = (0, xh.useRef)(0),
-         mh = (0, xh.useRef)(0),
-         wh = (0, xh.useRef)(!1),
-         lh = (0, xh.useRef)(!0),
-         Ch = (0, xh.useCallback)(((bh, Bh) => {
-           Xh.current = !1, null !== Bh && Bh === Wh() && oh.set(hh, {
-             account: Bh,
-             settings: bh
-           })
-         }), [hh]),
-         ih = (0, xh.useCallback)((async bh => {
-           const Bh = ++Kh.current,
-             xh = Wh(),
- ... (43 more removed lines; see GitHub link above)
+       }
+       stopped() {
+         return !0 === this.core.isStopped
+       }
+       async loadAndHandOver(mm, xm, Qm, am) {
+         let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+         if (this.stopped()) return null;
+         const Om = this.core.terrainTextureNames();
+         var nm;
+         if (0 === Om.length) return null === (nm = Xm.onTaken) || void 0 === nm || nm.call(Xm, null, new Set), !0;
+         let gm, cm;
+         try {
+           gm = await mm(), cm = await Fm(Om, gm, xm.decode)
+         } catch (Dm) {
+           return am() ? null : (Qm({
+             name: null,
+ ... (27 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2360-L2363` → after: `L4571-L4586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4571-L4586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4571-L4586) · [Before (L2360-L2363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2360-L2363)

```diff
-             });
-           if (mh.current > 0) return nh;
-           const oh = wh.current;
-           return wh.current = !1, !oh && "settings" in Rh ? (Ch(Rh.settings, Zh), Lh(Rh.settings)) : (oh || Lh(Oh), ih()), nh
+               of mm) {
+               const mm = am;
+               var Qm;
+               if (!mm.detached) null === (Qm = mm.transfer) || void 0 === Qm || Qm.call(mm, 0)
+             }
+           }(ym.textures, gm.heldUntil)
+         });
+         if (bm) {
+           var Vm;
+           const mm = new Set(cm.failures.flatMap((mm => {
+             let {
+               name: xm
+             } = mm;
+             return null === xm ? [] : [xm]
+           })));
+           null === (Vm = Xm.onTaken) || void 0 === Vm || Vm.call(Xm, em ? ym : null, mm)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2368-L2373` → after: `L4592-L4594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4592-L4594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4592-L4594) · [Before (L2368-L2373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2368-L2373)

```diff
-   42905: (hh, bh, Bh) => {
-     function xh(hh, bh) {
-       const Bh = bh.toLowerCase();
-       for (const xh of hh)
-         if (xh.toLowerCase() === Bh) return !0;
-       return !1
+   42389: (mm, xm, Qm) => {
+     function am(mm) {
+       return "fetch" === mm || "timeout" === mm || "integrity" === mm ? "download" : "browser"
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2377-L2390` → after: `L4682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4682) · [Before (L2377-L2390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2377-L2390)

```diff
-       const Vh = [],
-         kh = [],
-         Oh = [];
-       for (const vh of hh) !vh.isError && vh.name && ("inGame" === vh.location.status && vh.location.inLobbyName === bh || xh(Bh, vh.name) ? kh.push({
-         friend: vh,
-         place: "here"
-       }) : "offline" === vh.location.status ? Oh.push({
-         friend: vh,
-         place: "offline"
-       }) : Vh.push({
-         friend: vh,
-         place: "online"
-       }));
-       return [...Vh, ...kh, ...Oh]
+       return "noContext" === mm || "openBrowser" === xm ? Om[xm] : "app" === xm ? nm : gm[Qm]["iphone" === xm || "chromebook" === xm ? xm : "closeBrowser"]
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2393-L2397` → after: `L4685-L4714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4685-L4714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4685-L4714) · [Before (L2393-L2397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2393-L2397)

```diff
-     function kh(hh, bh, Bh) {
-       const Vh = [],
-         kh = hh.flatMap((hh => "here" === hh.place ? [hh.friend.name] : []));
-       for (const Oh of [...kh, ...bh]) xh(Vh, Oh) || xh(Bh, Oh) || Vh.push(Oh);
-       return Vh
+     function cm(mm, xm) {
+       const Qm = "app" === xm;
+       return "download" === mm ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === mm || "noContext" === mm || "graphicsLost" === mm ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${mm}Title`,
+         help: "memory" === mm ? "wasmUnsupported:memory" + (Qm ? "HelpApp" : "Help") : Ym(mm, xm, "last").first,
+         helpValues: {},
+         discordLink: !1,
+ ... (14 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2401` → after: `L4718-L4721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4718-L4721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4718-L4721) · [Before (L2401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2401)

```diff
-       return null === hh || void 0 === hh || !hh.canManage || xh(hh.whitelist, bh) ? "none" : "whitelist" === hh.visibility ? "required" : "quiet"
+       return {
+         ...cm(mm, xm),
+         help: Ym(mm, xm, "last").still
+       }
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2404-L2407` → after: `L4724-L4728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4724-L4728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4724-L4728) · [Before (L2404-L2407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2404-L2407)

```diff
-     function vh(hh) {
-       if (null === hh) return !0;
-       const {
-         visibility: bh
+     function ym(mm, xm, Qm) {
+       let {
+         stillNone: am,
+         keepsTrying: Xm,
+         framed: Om
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2409` → after: `L4730-L4752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4730-L4752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4730-L4752) · [Before (L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2409)

```diff
-       return "public" === bh || "unlisted" === bh || "whitelist" === bh && hh.canManage
+       const nm = Ym(mm, xm, Om ? "framed" : "waiting"),
+         gm = {
+           ...cm(mm, xm),
+           help: am ? nm.still : nm.first
+         };
+       return Xm ? {
+         ...gm,
+         note: "wasmUnsupported:keepsTrying"
+       } : gm
+     }
+ 
+     function em(mm, xm) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: xm ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+ ... (7 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2413-L2418` → after: `L4756-L4759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4756-L4759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4756-L4759) · [Before (L2413-L2418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2413-L2418)

```diff
-       if (Bh) {
-         const Bh = bh.filter((bh => !xh(hh.whitelist, bh)));
-         return {
-           ...hh,
-           whitelist: [...hh.whitelist, ...Bh]
-         }
+       const am = xm ? "wasmScreens:glOpenLostHelpApp" : Qm ? "wasmScreens:glOpenLostHelp" : "wasmScreens:glOpenLostHelpNoDiscord";
+       return {
+         ...em(mm, Qm),
+         help: am
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2421-L2422` → after: `L4765-L4771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4765-L4771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4765-L4771) · [Before (L2421-L2422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2421-L2422)

```diff
-         ...hh,
-         whitelist: hh.whitelist.filter((hh => !xh(bh, hh)))
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2426-L2429` → after: `L4775-L4786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4775-L4786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4775-L4786) · [Before (L2426-L2429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2426-L2429)

```diff
-     function Rh(hh, bh) {
-       const Bh = [];
-       for (let xh = 0; xh < hh.length; xh += bh) Bh.push(hh.slice(xh, xh + bh));
-       return Bh
+     function Vm(mm, xm, Qm) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: Qm ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: mm.reason
+         },
+         discordLink: null === mm.name,
+         confirm: xm ? "general:reconnect" : mm.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
+       }
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2441` → after: `L4789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4789) · [Before (L2441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2441)

```diff
-   43155: (hh, bh, Bh) => {
+   42254: (mm, xm, Qm) => {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2445-L2446` → after: `L4794-L4801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4794-L4801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4794-L4801) · [Before (L2445-L2446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2445-L2446)

```diff
-     var xh = Bh(52),
-       Vh = Bh(4869);
+     var am = Qm(89),
+       Xm = Qm(7530);
+     const Om = "webgpuPipeline";
+ 
+     function nm(mm) {
+       return mm.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+     }
+     let gm = null;
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2449-L2461` → after: `L4804-L4855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4804-L4855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4804-L4855) · [Before (L2449-L2461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2449-L2461)

```diff
-       const hh = (0, Vh.h)("lobbyLeaderboardInfo");
-       return (0, xh.useMemo)((() => function(hh) {
-         if (null === hh) return null;
-         const bh = Object.entries(hh),
-           Bh = bh.filter((hh => {
-             let [, bh] = hh;
-             return void 0 !== bh
-           }));
-         if (Bh.length === bh.length) return hh;
-         const xh = Object.fromEntries(Bh),
-           Vh = Object.keys(hh).filter((hh => !Object.hasOwn(xh, hh)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Vh.join(", ")}`), xh
-       }(hh)), [hh])
+       if (null === gm) try {
+         mm = (0, am.getBrowserName)(), xm = (0, am.getBrowserVersion)(), Qm = (0, am.getOperatingSystem)(), Xm = (0, am.getOperatingSystemVersion)(), gm = `${mm.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===xm?"unknown":nm(xm)}-${Qm}${void 0===Xm?"":`_${nm(Xm)}`}`
+       } catch (Om) {
+         console.warn("The user agent couldn't be read for its browser code", Om), gm = "unknown"
+       }
+       var mm, xm, Qm, Xm;
+       return gm
+     }
+ 
+     function cm() {
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
+       const xm = `WGPU-${Ym()}`,
+         am = (mm, am) => {
+           const {
+             reason: nm,
+             message: gm
+ ... (36 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2464` → after: `L4858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4858) · [Before (L2464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2464)

```diff
-   8533: (hh, bh, Bh) => {
+   8682: (mm, xm, Qm) => {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2471` → after: `L4863-L4864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4863-L4864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4863-L4864) · [Before (L2471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2471)

```diff
-       b: () => Oh,
+       L: () => cm,
+       e: () => nm,
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2474-L2475` → after: `L4867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4867) · [Before (L2474-L2475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2474-L2475)

```diff
-       l: () => Wh,
-       p: () => fh,
+       m: () => em,
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2477` → after: `L4869-L4871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4869-L4871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/153.js#L4869-L4871) · [Before (L2477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/153.js#L2477)

```diff
-       u: () => xh,
+       s: () => Ym,
+       t: () => am,
+       x: () => Fm,
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (115 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L2)

```diff
- export const ids = [154];
+ export const ids = [151, 154];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L4)

```diff
-   10222: (hh, bh, Bh) => {
+   44998: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L6)

```diff
-       default: () => oB
+       LobbyManageView: () => Ax
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L8-L11` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L8-L17) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L8-L11)

```diff
-     Bh(8482);
-     var xh = Bh(52),
-       Vh = Bh(1986),
-       kh = Bh(1467),
+     var am = Qm(54),
+       Xm = Qm(1969),
+       Om = Qm(43124),
+       nm = Qm(5088),
+       gm = Qm(5092),
+       Ym = Qm(42958),
+       cm = Qm(1349),
+       Km = Qm.n(cm),
+       ym = Qm(1469),
+       em = Qm(39801),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L13-L51` → after: `L19-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L19-L34) · [Before (L13-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L13-L51)

```diff
-       vh = Bh(1937),
-       Zh = Bh(1924),
-       Rh = Bh(1384),
-       nh = Bh(1388),
-       oh = Bh(1114),
-       Wh = Bh(10226),
-       Th = Bh(10229),
-       Hh = Bh(7804),
-       th = Bh(10240),
-       fh = Bh(10183),
-       Xh = Bh(10199),
-       Kh = (Bh(10190), Bh(429)),
-       mh = Bh(1535),
-       wh = Bh(734),
-       lh = Bh(1965),
-       Ch = Bh(7534),
- ... (23 more removed lines; see GitHub link above)
+       bm = Qm(1949),
+       Vm = Qm(1139);
+     var Dm = Qm(2762),
+       um = Qm(4014),
+       Pm = Qm(1934),
+       tm = Qm(42719),
+       Jm = Qm(3999),
+       Am = Qm(3947),
+       Zm = Qm(2759),
+       km = Qm(42859),
+       om = Qm(2177),
+       Sm = Qm(6111),
+       Tm = Qm(43115),
+       rm = Qm(2653),
+       dm = Qm(2307),
+       sm = Qm(1375);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L56-L60` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L38) · [Before (L56-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L56-L60)

```diff
-         game: xh,
-         opening: Vh,
-         dimmed: Zh,
-         failed: Rh,
-         onOpen: nh
+         status: xm
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L62-L104` → after: `L40-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L40-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L40-L46) · [Before (L62-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L62-L104)

```diff
-       const {
-         t: oh
-       } = (0, kh.D)();
-       return (0, Ih.jsxs)("li", {
-         children: [(0, Ih.jsxs)("button", {
-           type: "button",
-           className: "StudioMonetiseGame",
-           "aria-disabled": Vh || Zh,
-           "aria-busy": Vh,
-           onClick: nh,
-           children: [(0, Ih.jsx)("span", {
-             className: "StudioMonetiseFoundThumbnail",
-             children: (0, Ih.jsx)(Yh.c, {
-               game: xh
-             })
-           }), (0, Ih.jsxs)("span", {
- ... (27 more removed lines; see GitHub link above)
+       return (0, sm.jsx)("span", {
+         className: Km()("LobbyManageStatus", {
+           LobbyManageStatusRefused: !xm.ok
+         }),
+         children: (0, sm.jsx)(rm.b, {
+           text: xm.text
+         })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L110-L143` → after: `L52-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L52-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L52-L57) · [Before (L110-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L110-L143)

```diff
-         games: bh
-       } = hh;
-       const {
-         userContext: Bh
-       } = (0, nh.e)(), Vh = (0, ih.useNavigatePreserveSearch)(), [kh, Oh] = (0, xh.useState)(null), [vh, Zh] = (0, xh.useState)(null), Rh = (0, dh.b)();
-       return (0, Ih.jsx)(Ih.Fragment, {
-         children: bh.map((hh => (0, Ih.jsx)(Nh, {
-           game: hh,
-           opening: kh === hh.schematicId,
-           dimmed: null !== kh && kh !== hh.schematicId,
-           failed: vh === hh.schematicId,
-           onOpen: () => {
-             (async hh => {
-               if (null === kh) {
-                 Oh(hh), Zh(null);
-                 try {
- ... (18 more removed lines; see GitHub link above)
+         names: xm,
+         cap: Qm,
+         filterFrom: Xm,
+         moreLabel: Om,
+         reveal: nm = null,
+         renderRow: gm
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L147-L192` → after: `L61-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L61-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L61-L69) · [Before (L147-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L147-L192)

```diff
-       } = (0, kh.D)(), vh = "fulfilled" === Bh.status ? Bh.value : null, Zh = "fulfilled" === xh.status ? xh.value : [], Rh = null === vh && 0 === Zh.length, nh = "rejected" === Bh.status && "rejected" === xh.status, oh = [Rh && !nh ? (Wh = "rejected" === Bh.status, Th = "rejecte … [truncated]
-       var Wh, Th;
-       return (0, Ih.jsxs)(Ih.Fragment, {
-         children: [!Rh && (0, Ih.jsxs)("ul", {
-           className: "StudioMonetiseGames",
-           children: [null !== vh && (0, Ih.jsx)("li", {
-             children: (0, Ih.jsxs)(ih.LinkPreserveSearch, {
-               className: "StudioMonetiseGame",
-               to: (0, Xh.c)(vh.dbId, !0),
-               children: [(0, Ih.jsxs)("span", {
-                 className: "StudioMonetiseGameText",
-                 children: [(0, Ih.jsx)("span", {
-                   className: "StudioMonetiseGameTitle",
-                   children: null !== (bh = vh.name) && void 0 !== bh ? bh : vh.dbId
-                 }), (0, Ih.jsx)("span", {
-                   className: "StudioMonetiseGameCounts",
- ... (30 more removed lines; see GitHub link above)
+       } = (0, ym.A)(), [cm, Km] = (0, am.useState)(!1), [em, bm] = (0, am.useState)(""), Vm = cm || null !== nm && xm.indexOf(nm) >= Qm, Dm = (Vm || xm.length <= Qm) && null !== Xm && xm.length > Xm, Pm = em.trim().toLowerCase();
+       let tm = Vm ? xm : xm.slice(0, Qm);
+       return Dm && "" !== Pm && (tm = tm.filter((mm => mm.toLowerCase().includes(Pm)))), (0, sm.jsxs)(sm.Fragment, {
+         children: [Dm && (0, sm.jsx)(dm.b, {
+           className: "LobbyManageFilter",
+           placeholderText: Ym("lobbyManage:findName"),
+           ariaLabel: Ym("lobbyManage:findName"),
+           onValueChange: mm => {
+             bm(mm)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L194-L240` → after: `L71-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L71-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L71-L85) · [Before (L194-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L194-L240)

```diff
-         }(Vh, hh).then((hh => {
-           bh === wh.current && (Kh({
-             ...hh,
-             search: bh
-           }), fh(!1))
-         }))
-       }, dh = () => {
-         const hh = Wh.trim();
-         hh !== oh ? Rh((bh => {
-           (0, Ch.j)(bh, Sh, "" === hh ? null : hh)
-         })) : "" === hh || th || Yh(hh)
-       };
-       return (0, xh.useEffect)((() => {
-         Th(oh), null !== lh.current && (lh.current.value = oh), "" === oh ? (wh.current++, Kh(null), fh(!1)) : Yh(oh)
-       }), [oh]), (0, ph.b)(ih, th), (0, Ih.jsxs)(Qh.c, {
-         level: 2,
- ... (31 more removed lines; see GitHub link above)
+         }), tm.length > 0 && (0, sm.jsx)("div", {
+           className: "PlayerRows",
+           children: tm.map(((mm, xm) => gm(mm, tm.length - xm)))
+         }), !Vm && xm.length > Qm && (0, sm.jsx)("div", {
+           className: "LobbyManageMore",
+           children: (0, sm.jsx)(um.f, {
+             label: (0, sm.jsxs)(sm.Fragment, {
+               children: [Om, " ", (0, sm.jsx)(Fm.d, {
+                 name: "angle-down"
+               })]
+             }),
+             onClick: () => {
+               Km(!0)
+             }
+           })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L253` → after: `L92-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L92-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L92-L97) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L253)

```diff
-         canEdit: bh
+         value: xm,
+         placeholder: Qm,
+         ariaLabel: Xm,
+         maxLength: Om,
+         wide: nm = !1,
+         onSave: gm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L255-L277` → after: `L99-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L99-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L99-L136) · [Before (L255-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L255-L277)

```diff
-       const {
-         t: Bh
-       } = (0, kh.D)(), xh = (0, fh.l)(), Vh = (0, Ih.jsxs)(Ih.Fragment, {
-         children: [Bh("creatorMonetise:noGamesLink"), (0, Ih.jsx)(Oh.b, {
-           name: "arrow-right"
-         })]
-       });
-       return (0, Ih.jsxs)(Qh.c, {
-         level: 2,
-         surface: "panel",
-         className: "StudioMonetiseSection StudioMonetiseNoGames",
-         children: [(0, Ih.jsx)(Oh.b, {
-           name: "gamepad"
-         }), (0, Ih.jsx)("p", {
-           children: Bh(bh ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
-         }), bh && xh && (0, Ih.jsx)("span", {
- ... (7 more removed lines; see GitHub link above)
+       const Ym = (0, am.useRef)(null),
+         [cm, ym] = (0, am.useState)(0),
+         em = (0, am.useRef)(!0),
+         Fm = (0, am.useRef)(null),
+         bm = (0, am.useRef)({
+           value: xm,
+           onSave: gm
+         });
+       bm.current = {
+         value: xm,
+         onSave: gm
+       };
+       const Vm = () => {
+         const mm = Fm.current;
+         Fm.current = null, null !== mm && mm !== bm.current.value && bm.current.onSave(mm).then((() => {
+           em.current && ym((mm => mm + 1))
+ ... (22 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L283` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L150-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L150-L156) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L283)

```diff
-         game: bh
+         name: gm,
+         place: cm,
+         openedIn: Km,
+         isYou: em,
+         manage: bm,
+         hiddenNames: Vm,
+         zIndex: Dm
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L286-L297` → after: `L159-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L159-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L159-L238) · [Before (L286-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L286-L297)

```diff
-         t: Bh
-       } = (0, kh.D)(), xh = (0, fh.l)(), Vh = bh.products.filter((hh => "membership" === hh.kind)).length, vh = bh.products.filter(qh.m).length, Zh = bh.products.filter(jh.s).length;
-       return (0, Ih.jsx)("li", {
-         children: (0, Ih.jsxs)(ih.LinkPreserveSearch, {
-           className: "StudioMonetiseGame",
-           to: (0, Xh.g)(bh.schematicId, xh),
-           children: [(0, Ih.jsxs)("span", {
-             className: "StudioMonetiseGameText",
-             children: [(0, Ih.jsx)("span", {
-               className: "StudioMonetiseGameTitle",
-               children: bh.published ? bh.name : Bh("creatorMonetise:gameDraft", {
-                 name: bh.name
+         t: um,
+         selectedLanguage: rm
+       } = (0, ym.A)(), [dm, fm] = (0, am.useState)(null), {
+         state: hm
+       } = bm, wm = `player:${gm}`, Im = (0, tm.i)(cm, null !== hm.gamemodes), Em = bm.statusOf(wm), Bm = bm.isPending(wm), pm = (0, Ym.c)(), lm = Date.now(), Mm = mm => {
+         var xm, Qm;
+         return null !== (xm = null === (Qm = (mm => hm.roles.find((xm => xm.role === mm)))(mm)) || void 0 === Qm ? void 0 : Qm.label) && void 0 !== xm ? xm : mm
+       }, im = mm => {
+         const xm = Nm[mm];
+         return void 0 === xm ? void 0 : um(xm)
+       }, Wm = "here" === cm.section || "away" === cm.section ? cm.player : null, jm = null !== (xm = pm.get("role")) && void 0 !== xm ? xm : null === Wm || void 0 === Wm ? void 0 : Wm.role, qm = "here" === cm.section ? cm.player.id : null, zm = (0, Zm.e)(gm), Lm = null === qm ? n … [truncated]
+         bm.send(...arguments)
+       }, Rm = (mm, xm) => {
+         pm.hold("role", mm, bm.send({
+           type: "setRole",
+           name: gm,
+ ... (64 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L299-L313` → after: `L240-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L240-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L240-L347) · [Before (L299-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L299-L313)

```diff
-             }), (0, Ih.jsxs)("span", {
-               className: "StudioMonetiseGameCounts",
-               children: [Bh("creatorMonetise:gameCounts", {
-                 products: bh.products.length - Vh,
-                 memberships: Vh
-               }), Zh > 0 && (0, Ih.jsx)("span", {
-                 className: "StudioMonetiseGameRejected",
-                 children: Bh("creatorMonetise:gameRejected", {
-                   count: Zh
-                 })
-               }), vh > 0 && (0, Ih.jsx)("span", {
-                 className: "StudioMonetiseGameInReview",
-                 children: Bh("creatorMonetise:gameInReview", {
-                   count: vh
-                 })
+             }), (0, sm.jsx)(Pm.g, {
+               className: "LobbyManageIconButton SmallTextLight",
+               onClick: () => {
+                 fm(null)
+               },
+               children: um("general:cancel")
+             })]
+           }), null === dm && (0, sm.jsxs)(sm.Fragment, {
+             children: [(0, sm.jsxs)("div", {
+               className: "LobbyManageChoices",
+               children: [Im.gamemode && null !== Wm && (0, sm.jsx)(Sm.c, {
+                 options: (null !== (Om = hm.gamemodes) && void 0 !== Om ? Om : []).map((mm => ({
+                   value: mm.value,
+                   label: (0, Tm.e)(um, mm.label, Vm)
+                 }))),
+                 value: null !== (nm = pm.get("gamemode")) && void 0 !== nm ? nm : Wm.gamemode,
+ ... (92 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L325-L327` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L359-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L359-L361) · [Before (L325-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L325-L327)

```diff
-         owner: bh,
-         justAccepted: Bh,
-         state: xh
+         manage: nm,
+         focusRequest: gm,
+         onFocused: Ym
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L331-L367` → after: `L365-L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L365-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L365-L434) · [Before (L331-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L331-L367)

```diff
-       } = (0, kh.D)(), Zh = null === bh, Rh = "loaded" === xh.status ? xh.data : null, nh = null === Rh ? 0 : (0, Dh.c)(Rh);
-       return (0, Ih.jsxs)(Ih.Fragment, {
-         children: [Bh && (0, Ih.jsxs)("div", {
-           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
-           children: [(0, Ih.jsx)(Oh.b, {
-             name: "circle-check"
-           }), Vh("creatorMonetise:accepted")]
-         }), "monetiseRevoked" === (null === bh || void 0 === bh ? void 0 : bh.tab) && (0, Ih.jsxs)("div", {
-           className: "StudioMonetiseNotice",
-           children: [(0, Ih.jsx)(Oh.b, {
-             name: "ban"
-           }), Vh("creatorMonetise:offForCreator")]
-         }), "loading" === xh.status && (0, Ih.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, Ih.jsx)(vh.c, {})
-         }), "error" === xh.status && (0, Ih.jsx)("div", {
- ... (21 more removed lines; see GitHub link above)
+       } = (0, ym.A)(), Km = (0, Dm.k)("players"), em = (0, Dm.k)("hiddenPlayerNames"), bm = (0, am.useRef)(null), {
+         state: Vm
+       } = nm, Jm = null === Km.localId ? null : null !== (xm = null === (Qm = Km.byId[Km.localId]) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : null, [Am] = (0, am.useState)((() => (0, tm.s)(Vm, Jm))), Zm = (0, tm.l)(Am, Vm, Jm), [km, om] = (0, am.useState)(!1), S … [truncated]
+       (0, am.useEffect)((() => {
+         var mm, xm;
+         if (null === gm) return;
+         const Qm = null === (mm = bm.current) || void 0 === mm ? void 0 : mm.querySelector(`[data-lobby-manage-row="${CSS.escape(gm.name)}"]`);
+         null === Qm || void 0 === Qm || Qm.scrollIntoView({
+           block: "center"
+         }), null === Qm || void 0 === Qm || null === (xm = Qm.querySelector(".ProfilePreview")) || void 0 === xm || xm.focus({
+           preventScroll: !0
+         }), Ym(gm.seq)
+       }), [null === gm || void 0 === gm ? void 0 : gm.seq]);
+       const rm = mm => (xm, Qm) => (0, sm.jsx)(wm, {
+         name: xm,
+         place: (0, tm.c)(Vm, xm),
+ ... (54 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L369-L373` → after: `L436-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L436-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L436-L476) · [Before (L369-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L369-L373)

```diff
-           }), (0, Ih.jsx)("ul", {
-             className: "StudioMonetiseGames",
-             children: Rh.map((hh => (0, Ih.jsx)(yh, {
-               game: hh
-             }, hh.schematicId)))
+           }), Tm && (0, sm.jsx)("div", {
+             className: "LobbyManageBoxStatus",
+             children: (0, sm.jsx)(Gm, {
+               status: Tm
+             })
+           }), (0, sm.jsx)(fm, {
+             names: Zm.here,
+             cap: Zm.here.length,
+             filterFrom: 20,
+             moreLabel: "",
+             renderRow: rm("here")
+           })]
+         }), Zm.away.length > 0 && (0, sm.jsxs)(Im.d, {
+           className: "LobbyManageBox",
+           children: [(0, sm.jsx)(um.f, {
+             label: cm("lobbyManage:notHere"),
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L378-L386` → after: `L481-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L481-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L481-L488) · [Before (L378-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L378-L386)

```diff
-     var rh = Bh(8411),
-       Uh = Bh(10051),
-       Ah = Bh(10456);
- 
-     function Mh(hh, bh) {
-       const Bh = new Set(hh);
-       for (const xh of bh) Bh.add(xh.product.schematicId);
-       return [...Bh]
-     }
+     var Bm = Qm(8682),
+       pm = Qm(42830),
+       lm = Qm(42851),
+       Mm = Qm(42842),
+       im = Qm(42835),
+       Wm = Qm(3203),
+       jm = Qm(42863),
+       qm = Qm(42870);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L389-L399` → after: `L491-L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L491-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L491-L493) · [Before (L389-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L389-L399)

```diff
-       let {
-         items: bh,
-         games: Bh
-       } = hh;
-       return Bh.flatMap((hh => {
-         const Bh = bh.filter((bh => bh.product.schematicId === hh));
-         return 0 === Bh.length ? [] : [{
-           schematicId: hh,
-           items: Bh
-         }]
-       }))
+       const xm = new Set;
+       for (const Qm of mm) xm.add(Qm.toLowerCase());
+       return xm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L403` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L497) · [Before (L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L403)

```diff
-       var bh;
+       var xm, Qm;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L405-L406` → after: `L499-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L499-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L499-L505) · [Before (L405-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L405-L406)

```diff
-         schematicId: Bh,
-         items: xh
+         state: Xm,
+         lobbyName: Om,
+         listed: nm,
+         isListed: gm,
+         qP: Ym,
+         hG: cm,
+         statusOf: Km
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L408` → after: `L507-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L507-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L507-L607) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L408)

```diff
-       return null !== (bh = xh[0].gameName) && void 0 !== bh ? bh : Bh
+       const {
+         t: em,
+         selectedLanguage: Fm
+       } = (0, ym.A)(), bm = (0, om.i)(), Vm = (0, Dm.k)("players"), Pm = null === Vm.localId ? null : null !== (xm = null === (Qm = Vm.byId[Vm.localId]) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : null, tm = (0, am.useMemo)((() => (0, im.h)(bm.friends, Om, Xm.her … [truncated]
+         let {
+           refused: xm,
+           listed: Qm,
+           here: am,
+           friends: Xm,
+           excluded: Om
+         } = mm;
+         const nm = zm(Om),
+           gm = mm => mm.filter((mm => {
+             const xm = mm.toLowerCase();
+             return !nm.has(xm) && (nm.add(xm), !0)
+           }));
+ ... (85 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L413-L415` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L612-L613) · [Before (L413-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L413-L415)

```diff
-         items: bh,
-         gamesWithMore: Bh,
-         cursor: xh
+         manage: xm,
+         listing: Qm
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L417-L428` → after: `L615-L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L615-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L615-L671) · [Before (L417-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L417-L428)

```diff
-       return {
-         games: Eh({
-           items: bh,
-           games: Mh([], bh)
-         }).map((hh => ({
-           ...hh,
-           more: Bh.includes(hh.schematicId) ? {
-             from: null
-           } : null
-         }))),
-         cursor: xh
-       }
+       const {
+         t: am
+       } = (0, ym.A)(), Om = (mm, Qm) => ((0, Xm.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: mm
+       }), xm.send({
+         type: "setListing",
+         field: mm,
+         value: Qm
+       }, `listing:${mm}`)), nm = mm => {
+         const Qm = xm.statusOf(`listing:${mm}`);
+         return Qm && !Qm.ok && (0, sm.jsx)("div", {
+           className: "LobbyManageFieldError",
+           children: (0, sm.jsx)(Gm, {
+             status: Qm
+           })
+ ... (41 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L434-L436` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L674) · [Before (L434-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L434-L436)

```diff
-     function Vb() {}
-     const kb = (0, xh.memo)((function(hh) {
-       var bh, Bh;
+     function Rm(mm) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L438-L443` → after: `L676-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L676-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L676-L678) · [Before (L438-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L438-L443)

```diff
-         game: xh,
-         counts: Vh,
-         players: vh,
-         assets: Zh,
-         review: Rh,
-         footer: nh
+         value: xm,
+         ariaLabel: Qm,
+         onSave: Xm
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L445-L497` → after: `L680-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L680-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L680-L715) · [Before (L445-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L445-L497)

```diff
-       const {
-         t: oh
-       } = (0, kh.D)(), {
-         schematicId: Wh,
-         items: Th
-       } = xh, [{
-         product: Hh,
-         ownerName: th
-       }] = Th, fh = void 0 !== Rh, Kh = (null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.sold) && void 0 !== bh ? bh : 0) > 0 || Th.some((hh => "product" === hh.product.kind && null !== hh.product.live));
-       return (0, Ih.jsxs)("li", {
-         className: "StudioMonetiseProductGame",
-         children: [(0, Ih.jsxs)("div", {
-           className: "StudioMonetiseProductGameHead",
-           children: [(0, Ih.jsxs)(ih.LinkPreserveSearch, {
-             className: "StudioMonetiseLink StudioMonetiseArrowLink",
-             to: (0, Xh.g)(Wh),
- ... (37 more removed lines; see GitHub link above)
+       const Om = (0, am.useRef)(null),
+         nm = (0, am.useRef)({
+           value: xm,
+           onSave: Xm
+         });
+       nm.current = {
+         value: xm,
+         onSave: Xm
+       };
+       const gm = (0, am.useRef)(null),
+         Ym = (0, am.useRef)(!1),
+         cm = mm => {
+           Ym.current && mm.value !== nm.current.value && mm.value !== gm.current && (gm.current = mm.value, nm.current.onSave(mm.value))
+         };
+       return (0, am.useEffect)((() => {
+         Om.current && document.activeElement !== Om.current && (Om.current.value = xm)
+ ... (20 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L499` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L717) · [Before (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L499)

```diff
-     }));
+     }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L503-L512` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L721) · [Before (L503-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L503-L512)

```diff
-         icon: bh,
-         title: Bh,
-         failed: xh,
-         empty: Vh,
-         more: kh,
-         status: Rh,
-         hasGames: nh,
-         loadingMore: oh,
-         onMore: Wh,
-         children: Th
+         manage: xm
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L514-L541` → after: `L723-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L723-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L723-L733) · [Before (L514-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L514-L541)

```diff
-       return (0, Ih.jsxs)(Qh.c, {
-         level: 2,
-         surface: "panel",
-         as: "section",
-         className: "StudioMonetiseSection StudioMonetiseProductsByGame",
-         children: [(0, Ih.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, Ih.jsx)(Oh.b, {
-             name: bh
-           }), Bh]
-         }), "loading" === Rh && (0, Ih.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, Ih.jsx)(vh.c, {})
-         }), "error" === Rh && (0, Ih.jsx)("div", {
-           className: "StudioMonetiseSectionNone",
-           children: xh
- ... (12 more removed lines; see GitHub link above)
+       const {
+         lobbyName: Qm,
+         shownLobbyName: am
+       } = (0, Dm.k)("connectedGame");
+       return xm.state.you.canSetVisibility && null !== Qm ? (0, sm.jsx)(xx, {
+         manage: xm,
+         lobbyName: Qm,
+         worldCode: null !== am && void 0 !== am ? am : Qm
+       }, Qm) : (0, sm.jsx)(Qx, {
+         manage: xm,
+         lobbyName: null !== Qm && void 0 !== Qm ? Qm : ""
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L547-L556` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L738) · [Before (L547-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L547-L556)

```diff
-       const [bh, Bh] = (0, xh.useState)(!1);
-       return [bh, (0, xh.useCallback)((bh => {
-         Bh(!0), bh.catch((bh => {
-           console.error(`Failed to load more: ${hh}`, bh), vb.NotificationProvider.showAlertPopup({
-             title: hh
-           })
-         })).finally((() => {
-           Bh(!1)
-         }))
-       }), [hh])]
+       return mm.map((mm => mm.toLowerCase())).sort().join(",")
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L562-L564` → after: `L749-L761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L749-L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L749-L761) · [Before (L562-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L562-L564)

```diff
-         userContext: bh,
-         isUserContextUpdating: Bh
-       } = (0, nh.e)(), [Vh, kh] = (0, xh.useState)(0), [Oh, vh] = (0, xh.useState)(0);
+         t: gm
+       } = (0, ym.A)(), {
+         settings: Ym,
+         loading: cm,
+         change: Km,
+         retry: em,
+         refresh: Fm
+       } = (0, pm.k)(Om), Vm = (0, om.i)(), {
+         state: Dm
+       } = Qm, tm = (0, am.useRef)(Ym);
+       tm.current = Ym;
+       const Jm = mx(null !== (xm = Dm.whitelist) && void 0 !== xm ? xm : []),
+         Am = null !== Dm.whitelist;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L566-L586` → after: `L763-L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L763-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L763-L771) · [Before (L566-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L566-L586)

```diff
-         const hh = setTimeout((() => {
-           vh(Vh)
-         }), Rb);
-         return () => {
-           clearTimeout(hh)
-         }
-       }), [Vh]);
-       const [Zh, Rh] = (0, Uh.g)((async () => hb(await (0, th.v)(bh, null))), [bh, Oh], hh && !Bh, "Failed to load creator products on sale", {
-         keepOnReload: () => !0,
-         keepOnFailedReload: !0
-       }), oh = (0, xh.useCallback)((async hh => {
-         const Bh = await (0, th.v)(bh, hh);
-         Rh((bh => function(hh, bh, Bh) {
-           if (hh.cursor !== bh) return hh;
-           const {
-             games: xh,
- ... (5 more removed lines; see GitHub link above)
+         const mm = tm.current;
+         null !== mm && (mm.visibility !== Dm.visibility || Am && mx(mm.whitelist) !== Jm) && Fm()
+       }), [Dm.visibility, Jm, Am, Fm]);
+       const Zm = async (mm, xm) => {
+         let Qm = null;
+         return await Km(mm, xm, {
+           quiet: !0,
+           onAnswer: mm => {
+             Qm = mm
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L588-L604` → after: `L773-L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L773-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L773-L788) · [Before (L588-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L588-L604)

```diff
-         }(bh, hh, Bh)))
-       }), [bh, Rh]), Wh = (0, xh.useCallback)((async (hh, Bh) => {
-         const xh = await (0, th.v)(bh, Bh, hh);
-         Rh((bh => function(hh, bh, Bh, xh) {
-           const Vh = hh.games.flatMap((hh => {
-             var Vh;
-             if (hh.schematicId !== bh || (null === (Vh = hh.more) || void 0 === Vh ? void 0 : Vh.from) !== Bh) return [hh];
-             const kh = null === Bh ? xh.items : [...hh.items, ...xh.items];
-             return 0 === kh.length ? [] : [{
-               schematicId: bh,
-               items: kh,
-               more: null === xh.cursor ? null : {
-                 from: xh.cursor
-               }
-             }]
-           }));
- ... (1 more removed lines; see GitHub link above)
+         }), Qm
+       }, km = (mm, xm) => {
+         null !== xm && "error" in xm && Qm.showStatus(mm, {
+           ok: !1,
+           text: [gm(xm.error)]
+         })
+       }, Sm = async mm => {
+         if (null === Ym || mm === Ym.visibility) return;
+         (0, Xm.reportAnalyticsClick)({
+           id: "lobby_manage.set_mode",
+           value: mm
+         });
+         const xm = "whitelist" === mm ? (0, im.e)((0, im.h)(Vm.friends, Om, Dm.here.map((mm => mm.name))), Wm.e.getRecentlyInvited(Om), Ym.whitelist) : [],
+           Qm = await Zm({
+             setVisibility: mm
+           }, (xm => ({
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L606-L645` → after: `L790-L826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L790-L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L790-L826) · [Before (L606-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L606-L645)

```diff
-             games: Vh
-           }
-         }(bh, hh, Bh, xh)))
-       }), [bh, Rh]), Th = (0, xh.useCallback)((() => {
-         kh((hh => hh + 1))
-       }), []);
-       return (0, xh.useMemo)((() => ({
-         state: Zh,
-         loadMoreGames: oh,
-         loadMoreOfGame: Wh,
-         onReviewed: Th
-       })), [Zh, oh, Wh, Th])
-     }
-     const ob = (0, xh.memo)((function(hh) {
-         let {
-           game: bh,
- ... (24 more removed lines; see GitHub link above)
+             visibility: mm
+           })));
+         km("mode", Qm), null === Qm || "error" in Qm || await (async mm => {
+           for (const xm of (0, im.n)(mm, Bm.E))
+             if (!await Km({
+                 whitelistAdd: xm
+               }, (mm => (0, im.p)(mm, xm, !0)))) return !1;
+           return !0
+         })(xm)
+       }, Tm = (0, am.useMemo)((() => {
+         var mm;
+         if (null === Ym) return [];
+         const xm = null !== (mm = Dm.whitelist) && void 0 !== mm ? mm : [];
+         return [...xm.filter((mm => (0, im.l)(Ym.whitelist, mm))), ...Ym.whitelist.filter((mm => !(0, im.l)(xm, mm)))]
+       }), [Ym, Dm.whitelist]), rm = Qm.statusOf("mode");
+       return (0, sm.jsxs)("div", {
+ ... (21 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L647-L671` → after: `L828-L851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L828-L851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L828-L851) · [Before (L647-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L647-L671)

```diff
-           })
-         })
-       })),
-       Wb = (0, xh.memo)((function(hh) {
-         let {
-           load: {
-             state: bh,
-             loadMoreGames: Bh,
-             loadMoreOfGame: xh
-           }
-         } = hh;
-         const {
-           t: Vh
-         } = (0, kh.D)(), Oh = (0, rh.c)(), [vh, Zh] = Zb("creatorMonetise:onSaleFailed"), Rh = "loaded" === bh.status ? bh.data.games : [], nh = "loaded" === bh.status ? bh.data.cursor : null, oh = (0, Ah.e)(Rh);
-         return (0, Ih.jsx)(Ob, {
-           icon: "store",
- ... (9 more removed lines; see GitHub link above)
+           }), null !== Ym && "private" !== Ym.visibility && (0, sm.jsx)(Mm.e, {
+             worldCode: nm,
+             message: null,
+             discordInvite: !1,
+             pending: !1
+           })]
+         }), "whitelist" === (null === Ym || void 0 === Ym ? void 0 : Ym.visibility) && (0, sm.jsx)(Lm, {
+           state: Dm,
+           lobbyName: Om,
+           listed: Tm,
+           isListed: mm => (0, im.l)(Ym.whitelist, mm),
+           qP: (mm, xm) => {
+             (0, Xm.reportAnalyticsClick)(xm ? {
+               id: "lobby_manage.whitelist_add",
+               value: "Py"
+             } : {
+ ... (8 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L673-L717` → after: `L853-L880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L853-L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L853-L880) · [Before (L673-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L673-L717)

```diff
-           children: Rh.map((hh => (0, Ih.jsx)(ob, {
-             game: hh,
-             ...oh(hh.schematicId),
-             assets: Oh,
-             loadMoreOfGame: xh
-           }, hh.schematicId)))
-         })
-       }));
-     var Tb = Bh(1326),
-       Hb = Bh.n(Tb),
-       tb = Bh(1334),
-       fb = Bh(2973),
-       Xb = Bh(4803),
-       Kb = Bh(3928);
-     const mb = [{
-       id: "Products",
- ... (29 more removed lines; see GitHub link above)
+           hG: async mm => {
+             (0, Xm.reportAnalyticsClick)({
+               id: "lobby_manage.whitelist_add",
+               value: "field"
+             });
+             const xm = await Zm({
+               whitelistAdd: [mm]
+             }, (xm => (0, im.p)(xm, [mm], !0)));
+             return null === xm ? {
+               ok: !1,
+               error: gm("worldSocial:changeFailed")
+             } : "error" in xm ? {
+               ok: !1,
+               error: gm(xm.error)
+             } : (0, im.l)(xm.notFound, mm) ? {
+               ok: !1,
+ ... (12 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L721` → after: `L884-L889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L884-L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L884-L889) · [Before (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L721)

```diff
-     function lb() {
+     function Qx(mm) {
+       var xm;
+       let {
+         manage: Qm,
+         lobbyName: am
+       } = mm;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L724-L732` → after: `L892-L951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L892-L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L892-L951) · [Before (L724-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L724-L732)

```diff
-       } = (0, kh.D)(), bh = (0, fh.l)();
-       return (0, Ih.jsx)(Zh._, {
-         className: "StudioMonetiseFix",
-         disabled: bh,
-         href: zh.p.myGames,
-         onClick: () => {
-           (0, ih.navigatePreserveSearch)(zh.p.myGames)
-         },
-         children: hh("studio:myGames")
+       } = (0, ym.A)(), {
+         state: nm
+       } = Qm, gm = (0, Ym.c)(), cm = null !== (xm = nm.whitelist) && void 0 !== xm ? xm : [];
+       return (0, sm.jsxs)("div", {
+         className: "LobbyManagePage",
+         children: [(0, sm.jsxs)(Im.d, {
+           className: "LobbyManageBox",
+           children: [(0, sm.jsx)(um.f, {
+             label: Om("worldSocial:whoCanJoin")
+           }), (0, sm.jsx)("div", {
+             className: "LobbyManageModeText",
+             children: Om(`worldSocial:${nm.visibility}`)
+           })]
+         }), "whitelist" === nm.visibility && nm.you.canEditWhitelist && (0, sm.jsx)(Lm, {
+           state: nm,
+           lobbyName: am,
+ ... (44 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L735-L736` → after: `L954-L958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L954-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L954-L958) · [Before (L735-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L735-L736)

```diff
- 
-     function Cb(hh) {
+     var ax = Qm(11133),
+       Xx = Qm(1809);
+     const Ox = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
+     const nx = (0, am.memo)((function(mm) {
+       var xm;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L739` → after: `L963-L966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L963-L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L963-L966) · [Before (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L739)

```diff
-         isOwn: Bh
+         pending: Om,
+         hiddenNames: nm,
+         vW: gm,
+         onAction: Ym
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L743-L771` → after: `L970-L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L970-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L970-L1064) · [Before (L743-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L743-L771)

```diff
-       } = (0, kh.D)();
-       return (0, Ih.jsx)("ul", {
-         className: "StudioMonetiseRequirementList",
-         children: Hh.h.map((hh => {
-           const Vh = bh.requirements[hh];
-           return (0, Ih.jsxs)(Qh.c, {
-             level: 2,
-             surface: "card",
-             as: "li",
-             className: Hb()("StudioMonetiseRequirement", {
-               StudioMonetiseRequirementMet: Vh
-             }),
-             children: [(0, Ih.jsx)("span", {
-               className: "StudioMonetiseRequirementIcon",
-               children: (0, Ih.jsx)(Oh.b, {
-                 name: Vh ? "check" : "xmark"
- ... (13 more removed lines; see GitHub link above)
+       } = (0, ym.A)(), Km = mm => gm(Qm, mm), em = (mm, xm) => {
+         Ym(Qm, mm, xm)
+       }, Fm = (0, Tm.e)(cm, Qm.label, nm), bm = Qm.info ? (0, Tm.e)(cm, Qm.info, nm) : void 0, Vm = Qm.placeholder ? (0, Tm.e)(cm, Qm.placeholder, nm) : void 0, Dm = (null !== (xm = Qm.options) && void 0 !== xm ? xm : []).map((mm => ({
+         value: mm.value,
+         label: (0, Tm.e)(cm, mm.label, nm)
+       }))), um = Math.max(0, ...Dm.map((mm => function(mm) {
+         let xm = 0;
+         for (const Qm of mm) xm += Ox.test(Qm) ? 2 : 1;
+         return xm
+       }(mm.label)))), tm = Xm && (0, sm.jsx)("div", {
+         className: "LobbyManageRuleStatus",
+         children: (0, sm.jsx)(Gm, {
+           status: Xm
+         })
+       }), Jm = (0, sm.jsxs)("div", {
+         className: "SliderText",
+ ... (79 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L773` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1066) · [Before (L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L773)

```diff
-     }
+     }));
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L777-L779` → after: `L1070-L1072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1070-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1070-L1072) · [Before (L777-L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L777-L779)

```diff
-         status: bh,
-         isOwn: Bh,
-         onAccepted: Vh
+         names: xm,
+         pending: Qm,
+         onAction: Xm
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L783-L848` → after: `L1076-L1097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1076-L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1076-L1097) · [Before (L783-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L783-L848)

```diff
-       } = (0, kh.D)(), [Rh, nh] = (0, xh.useState)(!1), oh = null !== bh.agreement, Th = (0, fh.l)(), {
-         unmetCount: th,
-         canAccept: Xh
-       } = (0, Hh.v)(bh, Bh && !Th), Kh = function(hh) {
-         return 0 === hh ? null : 1 === hh ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
-       }(th);
-       return (0, Ih.jsxs)(Ih.Fragment, {
-         children: [(0, Ih.jsxs)(Qh.c, {
-           level: 2,
-           surface: "panel",
-           as: "section",
-           className: "StudioMonetiseOnboarding",
-           children: [(0, Ih.jsx)(Zh.K, {}), (0, Ih.jsxs)("header", {
-             className: "StudioMonetiseHero",
-             children: [(0, Ih.jsx)("span", {
-               className: "StudioMonetiseHeroIcon",
- ... (50 more removed lines; see GitHub link above)
+       } = (0, ym.A)(), nm = (0, am.useRef)(null), [gm, Ym] = (0, am.useState)(""), cm = () => {
+         const mm = gm.trim();
+         "" !== mm && (Xm(mm, "add"), nm.current && (nm.current.value = ""), Ym(""))
+       };
+       return (0, sm.jsxs)("div", {
+         className: "LobbyManageNames",
+         children: [xm.map((mm => (0, sm.jsxs)("div", {
+           className: "LobbyManageName",
+           children: [(0, sm.jsx)("span", {
+             className: "LobbyManageNameText",
+             children: mm
+           }), (0, sm.jsx)(Pm.g, {
+             className: "LobbyManageIconButton SmallTextLight",
+             ariaLabel: Om("lobbyManage:removeName", {
+               name: mm
+             }),
+ ... (6 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L851-L858` → after: `L1100-L1116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1100-L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1100-L1116) · [Before (L851-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L851-L858)

```diff
-         }), Rh && (0, Ih.jsx)(Wh.b, {
-           close: () => {
-             nh(!1)
-           },
-           mode: {
-             kind: "accept",
-             onAccepted: Vh
-           }
+         }, mm))), (0, sm.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [(0, sm.jsx)(dm.b, {
+             domRef: nm,
+             placeholderText: Om("lobbyManage:namePlaceholder"),
+             ariaLabel: Om("lobbyManage:namePlaceholder"),
+             maxLength: 32,
+             onValueChange: mm => {
+               Ym(mm)
+             },
+             onEnter: cm
+           }), (0, sm.jsx)(Pm.g, {
+             className: "SmallTextLight",
+             disabled: Qm || "" === gm.trim(),
+             onClick: cm,
+             children: Om("lobbyManage:addHere")
+ ... (1 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L865-L866` → after: `L1121-L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1121-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1121-L1122) · [Before (L865-L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L865-L866)

```diff
-       icon: "store",
-       key: "creatorPayout:helpStores"
+       group: "gameplay",
+       title: "lobbyManage:gameplay"
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L868-L875` → after: `L1124-L1125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1124-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1124-L1125) · [Before (L868-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L868-L875)

```diff
-       icon: "globe",
-       key: "creatorPayout:helpServers"
-     }, {
-       icon: "rocket-launch",
-       key: "creatorPayout:helpMarketing"
-     }, {
-       icon: "house",
-       key: "creatorPayout:helpTeam"
+       group: "world",
+       title: "lobbyManage:world"
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L878-L952` → after: `L1128-L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1128-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1128-L1146) · [Before (L878-L952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L878-L952)

```diff
-     function pb() {
-       const {
-         t: hh
-       } = (0, kh.D)(), [bh, Bh] = (0, xh.useState)(!1), Vh = () => {
-         Bh(!1)
-       };
-       return (0, Ih.jsxs)(Ih.Fragment, {
-         children: [(0, Ih.jsx)("button", {
-           type: "button",
-           className: "CreatorPayoutHelpButton",
-           "aria-label": hh("creatorPayout:help"),
-           onClick: () => {
-             Bh(!0)
-           },
-           children: (0, Ih.jsx)(Oh.b, {
-             name: "circle-question"
- ... (59 more removed lines; see GitHub link above)
+     function vx(mm, xm) {
+       return Yx.map((Qm => {
+         let {
+           group: am,
+           title: Xm
+         } = Qm;
+         const Om = mm.filter((mm => mm.group === am && void 0 === mm.parent)).map((Qm => {
+           const am = !0 === xm(Qm) ? mm.filter((mm => mm.parent === Qm.key)) : [];
+           return {
+             rule: Qm,
+             children: am
+           }
+         }));
+         return {
+           group: am,
+           title: Xm,
+ ... (3 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L956` → after: `L1150-L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1150-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1150-L1161) · [Before (L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L956)

```diff
-       return Math.round(hh * Jb)
+       return mm.flatMap((mm => {
+         let {
+           items: xm
+         } = mm;
+         return xm.flatMap((mm => {
+           let {
+             rule: xm,
+             children: Qm
+           } = mm;
+           return [xm, ...Qm]
+         }))
+       }))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L985-L986` → after: `L1166-L1167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1166-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1166-L1167) · [Before (L985-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L985-L986)

```diff
-         visible: Bh,
-         fading: xh
+         manage: xm,
+         rowsShown: Qm
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L989-L1010` → after: `L1170-L1200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1170-L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1170-L1200) · [Before (L989-L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L989-L1010)

```diff
-         milestones: Vh,
-         rolledOver: kh,
-         barPosition: Oh
-       } = hh, vh = Vh.length - 1, Zh = Math.max(0, vh - (Bh - 1)), Rh = 0 === Zh ? 0 : Vh[Zh - 1].payoutUsd, nh = 0 === Zh ? 0 : Vh[Zh - 1].barSuperGems, oh = Bh + xh, Wh = [];
-       for (let ih = Zh, Yh = Rh; Wh.length < oh; ih++) {
-         var Th, Hh;
-         const hh = ih < Vh.length ? Vh[ih] : null;
-         Yh = null !== (Th = null === hh || void 0 === hh ? void 0 : hh.payoutUsd) && void 0 !== Th ? Th : gb(Yh);
-         const bh = ih < vh ? "reached" : ih === vh ? "next" : "ahead",
-           xh = Math.max(0, Wh.length + 1 - Bh);
-         Wh.push({
-           usd: Yh,
-           barSuperGems: null !== (Hh = null === hh || void 0 === hh ? void 0 : hh.barSuperGems) && void 0 !== Hh ? Hh : Fb(Yh),
-           state: bh,
-           distance: xh
-         })
- ... (6 more removed lines; see GitHub link above)
+         t: Om
+       } = (0, ym.A)(), nm = (0, Dm.k)("hiddenPlayerNames"), {
+         rules: gm
+       } = xm.state, cm = (0, Ym.c)(), Km = mm => {
+         const xm = cm.get(mm.key);
+         return void 0 === xm ? mm.value : xm
+       }, em = vx(gm, Km), [Fm] = (0, am.useState)((() => cx(em).map((mm => mm.key)))), bm = Qm === 1 / 0 ? null : new Set(Fm.slice(0, Qm)), Vm = mm => null === bm || bm.has(mm.key), {
+         hold: Pm
+       } = cm, tm = (0, am.useCallback)(((mm, Qm) => {
+         (0, Xm.reportAnalyticsClick)({
+           id: "lobby_manage.set_rule",
+           value: mm.key
+         });
+         const am = xm.send({
+           type: "setRule",
+           key: mm.key,
+ ... (15 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1012-L1033` → after: `L1202-L1244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1202-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1202-L1244) · [Before (L1012-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1012-L1033)

```diff
-           return 1
-         },
-         fh = th(Oh),
-         Xh = Math.min(fh, th(kh)),
-         Kh = Math.max(0, hh.superGems),
-         mh = (wh = hh.memberCoreDays, Math.round(wh * Sb * Ib / 7));
-       var wh;
-       const lh = Kh + mh === 0 ? 0 : mh / (Kh + mh),
-         Ch = fh - Xh;
-       return {
-         startUsd: Rh,
-         milestones: Wh,
-         fadeFrom: Bh / oh,
-         filled: fh,
-         fill: {
-           rolledOver: Xh,
- ... (6 more removed lines; see GitHub link above)
+         }, `rule:${mm.key}`, void 0 === am ? Om("lobbyManage:setJustNow") : void 0)
+       }), [xm, Om]), Am = mm => {
+         const Qm = `rule:${mm.key}`;
+         return (0, sm.jsx)(nx, {
+           rule: mm,
+           value: Km(mm),
+           status: xm.statusOf(Qm),
+           pending: xm.isPending(Qm),
+           hiddenNames: nm,
+           vW: tm,
+           onAction: Jm
+         }, mm.key)
+       };
+       return (0, sm.jsx)("div", {
+         className: "LobbyManagePage LobbyManageRules",
+         children: em.map((mm => {
+ ... (27 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1037` → after: `L1250-L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1250-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1250-L1268) · [Before (L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1037)

```diff
-       return hh < 1e4 ? hh.toLocaleString() : (0, zb.d)(hh)
+       let {
+         sectionRef: xm,
+         held: Qm,
+         heading: am,
+         children: Xm
+       } = mm;
+       return (0, sm.jsxs)("section", {
+         ref: xm,
+         className: "ScrollSection",
+         "data-pad-initial-area": Qm || void 0,
+         children: [am && (0, sm.jsx)("div", {
+           className: "ScrollSectionHeading",
+           "data-pad-focusable": Qm || void 0,
+           "data-pad-unavailable": Qm || void 0,
+           children: (0, sm.jsx)(um.f, {
+             label: am
+ ... (3 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1039-L1040` → after: `L1270-L1315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1270-L1315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1270-L1315) · [Before (L1039-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1039-L1040)

```diff
-     var eb = Bh(10493),
-       Gb = Bh(10470);
+     var bx = Qm(44947);
+     const Vx = {
+         players: {
+           icon: "user-group",
+           title: "lobbyManage:players"
+         },
+         joining: {
+           icon: "door-open",
+           title: "lobbyManage:joining"
+         },
+         rules: {
+           icon: "list",
+           title: "lobbyManage:rules"
+         },
+         leaderboard: {
+           icon: "trophy",
+ ... (30 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1044` → after: `L1319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1319) · [Before (L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1044)

```diff
-         line: bh
+         page: xm
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1048-L1053` → after: `L1323-L1368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1323-L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1323-L1368) · [Before (L1048-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1048-L1053)

```diff
-       } = (0, kh.D)(), xh = function(hh) {
-         return null !== hh.priceSuperGems && hh.barSuperGems < hh.priceSuperGems ? hh.priceSuperGems : null
-       }(bh);
-       return (0, Ih.jsxs)("span", {
-         className: Hb()("CreatorPayoutLineCount", {
-           CreatorPayoutLineCountLost: null !== xh && bh.barSuperGems <= 0
+       } = (0, ym.A)(), am = Vx[xm];
+       return (0, sm.jsxs)(sm.Fragment, {
+         children: [(0, sm.jsx)(Fm.d, {
+           name: am.icon
+         }), " ", Qm(am.title)]
+       })
+     }
+ 
+     function tx(mm) {
+       var xm;
+       const {
+         t: Qm
+       } = (0, ym.A)(), {
+         pages: Om,
+         landing: nm
+       } = mm, gm = (0, am.useRef)(null), Ym = (0, am.useRef)(null), cm = (0, am.useRef)(null), [Fm] = (0, am.useState)(null !== (xm = null === nm || void 0 === nm ? void 0 : nm.page) && void 0 !== xm ? xm : null), bm = null !== Fm && Om.includes(Fm) ? [Fm, ...Om.filter((mm => mm  … [truncated]
+ ... (30 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1055-L1061` → after: `L1370-L1423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1370-L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1370-L1423) · [Before (L1055-L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1055-L1061)

```diff
-         children: [(0, Ih.jsx)(Xb.n, {}), null !== xh && (0, Ih.jsx)("s", {
-           className: "CreatorPayoutLineStruck",
-           children: xh.toLocaleString()
-         }), bh.barSuperGems.toLocaleString(), null !== bh.reason && (0, Ih.jsx)("span", {
-           className: "CreatorPayoutLineReason",
-           children: Bh(`creatorPayout:reason_${bh.reason}`)
-         })]
+         Sm = mm => {
+           (0, Xm.reportAnalyticsClick)({
+             id: "lobby_manage.page",
+             value: mm
+           }), om.jumpTo(mm)
+         };
+       (0, am.useLayoutEffect)((() => {
+         null !== nm && Om.includes(nm.page) && Sm(nm.page)
+       }), [null === nm || void 0 === nm ? void 0 : nm.seq]);
+       const {
+         onFocused: Tm
+       } = mm, {
+         placeHeld: rm
+       } = om, dm = (0, am.useCallback)((mm => {
+         rm(), Tm(mm)
+       }), [Tm]);
+ ... (38 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1065-L1071` → after: `L1427-L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1427-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1427-L1430) · [Before (L1065-L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1065-L1071)

```diff
-     function Pb(hh, bh) {
-       var Bh, xh;
-       switch (bh.kind) {
-         case "adjustment":
-           return null !== (Bh = bh.note) && void 0 !== Bh ? Bh : hh("creatorPayout:lineAdjustment");
-         case "superGemSale":
-           return null !== (xh = bh.productName) && void 0 !== xh ? xh : bh.sku
+     function Jx(mm) {
+       return void 0 === (null === mm || void 0 === mm ? void 0 : mm.page) ? null : {
+         page: mm.page,
+         seq: mm.seq
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1120` → after: `L1436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1436) · [Before (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1120)

```diff
-         children: bh
+         leaderboard: xm
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1122-L1123` → after: `L1438-L1459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1438-L1459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1438-L1459) · [Before (L1122-L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1122-L1123)

```diff
-       return (0, Ih.jsx)(Ih.Fragment, {
-         children: (0, db.b)() && bh
+       const Qm = (0, Ym.b)(),
+         cm = (0, gm.g)((0, Om.e)()),
+         Km = (0, nm.k)(),
+         [ym, em] = (0, am.useState)((() => Jx(Km))),
+         [Fm, bm] = (0, am.useState)(null);
+       return (0, am.useEffect)((() => {
+         null === Km && (0, Xm.reportAnalyticsClick)({
+           id: "lobby_manage.open",
+           value: "menu_tab"
+         })
+       }), []), (0, am.useEffect)((() => {
+         null !== Km && (em((mm => (null === mm || void 0 === mm ? void 0 : mm.seq) === Km.seq ? mm : Jx(Km))), void 0 !== Km.focusName && "players" === Km.page ? bm({
+           name: Km.focusName,
+           seq: Km.seq
+         }) : (0, nm.i)(Km.seq))
+       }), [null === Km || void 0 === Km ? void 0 : Km.seq]), null === Qm ? null : (0, sm.jsx)(tx, {
+ ... (6 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1128-L1131` → after: `L1564-L1568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1564-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1564-L1568) · [Before (L1128-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1128-L1131)

```diff
-       return (0, Ih.jsx)(rb, {
-         line: hh,
-         isOwn: Bh
-       }, bh)
+       return xm.map((xm => {
+         if ("string" === typeof xm) return xm;
+         const am = "str" in xm ? xm.str : xm;
+         return "string" === typeof am ? am : "entityName" in am ? am.entityName : "translationKey" in am ? mm(am.translationKey, (0, Xm.q)(am.params, Qm)) : ""
+       })).join("")
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1134-L1173` → after: `L1571-L1573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1571-L1573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1571-L1573) · [Before (L1134-L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1134-L1173)

```diff
-     function ub(hh) {
-       let {
-         progress: bh,
-         isOwn: Bh
-       } = hh;
-       const {
-         t: Vh
-       } = (0, kh.D)(), [vh, Zh] = (0, xh.useState)(!1), {
-         transactions: Rh
-       } = bh, nh = Rh.slice(0, vh ? Ab : Ub);
-       return (0, Ih.jsxs)("div", {
-         className: "CreatorPayoutSales",
-         children: [(0, Ih.jsx)("h3", {
-           className: "CreatorPayoutSubTitle",
-           children: Vh(null === bh.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
-         }), 0 === Rh.length && (0, Ih.jsx)("p", {
- ... (24 more removed lines; see GitHub link above)
+     function nm(mm, xm, Qm, Om, nm) {
+       return nm - Om < 6e4 ? mm(`${Qm}JustNow`) : mm(Qm, {
+         time: (0, am.K)((0, Xm.n)(xm, Qm), Om, nm)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1177-L1179` → after: `L1641-L1646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1641-L1646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1641-L1646) · [Before (L1177-L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1177-L1179)

```diff
-       rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
-       gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
-       cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
+       gamemode: !1,
+       roles: [],
+       fixedRole: null,
+       kick: !1,
+       ban: !1,
+       unban: !1
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1183-L1188` → after: `L1650-L1651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1650-L1651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1650-L1651) · [Before (L1183-L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1183-L1188)

```diff
-       let {
-         part: bh
-       } = hh;
-       return (0, Ih.jsx)("span", {
-         className: hB[bh]
-       })
+       const xm = mm.can.roles.filter((xm => "none" !== xm || "none" !== mm.role));
+       return xm.some((xm => xm !== mm.role)) ? xm : []
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1190-L1198` → after: `L1653-L1657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1653-L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1653-L1657) · [Before (L1190-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1190-L1198)

```diff
-     var BB = Bh(1941);
-     const xB = 4,
-       VB = {
-         visible: 7,
-         fading: 2
-       },
-       kB = {
-         visible: 3,
-         fading: 1
+ 
+     function Km(mm, xm) {
+       if ("banned" === mm.section) return {
+         ...Ym,
+         unban: !0
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1200-L1207` → after: `L1659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1659) · [Before (L1200-L1207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1200-L1207)

```diff
-     const OB = (0, xh.memo)((function(hh) {
-       let {
-         usd: bh,
-         barSuperGems: Bh,
-         state: Vh,
-         leftPercent: vh,
-         distance: Zh
-       } = hh;
+       if ("gone" === mm.section) return Ym;
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1209-L1215` → after: `L1661-L1703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1661-L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1661-L1703) · [Before (L1209-L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1209-L1215)

```diff
-         t: Rh
-       } = (0, kh.D)(), nh = (0, xh.useRef)(null), oh = "next" === Vh;
-       return (0, BB.b)(nh, oh), (0, Ih.jsxs)("li", {
-         ref: nh,
-         className: Hb()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${Vh}`, Zh > 0 && `CreatorPayoutTrackMilestone_far${Zh}`),
-         style: {
-           left: `${vh}%`
+         player: Qm
+       } = mm, am = "here" === mm.section, Xm = cm(Qm), Om = am && xm && null !== Qm.gamemode && Qm.can.gamemode;
+       return {
+         gamemode: Om,
+         roles: Xm,
+         fixedRole: 0 !== Xm.length || "none" === Qm.role && !Om ? null : Qm.role,
+         kick: am && Qm.can.kick,
+         ban: Qm.can.ban,
+         unban: !1
+       }
+     }
+ 
+     function ym(mm, xm) {
+       return mm.here.filter((mm => mm.name !== xm && "none" === mm.role && mm.can.kick)).length
+     }
+   },
+ ... (27 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1217-L1234` → after: `L1705-L1711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1705-L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1705-L1711) · [Before (L1217-L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1217-L1234)

```diff
-         children: [oh && (0, Ih.jsx)("span", {
-           className: "CreatorPayoutTrackRays"
-         }), (0, Ih.jsx)("span", {
-           className: "CreatorPayoutTrackUsd",
-           children: Rh("creatorPayout:usd", {
-             amount: jb(bh)
-           })
-         }), (0, Ih.jsx)("span", {
-           className: "CreatorPayoutTrackMarker",
-           children: "reached" === Vh && (0, Ih.jsx)(Oh.b, {
-             name: "check"
-           })
-         }), (0, Ih.jsxs)("span", {
-           className: "CreatorPayoutTrackGems",
-           children: [(0, Ih.jsx)(Xb.n, {}), (0, zb.d)(Bh)]
-         })]
- ... (2 more removed lines; see GitHub link above)
+         statusOf: mm => nm.statusOf(mm, Date.now()),
+         showStatus: (mm, xm) => {
+           nm.show(mm, xm)
+         },
+         isPending: mm => nm.isPending(mm)
+       }), [mm, xm, nm])
+     }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1236-L1334` → after: `L1713-L1725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1713-L1725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1713-L1725) · [Before (L1236-L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1236-L1334)

```diff
-     function vB(hh) {
-       let {
-         track: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, kh.D)(), {
-         milestones: xh,
-         fill: Vh,
-         filled: vh,
-         startUsd: Zh,
-         fadeFrom: Rh,
-         nextUsd: nh
-       } = bh, oh = xh.length, Wh = {
-         transform: `translateX(${0===vh?"-100%":`max(${100*(vh-1)}%, -100% + ${xB}px)`})`
-       };
- ... (83 more removed lines; see GitHub link above)
+     function gm() {
+       const [mm, xm] = (0, am.useState)(new Map);
+       return {
+         get: xm => mm.get(xm),
+         hold: (0, am.useCallback)(((mm, Qm, am) => {
+           xm((xm => new Map(xm).set(mm, Qm))), am.then((() => {
+             xm((xm => {
+               const Qm = new Map(xm);
+               return Qm.delete(mm), Qm
+             }))
+           }))
+         }), [])
+       }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1339-L1346` → after: `L1736-L1742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1736-L1742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1736-L1742) · [Before (L1339-L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1339-L1346)

```diff
-         progress: bh,
-         joined: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, kh.D)(), Vh = Db(bh, (0, oh.k)(Rh.p) ? kB : VB), {
-         fill: vh,
-         unlockedUsd: nh
+         pages: xm,
+         bodyRef: Qm,
+         innerRef: Xm,
+         tabsRef: Om,
+         mountedCount: nm,
+         lastMounted: gm,
+         placeFocused: Ym
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1348-L1393` → after: `L1744-L1822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1744-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1744-L1822) · [Before (L1348-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1348-L1393)

```diff
-       return (0, Ih.jsxs)(Ih.Fragment, {
-         children: [(0, Ih.jsx)(vB, {
-           track: Vh
-         }), Bh && (0, Ih.jsxs)("div", {
-           className: "CreatorPayoutFoot",
-           children: [(0, Ih.jsxs)("span", {
-             className: "CreatorPayoutLegend",
-             children: [vh.rolledOver > 0 && (0, Ih.jsxs)("span", {
-               className: "CreatorPayoutLegendItem",
-               children: [(0, Ih.jsx)(bB, {
-                 part: "rolledOver"
-               }), xh("creatorPayout:legendRolledOver")]
-             }), (0, Ih.jsxs)("span", {
-               className: "CreatorPayoutLegendItem",
-               children: [(0, Ih.jsx)(bB, {
-                 part: "gems"
- ... (30 more removed lines; see GitHub link above)
+       const cm = (0, am.useRef)(new Map),
+         [Km, ym] = (0, am.useState)(null),
+         em = (0, am.useRef)(Km),
+         Fm = (0, am.useRef)(0),
+         [bm, Vm] = (0, am.useState)(xm[0]),
+         Dm = null !== Km && void 0 !== Km ? Km : xm.includes(bm) ? bm : xm[0],
+         um = (0, am.useRef)(Ym);
+       um.current = Ym;
+       const Pm = mm => {
+           em.current = mm, ym(mm)
+         },
+         tm = mm => {
+           var xm;
+           const am = Qm.current,
+             Xm = cm.current.get(mm);
+           void 0 !== Xm && (!0 !== (null === (xm = um.current) || void 0 === xm ? void 0 : xm.call(um, Xm)) && (null === Xm.previousElementSibling ? am.scrollTop = 0 : Xm.scrollIntoView({
+ ... (63 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1398-L1400` → after: `L1840-L1843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1840-L1843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1840-L1843) · [Before (L1398-L1400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1398-L1400)

```diff
-         isOwn: bh,
-         joined: Bh,
-         state: xh
+         label: xm,
+         icon: Qm,
+         placeholder: Xm,
+         onSubmit: ym
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1402-L1410` → after: `L1845-L1868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1845-L1868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1845-L1868) · [Before (L1402-L1410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1402-L1410)

```diff
-       const {
-         t: Vh
-       } = (0, kh.D)();
-       let Zh = cb;
-       return Bh && (Zh = "loaded" === xh.status ? xh.data : null), (0, Ih.jsxs)(Qh.c, {
-         level: 2,
-         surface: "panel",
-         as: "section",
-         className: "StudioMonetiseSection StudioMonetisePayout",
+       const em = (0, am.useRef)(null),
+         [Fm, bm] = (0, am.useState)(""),
+         [Vm, Dm] = (0, am.useState)("Enter"),
+         [um, Pm] = (0, am.useState)(null);
+       (0, am.useEffect)((() => {
+         if ("Success" !== Vm && "Error" !== Vm) return;
+         const mm = setTimeout((() => {
+           "Success" === Vm && em.current && (em.current.value = "", bm("")), Dm("Enter")
+         }), "Success" === Vm ? 1e3 : 4e3);
+         return () => {
+           clearTimeout(mm)
+         }
+       }), [Vm]);
+       const tm = () => {
+         const mm = Fm.trim();
+         "" !== mm && "Enter" === Vm && (Dm("Loading"), ym(mm).then((mm => {
+ ... (8 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1412-L1434` → after: `L1870-L1893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1870-L1893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1870-L1893) · [Before (L1412-L1434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1412-L1434)

```diff
-           className: "CreatorPayoutTitleRow",
-           children: [(0, Ih.jsxs)("h2", {
-             className: "StudioMonetiseSectionTitle",
-             children: [(0, Ih.jsx)(Oh.b, {
-               name: "coins"
-             }), Vh(bh ? "creatorPayout:title" : "creatorPayout:titleDev")]
-           }), (0, Ih.jsx)(pb, {})]
-         }), (0, Ih.jsx)("p", {
-           className: "StudioMonetiseSectionIntro",
-           children: Vh(Bh ? "creatorPayout:intro" : "creatorPayout:introNotYet")
-         }), Bh && "loading" === xh.status && (0, Ih.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, Ih.jsx)(vh.c, {})
-         }), Bh && "error" === xh.status && (0, Ih.jsx)("p", {
-           className: "StudioMonetiseSectionNone",
-           children: Vh("creatorPayout:failedToLoad")
- ... (7 more removed lines; see GitHub link above)
+           className: Om()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Vm}`),
+           children: ["Loading" === Vm && (0, Km.jsx)(Ym.c, {}), "Success" === Vm && (0, Km.jsx)(cm.d, {
+             name: "check"
+           }), "Error" === Vm && um]
+         }), (0, Km.jsxs)("div", {
+           className: "PlayerSearch",
+           children: [(0, Km.jsx)(nm.b, {
+             className: "PlayerSearchInput",
+             domRef: em,
+             maxLength: 32,
+             placeholderText: Xm,
+             ariaLabel: Xm,
+             stopPropagation: !1,
+             onValueChange: mm => {
+               bm(mm)
+             },
+ ... (8 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1443-L1449` → after: `L1919-L1920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1919-L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1919-L1920) · [Before (L1443-L1449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1443-L1449)

```diff
-         load: {
-           state: Bh,
-           loadingMore: Vh,
-           loadMore: Oh,
-           onProduct: vh,
-           onDeleted: Zh
-         }
+         visibility: xm,
+         onPick: Qm
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1453-L1486` → after: `L1924-L1967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1924-L1967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1924-L1967) · [Before (L1453-L1486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1453-L1486)

```diff
-       } = (0, kh.D)(), nh = (0, rh.c)(), oh = "loaded" === Bh.status ? Bh.data : null, Wh = (0, xh.useMemo)((() => null === oh ? [] : Eh(oh)), [oh]), Th = (0, Ah.e)(Wh), Hh = (0, xh.useMemo)((() => ({
-         onProduct: vh,
-         onDeleted: Zh
-       })), [vh, Zh]), th = null !== (bh = null === oh || void 0 === oh ? void 0 : oh.cursor) && void 0 !== bh ? bh : null;
-       return (0, Ih.jsx)(Ob, {
-         icon: "shield-halved",
-         title: Rh("creatorMonetise:queueTitle"),
-         failed: Rh("creatorMonetise:queueFailed"),
-         empty: Rh("creatorMonetise:queueEmpty"),
-         more: Rh("creatorMonetise:queueMore"),
-         status: Bh.status,
-         hasGames: Wh.length > 0,
-         loadingMore: Vh,
-         onMore: null === th ? null : () => {
-           Oh(th)
-         },
- ... (18 more removed lines; see GitHub link above)
+       } = (0, nm.A)(), ym = (0, am.useRef)([]);
+       return (0, Ym.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": Xm("worldSocial:whoCanJoin"),
+         children: Km.map(((mm, am) => {
+           const nm = mm === xm;
+           return (0, Ym.jsxs)("button", {
+             ref: mm => {
+               ym.current[am] = mm
+             },
+             type: "button",
+             className: Om()("WorldSocialTile", {
+               WorldSocialTileSelected: nm
+             }),
+             "aria-pressed": nm,
+ ... (28 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1492` → after: `L1982-L1984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1982-L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1982-L1984) · [Before (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1492)

```diff
-         dbId: bh
+         Py: xm,
+         children: Qm,
+         ...gm
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1496-L1552` → after: `L1988-L2002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1988-L2002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L1988-L2002) · [Before (L1496-L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1496-L1552)

```diff
-       } = (0, kh.D)(), Vh = (0, fh.l)(), {
-         userContext: Kh
-       } = (0, nh.e)(), mh = (0, Hh.x)(bh, {
-         refresh: !0
-       }), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(!1), Yh = (0, xh.useRef)(null), Qh = () => {
-         Yh.current ??= Hh.f.prefetch(Kh)
-       };
-       (0, xh.useEffect)((() => () => {
-         var hh;
-         null === (hh = Yh.current) || void 0 === hh || hh.call(Yh)
-       }), []);
-       const Lh = void 0 === bh,
-         ph = Lh || Vh,
-         dh = "loaded" === mh.kind ? mh.status.tab : null,
-         Jh = "loaded" === mh.kind && "monetiseOnboarding" === dh && null !== mh.status.agreement,
-         Sh = "monetiseManage" === dh || "monetiseRevoked" === dh || Jh,
- ... (41 more removed lines; see GitHub link above)
+       } = (0, am.A)();
+       return (0, nm.jsx)("div", {
+         className: "WhitelistTickRow",
+         "data-click-sound": "on",
+         onClick: () => {
+           xm.onChange(!xm.on)
+         },
+         children: (0, nm.jsx)(Xm.f, {
+           ...gm,
+           opensProfileCard: !1,
+           children: (0, nm.jsxs)("div", {
+             className: "WhitelistTickRowActions",
+             "data-click-sound": "off",
+             onClick: mm => {
+               mm.stopPropagation()
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1554-L1571` → after: `L2004-L2013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2004-L2013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2004-L2013) · [Before (L1554-L1571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1554-L1571)

```diff
-             onProduct: (0, xh.useCallback)((hh => {
-               Oh((bh => {
-                 const Bh = bh.items.flatMap((bh => bh.product.schematicId !== hh.schematicId || bh.product.sku !== hh.sku ? [bh] : (0, qh.m)(hh) ? [{
-                   ...bh,
-                   product: hh
-                 }] : []));
-                 return {
-                   ...bh,
-                   items: Bh
-                 }
-               })), bh(hh)
-             }), [Oh, bh]),
-             onDeleted: (0, xh.useCallback)((hh => {
-               Oh((bh => {
-                 const Bh = bh.items.filter((bh => bh.product.schematicId !== hh.schematicId || bh.product.sku !== hh.sku));
-                 return {
- ... (2 more removed lines; see GitHub link above)
+             children: [Qm, (0, nm.jsx)("label", {
+               className: "WhitelistTickRowTick",
+               children: (0, nm.jsx)(Om.c, {
+                 checked: xm.on,
+                 disabled: !1,
+                 ariaLabel: Ym("worldSocial:letJoin", {
+                   playerName: gm.playerSocialPreview.name
+                 }),
+                 onChange: mm => {
+                   xm.onChange(mm.target.checked)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1573-L1639` → after: `L2015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2015) · [Before (L1573-L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1573-L1639)

```diff
-               }))
-             }), [Oh])
-           }
-         }(Gh, (0, xh.useCallback)((hh => {
-           rh(hh), Ah()
-         }), [rh, Ah])),
-         [uh, hb] = (0, xh.useState)(!1);
-       !uh && "loaded" === Eh.state.status && Eh.state.data.games.length > 0 && hb(!0);
-       const bb = (0, Ih.jsxs)(Ih.Fragment, {
-         children: [Vh && void 0 !== bh && (0, Ih.jsx)(fh.c, {
-           name: "loaded" === mh.kind ? mh.status.name : null,
-           exitTo: (0, Xh.c)(bh)
-         }), !ph && eh && (0, Ih.jsx)(fh.h, {
-           to: (0, Xh.c)(bh, !0)
-         })]
-       });
- ... (51 more removed lines; see GitHub link above)
+               })
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1641-L1664` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2017-L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2017-L2018) · [Before (L1641-L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1641-L1664)

```diff
-           })]
-         }), Gh && (0, Ih.jsx)(sh, {}), Gh && uh && Ob, "monetiseOnboarding" === Bb.tab && (0, Ih.jsx)(ib, {
-           status: Bb,
-           isOwn: ph,
-           onAccepted: () => {
-             lh(!0)
-           }
-         }), "monetiseRevoked" === Bb.tab && ph && (0, Ih.jsx)(Th.c, {
-           status: Bb
-         }), Dh && vb, (Sh || "monetiseOnboarding" === Bb.tab && ph) && (0, Ih.jsx)(RB, {
-           isOwn: ph,
-           joined: Sh,
-           state: gh
-         }), !Dh && vb, Gh && !uh && Ob, Gh && (0, Ih.jsx)(Wb, {
-           load: yh
-         }), Ch && xb && (0, Ih.jsx)(Wh.b, {
- ... (8 more removed lines; see GitHub link above)
+           })
+         })
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1668` → after: `L2022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2022) · [Before (L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1668)

```diff
-   8547: (hh, bh, Bh) => {
+   42842: (mm, xm, Qm) => {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1670` → after: `L2024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2024) · [Before (L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1670)

```diff
-       d: () => Zh
+       e: () => ym
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1672-L1676` → after: `L2026-L2033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2026-L2033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2026-L2033) · [Before (L1672-L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1672-L1676)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1326),
-       kh = Bh.n(Vh),
-       Oh = Bh(2260),
-       vh = Bh(1364);
+     var am = Qm(1469),
+       Xm = Qm(5111),
+       Om = Qm(7380),
+       nm = Qm(39607),
+       gm = Qm(39611),
+       Ym = Qm(1934),
+       cm = Qm(1835),
+       Km = Qm(1375);
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1680-L1683` → after: `L2037-L2040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2037-L2040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2037-L2040) · [Before (L1680-L1683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1680-L1683)

```diff
-         children: bh,
-         className: Bh,
-         padDefaultFocus: Vh = !1,
-         onScrolledToEnd: Zh
+         worldCode: xm,
+         message: Qm,
+         discordInvite: ym,
+         pending: em
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1685-L1700` → after: `L2042-L2065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2042-L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2042-L2065) · [Before (L1685-L1700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1685-L1700)

```diff
-       const Rh = (0, xh.useRef)(null),
-         {
-           after: nh
-         } = (0, Oh.k)(Rh, "y");
-       return (0, xh.useEffect)((() => {
-         nh || null === Zh || void 0 === Zh || Zh()
-       }), [nh, Zh]), (0, vh.jsx)("div", {
-         ref: Rh,
-         className: kh()("ScrollToEndText", Bh, {
-           ScrollToEndTextMoreBelow: nh
-         }),
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         "data-click-sound": "off",
-         "data-pad-default-focus": Vh || void 0,
-         children: bh
+       const {
+         t: Fm
+       } = (0, am.A)(), bm = (0, Xm.e)(), Vm = (0, nm.e)(bm && null === Qm);
+       return null !== Qm ? (0, Km.jsxs)("div", {
+         className: "InviteLinkRow WorldLinkRowMessage",
+         children: [(0, Km.jsx)(cm.d, {
+           name: "lock"
+         }), (0, Km.jsx)("span", {
+           children: Qm
+         })]
+       }) : (0, Km.jsx)(gm.e, {
+         kind: bm ? "link" : "code",
+         text: bm ? Vm : xm,
+         label: Fm(bm ? "worldSocial:worldLink" : "worldSocial:worldCode"),
+         clickId: "world_social.copy_link",
+         pending: em,
+ ... (8 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1704` → after: `L2069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2069) · [Before (L1704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1704)

```diff
-   10503: (hh, bh, Bh) => {
+   42859: (mm, xm, Qm) => {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1707` → after: `L2072-L2073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2072-L2073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2072-L2073) · [Before (L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1707)

```diff
-       h: () => Oh
+       h: () => em,
+       l: () => ym
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1709-L1889` → after: `L2075-L2082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2075-L2082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2075-L2082) · [Before (L1709-L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1709-L1889)

```diff
-     const xh = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
-       suffix: "SQig"
-     }, {
-       threshold: 10n ** 168n,
-       suffix: "QiQig"
-     }, {
- ... (165 more removed lines; see GitHub link above)
+     var am = Qm(428),
+       Xm = Qm(1469),
+       Om = Qm(2177),
+       nm = Qm(3999),
+       gm = Qm(3392),
+       Ym = Qm(1934),
+       cm = Qm(42863),
+       Km = Qm(1375);
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1891-L1898` → after: `L2084-L2093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2084-L2093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2084-L2093) · [Before (L1891-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1891-L1898)

```diff
-     function Vh(hh) {
-       let bh, Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
-       if ("number" === typeof hh) {
-         if (!Number.isFinite(hh)) return "0";
-         if (Math.abs(hh) < 100) {
-           const bh = hh < 0 ? "-" : "",
-             Bh = Math.abs(hh);
-           return Bh >= 10 ? `${bh}${Bh.toFixed(1).replace(/\.0$/,"")}` : `${bh}${Bh.toFixed(2).replace(/\.?0+$/,"")}`
+     function ym(mm, xm) {
+       var Qm;
+       return {
+         isError: !1,
+         name: mm,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== xm && void 0 !== xm ? xm : {},
+         nameColour: null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.nameColour) && void 0 !== Qm ? Qm : am.b,
+         location: {
+           status: "offline"
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1920-L1929` → after: `L2097-L2098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2097-L2098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2097-L2098) · [Before (L1920-L1929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1920-L1929)

```diff
-     const kh = xh.map((hh => {
-       let {
-         threshold: bh,
-         suffix: Bh
-       } = hh;
-       return {
-         threshold: Number(bh),
-         suffix: Bh
-       }
-     })).filter((hh => {
+ 
+     function em(mm) {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1931` → after: `L2100-L2107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2100-L2107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2100-L2107) · [Before (L1931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1931)

```diff
-         threshold: bh
+         player: xm,
+         isFriend: Qm = !1,
+         status: am,
+         showLocation: Ym = void 0 === am,
+         Py: ym,
+         onSendFriendRequest: em,
+         actions: Fm,
+         zIndex: bm
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1933-L1934` → after: `L2109-L2142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2109-L2142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2109-L2142) · [Before (L1933-L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1933-L1934)

```diff
-       return Number.isFinite(bh)
-     }));
+       const {
+         t: Vm
+       } = (0, Xm.A)();
+       let Dm = am;
+       null !== ym && void 0 !== ym && ym.on && (Dm = (0, Km.jsxs)(Km.Fragment, {
+         children: [null !== am && void 0 !== am ? am : (0, Km.jsx)(gm.c, {
+           socialPreview: xm
+         }), (0, Km.jsxs)("span", {
+           className: "WorldSocialCanJoin",
+           children: [" \xb7 ", Vm("worldSocial:canJoin")]
+         })]
+       }));
+       const um = {
+         playerSocialPreview: xm,
+         isFriend: Qm,
+         hideFriendBadge: !0,
+ ... (18 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1937-L1949` → after: `L2145-L2171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2145-L2171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2145-L2171) · [Before (L1937-L1949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1937-L1949)

```diff
-       const bh = Math.abs(hh),
-         Bh = hh < 0 ? "-" : "";
-       for (const {
-           threshold: xh,
-           suffix: Vh
-         }
-         of kh)
-         if (bh >= xh) {
-           const hh = bh / xh;
-           if (hh >= 1e3) return `${Bh}${bh.toExponential(2).replace("e+","e")}`;
-           let kh;
-           return kh = hh >= 100 ? Math.floor(hh).toString() : hh >= 10 ? hh.toFixed(1).replace(/\.0$/, "") : hh.toFixed(2).replace(/\.?0+$/, ""), `${Bh}${kh}${Vh}`
-         } return `${Bh}${bh}`
+       let {
+         row: xm,
+         Py: Qm,
+         canInvite: am,
+         pending: Om,
+         invited: nm,
+         onInvite: gm,
+         zIndex: cm
+       } = mm;
+       const {
+         t: ym
+       } = (0, Xm.A)(), Fm = "online" === xm.place ? Ym.f : Ym.g;
+       return (0, Km.jsx)(em, {
+         player: xm.friend,
+         isFriend: !0,
+         status: "here" === xm.place ? ym("worldSocial:inThisWorld") : void 0,
+ ... (11 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1952` → after: `L2174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2174) · [Before (L1952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1952)

```diff
-   10073: (hh, bh, Bh) => {
+   42830: (mm, xm, Qm) => {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1961-L1970` → after: `L2177-L2178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2177-L2178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2177-L2178) · [Before (L1961-L1970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1961-L1970)

```diff
-       e: () => vh,
-       h: () => Oh,
-       i: () => th,
-       k: () => Wh,
-       m: () => nh,
-       q: () => kh,
-       r: () => Vh,
-       t: () => wh,
-       v: () => Ch,
-       w: () => fh
+       g: () => Ym,
+       k: () => Fm
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1972-L1974` → after: `L2180-L2184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2180-L2184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2180-L2184) · [Before (L1972-L1974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1972-L1974)

```diff
-     var xh = Bh(8471);
-     const Vh = 2e3,
-       kh = 2e4;
+     var am = Qm(54),
+       Xm = Qm(3216),
+       Om = Qm(2724),
+       nm = Qm(1397),
+       gm = Qm(2196);
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1977` → after: `L2187-L2194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2187-L2194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2187-L2194) · [Before (L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1977)

```diff
-       return hh.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
+       const xm = {
+         lobbyName: mm,
+         answer: null,
+         response: Xm.b.getSocialSettings(mm)
+       };
+       return xm.response.then((mm => {
+         xm.answer = mm
+       })), xm
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1981` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2199) · [Before (L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1981)

```diff
-       return hh.replace(/\$/g, "\\$")
+       cm.set(mm.lobbyName, mm)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1983` → after: `L2201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2201) · [Before (L1983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1983)

```diff
-     const Zh = /[.!?](?=\s|\*|_|$)|\n|$/g;
+     const ym = new Map;
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1985-L1988` → after: `L2203-L2205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2203-L2205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2203-L2205) · [Before (L1985-L1988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1985-L1988)

```diff
-     function Rh(hh, bh) {
-       Zh.lastIndex = bh;
-       const Bh = Zh.exec(hh);
-       return Bh.index + Bh[0].length
+     function em() {
+       var mm, xm;
+       return null !== (mm = null === (xm = nm.userContextManager.peekCurrentUserContextOwner()) || void 0 === xm ? void 0 : xm.whamm) && void 0 !== mm ? mm : null
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1992` → after: `L2209-L2304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2209-L2304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2209-L2304) · [Before (L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1992)

```diff
-       return (0, xh.z)(hh, /\s+/g, (0, xh.s)(".!?")).flatMap((hh => hh.split("\n")))
+       const [xm] = (0, am.useState)((() => function(mm) {
+         var xm;
+         const Qm = null !== (xm = cm.get(mm)) && void 0 !== xm ? xm : null;
+         return null !== Qm && void 0 !== Qm && Qm.answer && "error" in Qm.answer ? null : Qm
+       }(mm))), [Qm] = (0, am.useState)((() => function(mm, xm) {
+         if (null !== xm && void 0 !== xm && xm.answer && "settings" in xm.answer) return {
+           settings: xm.answer.settings,
+           cached: !1
+         };
+         const Qm = function(mm) {
+           var xm;
+           if (!mm) return null;
+           const Qm = "owner" === mm.you.role || "coOwner" === mm.you.role;
+           return {
+             visibility: mm.visibility,
+             canManage: Qm,
+ ... (80 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1994` → after: `L2306-L2307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2306-L2307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2306-L2307) · [Before (L1994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1994)

```diff
- 
+   },
+   42835: (mm, xm, Qm) => {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1996-L2000` → after: `L2309-L2312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2309-L2312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2309-L2312) · [Before (L1996-L2000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L1996-L2000)

```diff
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh;
-       const xh = [...hh.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((hh => hh.index)),
-         Vh = xh.filter((hh => hh < bh)),
-         kh = xh.find((hh => hh >= Bh));
-       return [0 === Vh.length ? 0 : Vh.at(-1) + 1, void 0 === kh ? hh.length : kh + 1]
+       const Qm = xm.toLowerCase();
+       for (const am of mm)
+         if (am.toLowerCase() === Qm) return !0;
+       return !1
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2003-L2005` → after: `L2315-L2329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2315-L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2315-L2329) · [Before (L2003-L2005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L2003-L2005)

```diff
-     function Wh(hh, bh) {
-       const Bh = hh.charCodeAt(bh - 1);
-       return hh.slice(0, bh > 0 && bh < hh.length && Bh >= 55296 && Bh <= 56319 ? bh - 1 : bh)
+     function Xm(mm, xm, Qm) {
+       const Xm = [],
+         Om = [],
+         nm = [];
+       for (const gm of mm) !gm.isError && gm.name && ("inGame" === gm.location.status && gm.location.inLobbyName === xm || am(Qm, gm.name) ? Om.push({
+         friend: gm,
+         place: "here"
+       }) : "offline" === gm.location.status ? nm.push({
+         friend: gm,
+         place: "offline"
+       }) : Xm.push({
+         friend: gm,
+         place: "online"
+       }));
+       return [...Xm, ...Om, ...nm]
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2008-L2009` → after: `L2332-L2336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2332-L2336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2332-L2336) · [Before (L2008-L2009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L2008-L2009)

```diff
-     function Th(hh, bh) {
-       return `${bh}${hh.replace(/\\/g,"\\\\").split(bh).join(`\\${bh}`)}${bh}`
+     function Om(mm, xm, Qm) {
+       const Xm = [],
+         Om = mm.flatMap((mm => "here" === mm.place ? [mm.friend.name] : []));
+       for (const nm of [...Om, ...xm]) am(Xm, nm) || am(Qm, nm) || Xm.push(nm);
+       return Xm
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2012-L2013` → after: `L2339-L2340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2339-L2340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2339-L2340) · [Before (L2012-L2013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L2012-L2013)

```diff
-     function Hh(hh) {
-       return hh.charAt(0).toUpperCase() + hh.slice(1)
+     function nm(mm, xm) {
+       return null === mm || void 0 === mm || !mm.canManage || am(mm.whitelist, xm) ? "none" : "whitelist" === mm.visibility ? "required" : "quiet"
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2017` → after: `L2344-L2348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2344-L2348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2344-L2348) · [Before (L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L2017)

```diff
-       return Math.round(hh).toLocaleString("en-US")
+       if (null === mm) return !0;
+       const {
+         visibility: xm
+       } = mm;
+       return "public" === xm || "unlisted" === xm || "whitelist" === xm && mm.canManage
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2020-L2021` → after: `L2351-L2362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2351-L2362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2351-L2362) · [Before (L2020-L2021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L2020-L2021)

```diff
-     function fh(hh) {
-       return hh.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((hh => "" !== hh))
+     function Ym(mm, xm, Qm) {
+       if (Qm) {
+         const Qm = xm.filter((xm => !am(mm.whitelist, xm)));
+         return {
+           ...mm,
+           whitelist: [...mm.whitelist, ...Qm]
+         }
+       }
+       return {
+         ...mm,
+         whitelist: mm.whitelist.filter((mm => !am(xm, mm)))
+       }
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2026-L2030` → after: `L2366-L2368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2366-L2368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2366-L2368) · [Before (L2026-L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L2026-L2030)

```diff
-       return fh(hh).filter((hh => hh.length >= Xh && !/\d/.test(hh))).map((hh => `${hh} ${bh}`))
-     }
- 
-     function mh(hh) {
-       return hh.split(/[\s:_]+/).filter((hh => "" !== hh)).map(Oh).join("[`:_\\s]+")
+       const Qm = [];
+       for (let am = 0; am < mm.length; am += xm) Qm.push(mm.slice(am, am + xm));
+       return Qm
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2033-L2034` → after: `L2387-L2400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2387-L2400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2387-L2400) · [Before (L2033-L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L2033-L2034)

```diff
-     function wh(hh) {
-       return fh(hh.split(".").pop())
+     function Om() {
+       const mm = (0, Xm.j)("lobbyLeaderboardInfo");
+       return (0, am.useMemo)((() => function(mm) {
+         if (null === mm) return null;
+         const xm = Object.entries(mm),
+           Qm = xm.filter((mm => {
+             let [, xm] = mm;
+             return void 0 !== xm
+           }));
+         if (Qm.length === xm.length) return mm;
+         const am = Object.fromEntries(Qm),
+           Xm = Object.keys(mm).filter((mm => !Object.hasOwn(am, mm)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Xm.join(", ")}`), am
+       }(mm)), [mm])
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2038` → after: `L2449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2449) · [Before (L2038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L2038)

```diff
-       return hh.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+       return Km.includes(mm)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2042-L2048` → after: `L2453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/154.js#L2453) · [Before (L2042-L2048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/154.js#L2042-L2048)

```diff
-       let bh = null;
-       return () => {
-         const Bh = bh ??= hh();
-         return Bh.catch((() => {
-           bh === Bh && (bh = null)
-         })), Bh
-       }
+       return ym.includes(mm)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L21` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L6) · [Before (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L21)

```diff
-   8582: (hh, bh) => {
-     bh.b = function(hh, bh) {
-       if (hh && bh) {
-         var Bh = Array.isArray(bh) ? bh : bh.split(","),
-           xh = hh.name || "",
-           Vh = (hh.type || "").toLowerCase(),
-           kh = Vh.replace(/\/.*$/, "");
-         return Bh.some((function(hh) {
-           var bh = hh.trim().toLowerCase();
-           return "." === bh.charAt(0) ? xh.toLowerCase().endsWith(bh) : bh.endsWith("/*") ? kh === bh.replace(/\/.*$/, "") : Vh === bh
-         }))
-       }
-       return !0
-     }
-   },
-   8563: (hh, bh, Bh) => {
- ... (2 more removed lines; see GitHub link above)
+   10355: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => FQ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L23-L25` → after: `L8-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L8-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L8-L51) · [Before (L23-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L23-L25)

```diff
-     var xh = Bh(52),
-       Vh = Bh(8568),
-       kh = Bh.n(Vh);
+     Qm(8625);
+     var am = Qm(54),
+       Xm = Qm(2014),
+       Om = Qm(1469),
+       nm = Qm(1835),
+       gm = Qm(1949),
+       Ym = Qm(1934),
+       cm = Qm(1391),
+       Km = Qm(1394),
+       ym = Qm(1136),
+       em = Qm(10361),
+       Fm = Qm(10365),
+       bm = Qm(7984),
+       Vm = Qm(10378),
+       Dm = Qm(10316),
+       um = Qm(10327),
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L27-L35` → after: `L53-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L53-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L53-L106) · [Before (L27-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L27-L35)

```diff
-     function Oh(hh, bh, Bh, xh) {
-       return new(Bh || (Bh = Promise))((function(Vh, kh) {
-         function Oh(hh) {
-           try {
-             Zh(xh.next(hh))
-           } catch (bh) {
-             kh(bh)
-           }
-         }
+     function Um(mm) {
+       var xm, Qm;
+       let {
+         game: am,
+         opening: Xm,
+         dimmed: Ym,
+         failed: cm,
+         onOpen: Km
+       } = mm;
+       const {
+         t: ym
+       } = (0, Om.A)();
+       return (0, sm.jsxs)("li", {
+         children: [(0, sm.jsxs)("button", {
+           type: "button",
+           className: "StudioMonetiseGame",
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L37-L41` → after: `L108-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L108-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L108-L134) · [Before (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L37-L41)

```diff
-         function vh(hh) {
-           try {
-             Zh(xh.throw(hh))
-           } catch (bh) {
-             kh(bh)
+     function Nm(mm) {
+       let {
+         games: xm
+       } = mm;
+       const {
+         userContext: Qm
+       } = (0, Km.d)(), Xm = (0, km.useNavigatePreserveSearch)(), [Om, nm] = (0, am.useState)(null), [gm, Ym] = (0, am.useState)(null), cm = (0, dm.d)();
+       return (0, sm.jsx)(sm.Fragment, {
+         children: xm.map((mm => (0, sm.jsx)(Um, {
+           game: mm,
+           opening: Om === mm.schematicId,
+           dimmed: null !== Om && Om !== mm.schematicId,
+           failed: gm === mm.schematicId,
+           onOpen: () => {
+             (async mm => {
+               if (null === Om) {
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L43-L52` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L136-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L136-L137) · [Before (L43-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L43-L52)

```diff
-         }
- 
-         function Zh(hh) {
-           var bh;
-           hh.done ? Vh(hh.value) : (bh = hh.value, bh instanceof Bh ? bh : new Bh((function(hh) {
-             hh(bh)
-           }))).then(Oh, vh)
-         }
-         Zh((xh = xh.apply(hh, bh || [])).next())
-       }))
+         }, mm.schematicId)))
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L55-L63` → after: `L179-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L179-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L179-L204) · [Before (L55-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L55-L63)

```diff
-     function vh(hh, bh) {
-       var Bh, xh, Vh, kh, Oh = {
-         label: 0,
-         sent: function() {
-           if (1 & Vh[0]) throw Vh[1];
-           return Vh[1]
-         },
-         trys: [],
-         ops: []
+     function Im() {
+       var mm, xm;
+       const {
+         t: Qm
+       } = (0, Om.A)(), {
+         userContext: Xm
+       } = (0, Km.d)(), [gm, cm] = (0, Zm.p)(), ym = null !== (mm = null === (xm = gm.get(fm)) || void 0 === xm ? void 0 : xm.trim()) && void 0 !== mm ? mm : "", [em, Fm] = (0, am.useState)(ym), [Vm, Dm] = (0, am.useState)(!1), [um, Pm] = (0, am.useState)(null), Jm = (0, am.useRef … [truncated]
+         const xm = ++Jm.current;
+         Dm(!0), async function(mm, xm) {
+           const [Qm, am] = await Promise.allSettled([xm.length > tm.g ? null : (0, bm.l)(mm, xm), hm(mm, xm)]);
+           for (const Xm of [Qm, am]) "rejected" === Xm.status && console.error("Failed to search for a creator", Xm.reason);
+           return {
+             player: Qm,
+             games: am
+           }
+         }(Xm, mm).then((mm => {
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L65-L71` → after: `L206-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L206-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L206-L249) · [Before (L65-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L65-L71)

```diff
-       return kh = {
-         next: vh(0),
-         throw: vh(1),
-         return: vh(2)
-       }, "function" === typeof Symbol && (kh[Symbol.iterator] = function() {
-         return this
-       }), kh;
+       return (0, am.useEffect)((() => {
+         Fm(ym), null !== Am.current && (Am.current.value = ym), "" === ym ? (Jm.current++, Pm(null), Dm(!1)) : om(ym)
+       }), [ym]), (0, rm.c)(km, Vm), (0, sm.jsxs)(Sm.e, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
+         children: [(0, sm.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, sm.jsx)(nm.d, {
+             name: "magnifying-glass"
+           }), Qm("creatorMonetise:findTitle")]
+         }), (0, sm.jsxs)("div", {
+           className: "StudioMonetiseCreatorFinderSearch",
+           children: [(0, sm.jsx)(Tm.b, {
+             domRef: Am,
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L73-L128` → after: `L251-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L251-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L251-L278) · [Before (L73-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L73-L128)

```diff
-       function vh(vh) {
-         return function(Zh) {
-           return function(vh) {
-             if (Bh) throw new TypeError("Generator is already executing.");
-             for (; kh && (kh = 0, vh[0] && (Oh = 0)), Oh;) try {
-               if (Bh = 1, xh && (Vh = 2 & vh[0] ? xh.return : vh[0] ? xh.throw || ((Vh = xh.return) && Vh.call(xh), 0) : xh.next) && !(Vh = Vh.call(xh, vh[1])).done) return Vh;
-               switch (xh = 0, Vh && (vh = [2 & vh[0], Vh.value]), vh[0]) {
-                 case 0:
-                 case 1:
-                   Vh = vh;
-                   break;
-                 case 4:
-                   return Oh.label++, {
-                     value: vh[1],
-                     done: !1
-                   };
- ... (40 more removed lines; see GitHub link above)
+     function Wm(mm) {
+       let {
+         canEdit: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Om.A)(), am = (0, Dm.p)(), Xm = (0, sm.jsxs)(sm.Fragment, {
+         children: [Qm("creatorMonetise:noGamesLink"), (0, sm.jsx)(nm.d, {
+           name: "arrow-right"
+         })]
+       });
+       return (0, sm.jsxs)(Sm.e, {
+         level: 2,
+         surface: "panel",
+         className: "StudioMonetiseSection StudioMonetiseNoGames",
+         children: [(0, sm.jsx)(nm.d, {
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L132-L151` → after: `L281-L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L281-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L281-L320) · [Before (L132-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L132-L151)

```diff
-     function Zh(hh, bh) {
-       var Bh = "function" === typeof Symbol && hh[Symbol.iterator];
-       if (!Bh) return hh;
-       var xh, Vh, kh = Bh.call(hh),
-         Oh = [];
-       try {
-         for (;
-           (void 0 === bh || bh-- > 0) && !(xh = kh.next()).done;) Oh.push(xh.value)
-       } catch (vh) {
-         Vh = {
-           error: vh
-         }
-       } finally {
-         try {
-           xh && !xh.done && (Bh = kh.return) && Bh.call(kh)
-         } finally {
- ... (4 more removed lines; see GitHub link above)
+     function jm(mm) {
+       let {
+         game: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Om.A)(), am = (0, Dm.p)(), Xm = xm.products.filter((mm => "membership" === mm.kind)).length, gm = xm.products.filter(Em.h).length, Ym = xm.products.filter(Mm.x).length;
+       return (0, sm.jsx)("li", {
+         children: (0, sm.jsxs)(km.LinkPreserveSearch, {
+           className: "StudioMonetiseGame",
+           to: (0, um.f)(xm.schematicId, am),
+           children: [(0, sm.jsxs)("span", {
+             className: "StudioMonetiseGameText",
+             children: [(0, sm.jsx)("span", {
+               className: "StudioMonetiseGameTitle",
+               children: xm.published ? xm.name : Qm("creatorMonetise:gameDraft", {
+ ... (24 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L154-L157` → after: `L323-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L323-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L323-L376) · [Before (L154-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L154-L157)

```diff
-     function Rh(hh, bh, Bh) {
-       if (Bh || 2 === arguments.length)
-         for (var xh, Vh = 0, kh = bh.length; Vh < kh; Vh++) !xh && Vh in bh || (xh || (xh = Array.prototype.slice.call(bh, 0, Vh)), xh[Vh] = bh[Vh]);
-       return hh.concat(xh || Array.prototype.slice.call(bh))
+     function qm(mm) {
+       let {
+         owner: xm,
+         justAccepted: Qm,
+         state: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, Om.A)(), Ym = null === xm, cm = "loaded" === am.status ? am.data : null, Km = null === cm ? 0 : (0, lm.b)(cm);
+       return (0, sm.jsxs)(sm.Fragment, {
+         children: [Qm && (0, sm.jsxs)("div", {
+           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
+           children: [(0, sm.jsx)(nm.d, {
+             name: "circle-check"
+           }), Xm("creatorMonetise:accepted")]
+         }), "monetiseRevoked" === (null === xm || void 0 === xm ? void 0 : xm.tab) && (0, sm.jsxs)("div", {
+ ... (38 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L159-L242` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L378-L380) · [Before (L159-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L159-L242)

```diff
-     Object.create;
-     "function" === typeof SuppressedError && SuppressedError;
-     var nh = new Map([
-       ["aac", "audio/aac"],
-       ["abw", "application/x-abiword"],
-       ["arc", "application/x-freearc"],
-       ["avif", "image/avif"],
-       ["avi", "video/x-msvideo"],
-       ["azw", "application/vnd.amazon.ebook"],
-       ["bin", "application/octet-stream"],
-       ["bmp", "image/bmp"],
-       ["bz", "application/x-bzip"],
-       ["bz2", "application/x-bzip2"],
-       ["cda", "application/x-cdf"],
-       ["csh", "application/x-csh"],
-       ["css", "text/css"],
- ... (68 more removed lines; see GitHub link above)
+     var zm = Qm(8555),
+       Lm = Qm(10141),
+       Cm = Qm(10612);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L245-L268` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L383-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L383-L385) · [Before (L245-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L245-L268)

```diff
-       var Bh = function(hh) {
-         var bh = hh.name;
-         if (bh && -1 !== bh.lastIndexOf(".") && !hh.type) {
-           var Bh = bh.split(".").pop().toLowerCase(),
-             xh = nh.get(Bh);
-           xh && Object.defineProperty(hh, "type", {
-             value: xh,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
-           })
-         }
-         return hh
-       }(hh);
-       if ("string" !== typeof Bh.path) {
-         var xh = hh.webkitRelativePath;
- ... (8 more removed lines; see GitHub link above)
+       const Qm = new Set(mm);
+       for (const am of xm) Qm.add(am.product.schematicId);
+       return [...Qm]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L273` → after: `L389-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L389-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L389-L399) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L273)

```diff
-       return "object" === typeof hh && null !== hh
+       let {
+         items: xm,
+         games: Qm
+       } = mm;
+       return Qm.flatMap((mm => {
+         const Qm = xm.filter((xm => xm.product.schematicId === mm));
+         return 0 === Qm.length ? [] : [{
+           schematicId: mm,
+           items: Qm
+         }]
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L277-L279` → after: `L403-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L403-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L403-L408) · [Before (L277-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L277-L279)

```diff
-       return Kh(hh.target.files).map((function(hh) {
-         return oh(hh)
-       }))
+       var xm;
+       let {
+         schematicId: Qm,
+         items: am
+       } = mm;
+       return null !== (xm = am[0].gameName) && void 0 !== xm ? xm : Qm
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L283-L296` → after: `L412-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L412-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L412-L428) · [Before (L283-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L283-L296)

```diff
-       return Oh(this, void 0, void 0, (function() {
-         return vh(this, (function(bh) {
-           switch (bh.label) {
-             case 0:
-               return [4, Promise.all(hh.map((function(hh) {
-                 return hh.getFile()
-               })))];
-             case 1:
-               return [2, bh.sent().map((function(hh) {
-                 return oh(hh)
-               }))]
-           }
-         }))
-       }))
+       let {
+         items: xm,
+         gamesWithMore: Qm,
+         cursor: am
+       } = mm;
+       return {
+         games: Hm({
+           items: xm,
+           games: Rm([], xm)
+         }).map((mm => ({
+           ...mm,
+           more: Qm.includes(mm.schematicId) ? {
+             from: null
+           } : null
+         }))),
+         cursor: am
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L299-L317` → after: `L434-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L434-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L434-L499) · [Before (L299-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L299-L317)

```diff
-     function fh(hh, bh) {
-       return Oh(this, void 0, void 0, (function() {
-         var Bh;
-         return vh(this, (function(xh) {
-           switch (xh.label) {
-             case 0:
-               return hh.items ? (Bh = Kh(hh.items).filter((function(hh) {
-                 return "file" === hh.kind
-               })), "drop" !== bh ? [2, Bh] : [4, Promise.all(Bh.map(mh))]) : [3, 2];
-             case 1:
-               return [2, Xh(wh(xh.sent()))];
-             case 2:
-               return [2, Xh(Kh(hh.files).map((function(hh) {
-                 return oh(hh)
-               })))]
-           }
- ... (3 more removed lines; see GitHub link above)
+     function Ox() {}
+     const nx = (0, am.memo)((function(mm) {
+       var xm, Qm;
+       let {
+         game: am,
+         counts: Xm,
+         players: gm,
+         assets: Ym,
+         review: cm,
+         footer: Km
+       } = mm;
+       const {
+         t: ym
+       } = (0, Om.A)(), {
+         schematicId: em,
+         items: Fm
+ ... (50 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L320-L322` → after: `L502-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L502-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L502-L542) · [Before (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L320-L322)

```diff
-       return hh.filter((function(hh) {
-         return -1 === Wh.indexOf(hh.name)
-       }))
+       let {
+         icon: xm,
+         title: Qm,
+         failed: am,
+         empty: Xm,
+         more: Om,
+         status: cm,
+         hasGames: Km,
+         loadingMore: ym,
+         onMore: em,
+         children: Fm
+       } = mm;
+       return (0, sm.jsxs)(Sm.e, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+ ... (25 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L326-L331` → after: `L547-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L547-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L547-L556) · [Before (L326-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L326-L331)

```diff
-       if (null === hh) return [];
-       for (var bh = [], Bh = 0; Bh < hh.length; Bh++) {
-         var xh = hh[Bh];
-         bh.push(xh)
-       }
-       return bh
+       const [xm, Qm] = (0, am.useState)(!1);
+       return [xm, (0, am.useCallback)((xm => {
+         Qm(!0), xm.catch((xm => {
+           console.error(`Failed to load more: ${mm}`, xm), Yx.NotificationProvider.showAlertPopup({
+             title: mm
+           })
+         })).finally((() => {
+           Qm(!1)
+         }))
+       }), [mm])]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L335-L337` → after: `L561-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L561-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L561-L617) · [Before (L335-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L335-L337)

```diff
-       if ("function" !== typeof hh.webkitGetAsEntry) return lh(hh);
-       var bh = hh.webkitGetAsEntry();
-       return bh && bh.isDirectory ? ih(bh) : lh(hh)
+       const {
+         userContext: xm,
+         isUserContextUpdating: Qm
+       } = (0, Km.d)(), [Xm, Om] = (0, am.useState)(0), [nm, gm] = (0, am.useState)(0);
+       (0, am.useEffect)((() => {
+         const mm = setTimeout((() => {
+           gm(Xm)
+         }), cx);
+         return () => {
+           clearTimeout(mm)
+         }
+       }), [Xm]);
+       const [Ym, cm] = (0, Lm.g)((async () => xx(await (0, Vm.w)(xm, null))), [xm, nm], mm && !Qm, "Failed to load creator products on sale", {
+         keepOnReload: () => !0,
+         keepOnFailedReload: !0
+       }), ym = (0, am.useCallback)((async mm => {
+ ... (41 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L340-L343` → after: `L703-L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L703-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L703-L718) · [Before (L340-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L340-L343)

```diff
-     function wh(hh) {
-       return hh.reduce((function(hh, bh) {
-         return Rh(Rh([], Zh(hh), !1), Zh(Array.isArray(bh) ? wh(bh) : [bh]), !1)
-       }), [])
+     function Jx() {
+       const {
+         t: mm
+       } = (0, Om.A)(), {
+         userContext: xm
+       } = (0, Km.d)(), Qm = (0, Dm.p)(), am = xm.isLoggedIn();
+       return (0, sm.jsx)(Ym._, {
+         className: "StudioMonetiseFix",
+         disabled: Qm,
+         onClick: Qm ? void 0 : () => {
+           am ? Vx.d.openAccountSettings() : (0, Dx.e)({
+             titleKey: "creatorMonetise:logInTitle"
+           })
+         },
+         children: mm(am ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L346-L350` → after: `L721-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L721-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L721-L733) · [Before (L346-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L346-L350)

```diff
-     function lh(hh) {
-       var bh = hh.getAsFile();
-       if (!bh) return Promise.reject("".concat(hh, " is not a File"));
-       var Bh = oh(bh);
-       return Promise.resolve(Bh)
+     function Ax() {
+       const {
+         t: mm
+       } = (0, Om.A)(), xm = (0, Dm.p)();
+       return (0, sm.jsx)(Ym._, {
+         className: "StudioMonetiseFix",
+         disabled: xm,
+         href: Bm.z.myGames,
+         onClick: () => {
+           (0, km.navigatePreserveSearch)(Bm.z.myGames)
+         },
+         children: mm("studio:myGames")
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L354-L356` → after: `L737-L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L737-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L737-L770) · [Before (L354-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L354-L356)

```diff
-       return Oh(this, void 0, void 0, (function() {
-         return vh(this, (function(bh) {
-           return [2, hh.isDirectory ? ih(hh) : Yh(hh)]
+       let {
+         status: xm,
+         isOwn: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, Om.A)();
+       return (0, sm.jsx)("ul", {
+         className: "StudioMonetiseRequirementList",
+         children: bm.g.map((mm => {
+           const Xm = xm.requirements[mm];
+           return (0, sm.jsxs)(Sm.e, {
+             level: 2,
+             surface: "card",
+             as: "li",
+             className: bx()("StudioMonetiseRequirement", {
+ ... (18 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L358` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L772) · [Before (L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L358)

```diff
-       }))
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L362-L388` → after: `L776-L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L776-L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L776-L830) · [Before (L362-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L362-L388)

```diff
-       var bh = hh.createReader();
-       return new Promise((function(hh, Bh) {
-         var xh = [];
-         ! function Vh() {
-           var kh = this;
-           bh.readEntries((function(bh) {
-             return Oh(kh, void 0, void 0, (function() {
-               var kh, Oh, Zh;
-               return vh(this, (function(vh) {
-                 switch (vh.label) {
-                   case 0:
-                     if (bh.length) return [3, 5];
-                     vh.label = 1;
-                   case 1:
-                     return vh.trys.push([1, 3, , 4]), [4, Promise.all(xh)];
-                   case 2:
- ... (11 more removed lines; see GitHub link above)
+       let {
+         status: xm,
+         isOwn: Qm,
+         onAccepted: Xm
+       } = mm;
+       const {
+         t: gm
+       } = (0, Om.A)(), [cm, Km] = (0, am.useState)(!1), ym = null !== xm.agreement, Fm = (0, Dm.p)(), {
+         unmetCount: Vm,
+         canAccept: um
+       } = (0, bm.q)(xm, Qm && !Fm), Pm = function(mm) {
+         return 0 === mm ? null : 1 === mm ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
+       }(Vm);
+       return (0, sm.jsxs)(sm.Fragment, {
+         children: [(0, sm.jsxs)(Sm.e, {
+           level: 2,
+ ... (39 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L390-L394` → after: `L832-L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L832-L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L832-L930) · [Before (L390-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L390-L394)

```diff
-           }), (function(hh) {
-             Bh(hh)
-           }))
-         }()
-       }))
+           }), Qm && ym && (0, sm.jsx)("p", {
+             className: "StudioMonetiseReaccept",
+             children: gm("creatorMonetise:reacceptLine")
+           }), !ym && (Vm > 0 || !Qm) && (0, sm.jsx)(Zx, {
+             status: xm,
+             isOwn: Qm
+           }), Qm && (0, sm.jsx)("div", {
+             className: "StudioMonetiseAcceptRow",
+             children: (0, sm.jsxs)(Ym.l, {
+               className: "StudioMonetiseAccept",
+               disabled: !um,
+               onClick: Fm ? void 0 : () => {
+                 Km(!0)
+               },
+               children: [(0, sm.jsx)(nm.d, {
+                 name: 0 === Vm ? bm.o.icon : "lock"
+ ... (83 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L398-L409` → after: `L946-L952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L946-L952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L946-L952) · [Before (L398-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L398-L409)

```diff
-       return Oh(this, void 0, void 0, (function() {
-         return vh(this, (function(bh) {
-           return [2, new Promise((function(bh, Bh) {
-             hh.file((function(Bh) {
-               var xh = oh(Bh, hh.fullPath);
-               bh(xh)
-             }), (function(hh) {
-               Bh(hh)
-             }))
-           }))]
-         }))
-       }))
+       const xm = hx.find((xm => xm > mm));
+       if (void 0 !== xm) return xm;
+       const {
+         fromUsd: Qm,
+         stepUsd: am
+       } = Ux.reduce(((xm, Qm) => Qm.fromUsd <= mm ? Qm : xm));
+       return Qm + (Math.floor((mm - Qm) / am) + 1) * am
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L414-L420` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L956) · [Before (L414-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L414-L420)

```diff
-       return function(hh) {
-         if (Array.isArray(hh)) return ah(hh)
-       }(hh) || function(hh) {
-         if ("undefined" !== typeof Symbol && null != hh[Symbol.iterator] || null != hh["@@iterator"]) return Array.from(hh)
-       }(hh) || Sh(hh) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return Math.round(mm * Gx)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L423-L429` → after: `L959-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L959-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L959-L968) · [Before (L423-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L423-L429)

```diff
-     function ph(hh, bh) {
-       var Bh = Object.keys(hh);
-       if (Object.getOwnPropertySymbols) {
-         var xh = Object.getOwnPropertySymbols(hh);
-         bh && (xh = xh.filter((function(bh) {
-           return Object.getOwnPropertyDescriptor(hh, bh).enumerable
-         }))), Bh.push.apply(Bh, xh)
+     function Ix(mm) {
+       const xm = [];
+       for (let Qm = Nx(0);; Qm = Nx(Qm)) {
+         const am = wx(Qm),
+           Xm = mm >= am;
+         if (xm.push({
+             payoutUsd: Qm,
+             barSuperGems: am,
+             reached: Xm
+           }), !Xm) return xm
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L434-L441` → after: `L983-L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L983-L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L983-L1032) · [Before (L434-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L434-L441)

```diff
-     function dh(hh) {
-       for (var bh = 1; bh < arguments.length; bh++) {
-         var Bh = null != arguments[bh] ? arguments[bh] : {};
-         bh % 2 ? ph(Object(Bh), !0).forEach((function(bh) {
-           Ih(hh, bh, Bh[bh])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : ph(Object(Bh)).forEach((function(bh) {
-           Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
-         }))
+     function lx(mm, xm) {
+       let {
+         visible: Qm,
+         fading: am
+       } = xm;
+       const {
+         milestones: Xm,
+         rolledOver: Om,
+         barPosition: nm
+       } = mm, gm = Xm.length - 1, Ym = Math.max(0, gm - (Qm - 1)), cm = 0 === Ym ? 0 : Xm[Ym - 1].payoutUsd, Km = 0 === Ym ? 0 : Xm[Ym - 1].barSuperGems, ym = Qm + am, em = [];
+       for (let km = Ym, om = cm; em.length < ym; km++) {
+         var Fm, bm;
+         const mm = km < Xm.length ? Xm[km] : null;
+         om = null !== (Fm = null === mm || void 0 === mm ? void 0 : mm.payoutUsd) && void 0 !== Fm ? Fm : Nx(om);
+         const xm = km < gm ? "reached" : km === gm ? "next" : "ahead",
+           am = Math.max(0, em.length + 1 - Qm);
+ ... (34 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L446-L452` → after: `L1036-L1037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1036-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1036-L1037) · [Before (L446-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L446-L452)

```diff
-     function Ih(hh, bh, Bh) {
-       return bh in hh ? Object.defineProperty(hh, bh, {
-         value: Bh,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : hh[bh] = Bh, hh
+     function Mx(mm) {
+       return mm < 1e4 ? mm.toLocaleString() : (0, Bx.d)(mm)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L455-L478` → after: `L1042-L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1042-L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1042-L1062) · [Before (L455-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L455-L478)

```diff
-     function Jh(hh, bh) {
-       return function(hh) {
-         if (Array.isArray(hh)) return hh
-       }(hh) || function(hh, bh) {
-         var Bh = null == hh ? null : "undefined" !== typeof Symbol && hh[Symbol.iterator] || hh["@@iterator"];
-         if (null == Bh) return;
-         var xh, Vh, kh = [],
-           Oh = !0,
-           vh = !1;
-         try {
-           for (Bh = Bh.call(hh); !(Oh = (xh = Bh.next()).done) && (kh.push(xh.value), !bh || kh.length !== bh); Oh = !0);
-         } catch (Zh) {
-           vh = !0, Vh = Zh
-         } finally {
-           try {
-             Oh || null == Bh.return || Bh.return()
- ... (8 more removed lines; see GitHub link above)
+     function jx(mm) {
+       let {
+         line: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Om.A)(), am = function(mm) {
+         return null !== mm.priceSuperGems && mm.barSuperGems < mm.priceSuperGems ? mm.priceSuperGems : null
+       }(xm);
+       return (0, sm.jsxs)("span", {
+         className: bx()("CreatorPayoutLineCount", {
+           CreatorPayoutLineCountLost: null !== am && xm.barSuperGems <= 0
+         }),
+         children: [(0, sm.jsx)(ux.l, {}), null !== am && (0, sm.jsx)("s", {
+           className: "CreatorPayoutLineStruck",
+           children: am.toLocaleString()
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L482-L485` → after: `L1066-L1071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1066-L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1066-L1071) · [Before (L482-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L482-L485)

```diff
-       if (hh) {
-         if ("string" === typeof hh) return ah(hh, bh);
-         var Bh = Object.prototype.toString.call(hh).slice(8, -1);
-         return "Object" === Bh && hh.constructor && (Bh = hh.constructor.name), "Map" === Bh || "Set" === Bh ? Array.from(hh) : "Arguments" === Bh || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bh) ? ah(hh, bh) : void 0
+       var Qm, am;
+       switch (xm.kind) {
+         case "adjustment":
+           return null !== (Qm = xm.note) && void 0 !== Qm ? Qm : mm("creatorPayout:lineAdjustment");
+         case "superGemSale":
+           return null !== (am = xm.productName) && void 0 !== am ? am : xm.sku
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L489-L492` → after: `L1118-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1118-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1118-L1124) · [Before (L489-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L489-L492)

```diff
-     function ah(hh, bh) {
-       (null == bh || bh > hh.length) && (bh = hh.length);
-       for (var Bh = 0, xh = new Array(bh); Bh < bh; Bh++) xh[Bh] = hh[Bh];
-       return xh
+     function Rx(mm) {
+       let {
+         children: xm
+       } = mm;
+       return (0, sm.jsx)(sm.Fragment, {
+         children: (0, dx.e)() && xm
+       })
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L494-L516` → after: `L1126-L1194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1126-L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1126-L1194) · [Before (L494-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L494-L516)

```diff
-     var Nh = "file-invalid-type",
-       gh = "file-too-large",
-       Fh = "file-too-small",
-       sh = "too-many-files",
-       qh = function(hh) {
-         hh = Array.isArray(hh) && 1 === hh.length ? hh[0] : hh;
-         var bh = Array.isArray(hh) ? "one of ".concat(hh.join(", ")) : hh;
-         return {
-           code: Nh,
-           message: "File type must be ".concat(bh)
-         }
-       },
-       zh = function(hh) {
-         return {
-           code: gh,
-           message: "File is larger than ".concat(hh, " ").concat(1 === hh ? "byte" : "bytes")
- ... (7 more removed lines; see GitHub link above)
+ 
+     function Hx(mm, xm, Qm) {
+       return (0, sm.jsx)(zx, {
+         line: mm,
+         isOwn: Qm
+       }, xm)
+     }
+ 
+     function mQ(mm) {
+       let {
+         progress: xm,
+         isOwn: Qm
+       } = mm;
+       const {
+         t: Xm
+       } = (0, Om.A)(), [gm, Ym] = (0, am.useState)(!1), {
+ ... (53 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L519-L521` → after: `L1197-L1200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1197-L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1197-L1200) · [Before (L519-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L519-L521)

```diff
-         code: sh,
-         message: "Too many files"
-       };
+         visible: 3,
+         fading: 1
+       },
+       gQ = 992;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L524-L525` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1203) · [Before (L524-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L524-L525)

```diff
-       var Bh = "application/x-moz-file" === hh.type || (0, Qh.b)(hh, bh);
-       return [Bh, Bh ? null : qh(bh)]
+       return (0, cm.o)(mm, xm) || (0, cm.k)(mm, xm) && mm < gQ
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L528-L536` → after: `L1241-L1339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1241-L1339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1241-L1339) · [Before (L528-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L528-L536)

```diff
-     function eh(hh, bh, Bh) {
-       if (Gh(hh.size))
-         if (Gh(bh) && Gh(Bh)) {
-           if (hh.size > Bh) return [!1, zh(Bh)];
-           if (hh.size < bh) return [!1, ch(bh)]
-         } else {
-           if (Gh(bh) && hh.size < bh) return [!1, ch(bh)];
-           if (Gh(Bh) && hh.size > Bh) return [!1, zh(Bh)]
-         } return [!0, null]
+     function cQ(mm) {
+       let {
+         track: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Om.A)(), {
+         milestones: am,
+         fill: Xm,
+         filled: gm,
+         startUsd: Ym,
+         fadeFrom: cm,
+         nextUsd: Km
+       } = xm, ym = am.length, em = {
+         transform: `translateX(${0===gm?"-100%":`max(${100*(gm-1)}%, -100% + ${XQ}px)`})`
+       };
+ ... (83 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L540` → after: `L1343-L1398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1343-L1398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1343-L1398) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L540)

```diff
-       return void 0 !== hh && null !== hh
+       let {
+         progress: xm,
+         joined: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, Om.A)(), Xm = lx(xm, (0, ym.k)(YQ) ? nQ : OQ), {
+         fill: gm,
+         unlockedUsd: cm
+       } = Xm;
+       return (0, sm.jsxs)(sm.Fragment, {
+         children: [(0, sm.jsx)(cQ, {
+           track: Xm
+         }), Qm && (0, sm.jsxs)("div", {
+           className: "CreatorPayoutFoot",
+           children: [(0, sm.jsxs)("span", {
+ ... (40 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L544` → after: `L1402-L1442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1402-L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1402-L1442) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L544)

```diff
-       return "function" === typeof hh.isPropagationStopped ? hh.isPropagationStopped() : "undefined" !== typeof hh.cancelBubble && hh.cancelBubble
+       let {
+         isOwn: xm,
+         joined: Qm,
+         state: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, Om.A)();
+       let Ym = px;
+       return Qm && (Ym = "loaded" === am.status ? am.data : null), (0, sm.jsxs)(Sm.e, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetisePayout",
+         children: [(0, sm.jsxs)("div", {
+           className: "CreatorPayoutTitleRow",
+ ... (25 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L548-L550` → after: `L1446-L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1446-L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1446-L1492) · [Before (L548-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L548-L550)

```diff
-       return hh.dataTransfer ? Array.prototype.some.call(hh.dataTransfer.types, (function(hh) {
-         return "Files" === hh || "application/x-moz-file" === hh
-       })) : !!hh.target && !!hh.target.files
+       var xm;
+       let {
+         load: {
+           state: Qm,
+           loadingMore: Xm,
+           loadMore: nm,
+           onProduct: gm,
+           onDeleted: Ym
+         }
+       } = mm;
+       const {
+         t: cm
+       } = (0, Om.A)(), Km = (0, zm.d)(), ym = "loaded" === Qm.status ? Qm.data : null, em = (0, am.useMemo)((() => null === ym ? [] : Hm(ym)), [ym]), Fm = (0, Cm.g)(em), bm = (0, am.useMemo)((() => ({
+         onProduct: gm,
+         onDeleted: Ym
+       })), [gm, Ym]), Vm = null !== (xm = null === ym || void 0 === ym ? void 0 : ym.cursor) && void 0 !== xm ? xm : null;
+ ... (31 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L554` → after: `L1496-L1670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1496-L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1496-L1670) · [Before (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L554)

```diff
-       hh.preventDefault()
+       let {
+         dbId: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Om.A)(), Xm = (0, Dm.p)(), {
+         userContext: Pm
+       } = (0, Km.d)(), tm = (0, bm.s)(xm, {
+         refresh: !0
+       }), [Jm, Am] = (0, am.useState)(!1), [Zm, km] = (0, am.useState)(!1), om = (0, am.useRef)(null), Sm = () => {
+         om.current ??= bm.e.prefetch(Pm)
+       };
+       (0, am.useEffect)((() => () => {
+         var mm;
+         null === (mm = om.current) || void 0 === mm || mm.call(om)
+       }), []);
+ ... (159 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L557-L563` → after: `L1683-L1916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1683-L1916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1683-L1916) · [Before (L557-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L557-L563)

```diff
-     function Uh() {
-       for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
-       return function(hh) {
-         for (var Bh = arguments.length, xh = new Array(Bh > 1 ? Bh - 1 : 0), Vh = 1; Vh < Bh; Vh++) xh[Vh - 1] = arguments[Vh];
-         return bh.some((function(bh) {
-           return !yh(hh) && bh && bh.apply(void 0, [hh].concat(xh)), yh(hh)
-         }))
+     function Ym(mm) {
+       let {
+         children: xm,
+         className: Qm,
+         padDefaultFocus: Xm = !1,
+         onScrolledToEnd: Ym
+       } = mm;
+       const cm = (0, am.useRef)(null),
+         {
+           after: Km
+         } = (0, nm.i)(cm, "y");
+       return (0, am.useEffect)((() => {
+         Km || null === Ym || void 0 === Ym || Ym()
+       }), [Km, Ym]), (0, gm.jsx)("div", {
+         ref: cm,
+         className: Om()("ScrollToEndText", Qm, {
+ ... (218 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L568` → after: `L1942-L1954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1942-L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1942-L1954) · [Before (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L568)

```diff
-       return "audio/*" === hh || "video/*" === hh || "image/*" === hh || "text/*" === hh || /\w+\/[-+.\w]+/g.test(hh)
+       const xm = Math.abs(mm),
+         Qm = mm < 0 ? "-" : "";
+       for (const {
+           threshold: am,
+           suffix: Xm
+         }
+         of Om)
+         if (xm >= am) {
+           const mm = xm / am;
+           if (mm >= 1e3) return `${Qm}${xm.toExponential(2).replace("e+","e")}`;
+           let Om;
+           return Om = mm >= 100 ? Math.floor(mm).toString() : mm >= 10 ? mm.toFixed(1).replace(/\.0$/, "") : mm.toFixed(2).replace(/\.?0+$/, ""), `${Qm}${Om}${Xm}`
+         } return `${Qm}${xm}`
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L572` → after: `L1982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1982) · [Before (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L572)

```diff
-       return /^.*\.[\w]+$/.test(hh)
+       return mm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L580-L586` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1986) · [Before (L580-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L580-L586)

```diff
-       return function(hh) {
-         if (Array.isArray(hh)) return kb(hh)
-       }(hh) || function(hh) {
-         if ("undefined" !== typeof Symbol && null != hh[Symbol.iterator] || null != hh["@@iterator"]) return Array.from(hh)
-       }(hh) || Vb(hh) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return mm.replace(/\$/g, "\\$")
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L590-L612` → after: `L1991-L1997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1991-L1997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1991-L1997) · [Before (L590-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L590-L612)

```diff
-       return function(hh) {
-         if (Array.isArray(hh)) return hh
-       }(hh) || function(hh, bh) {
-         var Bh = null == hh ? null : "undefined" !== typeof Symbol && hh[Symbol.iterator] || hh["@@iterator"];
-         if (null == Bh) return;
-         var xh, Vh, kh = [],
-           Oh = !0,
-           vh = !1;
-         try {
-           for (Bh = Bh.call(hh); !(Oh = (xh = Bh.next()).done) && (kh.push(xh.value), !bh || kh.length !== bh); Oh = !0);
-         } catch (Zh) {
-           vh = !0, Vh = Zh
-         } finally {
-           try {
-             Oh || null == Bh.return || Bh.return()
-           } finally {
- ... (7 more removed lines; see GitHub link above)
+       Ym.lastIndex = xm;
+       const Qm = Ym.exec(mm);
+       return Qm.index + Qm[0].length
+     }
+ 
+     function Km(mm) {
+       return (0, am.x)(mm, /\s+/g, (0, am.t)(".!?")).flatMap((mm => mm.split("\n")))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L616-L620` → after: `L2001-L2005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2001-L2005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2001-L2005) · [Before (L616-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L616-L620)

```diff
-       if (hh) {
-         if ("string" === typeof hh) return kb(hh, bh);
-         var Bh = Object.prototype.toString.call(hh).slice(8, -1);
-         return "Object" === Bh && hh.constructor && (Bh = hh.constructor.name), "Map" === Bh || "Set" === Bh ? Array.from(hh) : "Arguments" === Bh || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bh) ? kb(hh, bh) : void 0
-       }
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm;
+       const am = [...mm.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((mm => mm.index)),
+         Xm = am.filter((mm => mm < xm)),
+         Om = am.find((mm => mm >= Qm));
+       return [0 === Xm.length ? 0 : Xm.at(-1) + 1, void 0 === Om ? mm.length : Om + 1]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L624-L626` → after: `L2009-L2010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2009-L2010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2009-L2010) · [Before (L624-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L624-L626)

```diff
-       (null == bh || bh > hh.length) && (bh = hh.length);
-       for (var Bh = 0, xh = new Array(bh); Bh < bh; Bh++) xh[Bh] = hh[Bh];
-       return xh
+       const Qm = mm.charCodeAt(xm - 1);
+       return mm.slice(0, xm > 0 && xm < mm.length && Qm >= 55296 && Qm <= 56319 ? xm - 1 : xm)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L630-L637` → after: `L2014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2014) · [Before (L630-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L630-L637)

```diff
-       var Bh = Object.keys(hh);
-       if (Object.getOwnPropertySymbols) {
-         var xh = Object.getOwnPropertySymbols(hh);
-         bh && (xh = xh.filter((function(bh) {
-           return Object.getOwnPropertyDescriptor(hh, bh).enumerable
-         }))), Bh.push.apply(Bh, xh)
-       }
-       return Bh
+       return `${xm}${mm.replace(/\\/g,"\\\\").split(xm).join(`\\${xm}`)}${xm}`
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L641-L649` → after: `L2018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2018) · [Before (L641-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L641-L649)

```diff
-       for (var bh = 1; bh < arguments.length; bh++) {
-         var Bh = null != arguments[bh] ? arguments[bh] : {};
-         bh % 2 ? Ob(Object(Bh), !0).forEach((function(bh) {
-           Zb(hh, bh, Bh[bh])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : Ob(Object(Bh)).forEach((function(bh) {
-           Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
-         }))
-       }
-       return hh
+       return mm.charAt(0).toUpperCase() + mm.slice(1)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L652-L658` → after: `L2021-L2022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2021-L2022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2021-L2022) · [Before (L652-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L652-L658)

```diff
-     function Zb(hh, bh, Bh) {
-       return bh in hh ? Object.defineProperty(hh, bh, {
-         value: Bh,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : hh[bh] = Bh, hh
+     function Vm(mm) {
+       return Math.round(mm).toLocaleString("en-US")
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L662-L674` → after: `L2031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2031) · [Before (L662-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L662-L674)

```diff
-       if (null == hh) return {};
-       var Bh, xh, Vh = function(hh, bh) {
-         if (null == hh) return {};
-         var Bh, xh, Vh = {},
-           kh = Object.keys(hh);
-         for (xh = 0; xh < kh.length; xh++) Bh = kh[xh], bh.indexOf(Bh) >= 0 || (Vh[Bh] = hh[Bh]);
-         return Vh
-       }(hh, bh);
-       if (Object.getOwnPropertySymbols) {
-         var kh = Object.getOwnPropertySymbols(hh);
-         for (xh = 0; xh < kh.length; xh++) Bh = kh[xh], bh.indexOf(Bh) >= 0 || Object.prototype.propertyIsEnumerable.call(hh, Bh) && (Vh[Bh] = hh[Bh])
-       }
-       return Vh
+       return Dm(mm).filter((mm => mm.length >= um && !/\d/.test(mm))).map((mm => `${mm} ${xm}`))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L753-L1076` → after: `L2034-L2035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2034-L2035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2034-L2035) · [Before (L753-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L753-L1076)

```diff
-     function Tb() {
-       var hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         bh = vb(vb({}, ob), hh),
-         Bh = bh.accept,
-         Vh = bh.disabled,
-         kh = bh.getFilesFromEvent,
-         Oh = bh.maxSize,
-         vh = bh.minSize,
-         Zh = bh.multiple,
-         Rh = bh.maxFiles,
-         nh = bh.onDragEnter,
-         oh = bh.onDragLeave,
-         Wh = bh.onDragOver,
-         Th = bh.onDrop,
-         Hh = bh.onDropAccepted,
-         th = bh.onDropRejected,
- ... (308 more removed lines; see GitHub link above)
+     function tm(mm) {
+       return mm.split(/[\s:_]+/).filter((mm => "" !== mm)).map(nm).join("[`:_\\s]+")
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1079-L1112` → after: `L2038-L2039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2038-L2039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2038-L2039) · [Before (L1079-L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L1079-L1112)

```diff
-     function Hb(hh, bh) {
-       switch (bh.type) {
-         case "focus":
-           return vb(vb({}, hh), {}, {
-             isFocused: !0
-           });
-         case "blur":
-           return vb(vb({}, hh), {}, {
-             isFocused: !1
-           });
-         case "openDialog":
-           return vb(vb({}, Wb), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
-           return vb(vb({}, hh), {}, {
- ... (18 more removed lines; see GitHub link above)
+     function Jm(mm) {
+       return Dm(mm.split(".").pop())
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1115` → after: `L2042-L2054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2042-L2054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2042-L2054) · [Before (L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/155.js#L1115)

```diff
-     function tb() {}
+     function Am(mm) {
+       return mm.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+     }
+ 
+     function Zm(mm) {
+       let xm = null;
+       return () => {
+         const Qm = xm ??= mm();
+         return Qm.catch((() => {
+           xm === Qm && (xm = null)
+         })), Qm
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L5-L42` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L4-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L4-L14) · [Before (L5-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L5-L42)

```diff
-   9792: function(hh, bh, Bh) {
-     var xh;
-     ! function() {
-       var Vh, kh = 1e9,
-         Oh = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         vh = !0,
-         Zh = "[DecimalError] ",
-         Rh = Zh + "Invalid argument: ",
-         nh = Zh + "Exponent out of range: ",
-         oh = Math.floor,
- ... (22 more removed lines; see GitHub link above)
+   8730: (mm, xm) => {
+     xm.c = function(mm, xm) {
+       if (mm && xm) {
+         var Qm = Array.isArray(xm) ? xm : xm.split(","),
+           am = mm.name || "",
+           Xm = (mm.type || "").toLowerCase(),
+           Om = Xm.replace(/\/.*$/, "");
+         return Qm.some((function(mm) {
+           var xm = mm.trim().toLowerCase();
+           return "." === xm.charAt(0) ? am.toLowerCase().endsWith(xm) : xm.endsWith("/*") ? Om === xm.replace(/\/.*$/, "") : Xm === xm
+         }))
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L45-L196` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L27-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L27-L33) · [Before (L45-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L45-L196)

```diff
-       function wh(hh) {
-         var bh, Bh, xh, Vh = hh.length - 1,
-           kh = "",
-           Oh = hh[0];
-         if (Vh > 0) {
-           for (kh += Oh, bh = 1; bh < Vh; bh++)(Bh = 7 - (xh = hh[bh] + "").length) && (kh += Qh(Bh)), kh += xh;
-           (Bh = 7 - (xh = (Oh = hh[bh]) + "").length) && (kh += Qh(Bh))
-         } else if (0 === Oh) return "0";
-         for (; Oh % 10 === 0;) Oh /= 10;
-         return kh + Oh
-       }
-       Xh.absoluteValue = Xh.abs = function() {
-         var hh = new this.constructor(this);
-         return hh.s && (hh.s = 1), hh
-       }, Xh.comparedTo = Xh.cmp = function(hh) {
-         var bh, Bh, xh, Vh, kh = this;
- ... (136 more removed lines; see GitHub link above)
+     function nm(mm, xm, Qm, am) {
+       return new(Qm || (Qm = Promise))((function(Xm, Om) {
+         function nm(mm) {
+           try {
+             Ym(am.next(mm))
+           } catch (xm) {
+             Om(xm)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L232-L253` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L37-L41) · [Before (L232-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L232-L253)

```diff
-         function Bh(hh, bh, Bh) {
-           for (var xh = 0; Bh--;) hh[Bh] -= xh, xh = hh[Bh] < bh[Bh] ? 1 : 0, hh[Bh] = xh * Hh + hh[Bh] - bh[Bh];
-           for (; !hh[0] && hh.length > 1;) hh.shift()
-         }
-         return function(xh, Vh, kh, Oh) {
-           var vh, Rh, nh, oh, Wh, Th, th, fh, Xh, Kh, mh, wh, lh, Ch, Yh, Qh, Lh, ph, Ih = xh.constructor,
-             Jh = xh.s == Vh.s ? 1 : -1,
-             Sh = xh.d,
-             ah = Vh.d;
-           if (!xh.s) return new Ih(xh);
-           if (!Vh.s) throw Error(Zh + "Division by zero");
-           for (Rh = xh.e - Vh.e, Lh = ah.length, Yh = Sh.length, fh = (th = new Ih(Jh)).d = [], nh = 0; ah[nh] == (Sh[nh] || 0);) ++nh;
-           if (ah[nh] > (Sh[nh] || 0) && --Rh, (wh = null == kh ? kh = Ih.precision : Oh ? kh + (ih(xh) - ih(Vh)) + 1 : kh) < 0) return new Ih(0);
-           if (wh = wh / 7 + 2 | 0, nh = 0, 1 == Lh)
-             for (oh = 0, ah = ah[0], wh++;
-               (nh < Yh || oh) && wh--; nh++) lh = oh * Hh + (Sh[nh] || 0), fh[nh] = lh / ah | 0, oh = lh % ah | 0;
- ... (6 more removed lines; see GitHub link above)
+         function gm(mm) {
+           try {
+             Ym(am.throw(mm))
+           } catch (xm) {
+             Om(xm)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L259-L272` → after: `L45-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L45-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L45-L49) · [Before (L259-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L259-L272)

```diff
-       function Ch(hh, bh) {
-         var Bh, xh, kh, Oh, Zh, Rh = 0,
-           oh = 0,
-           Th = hh.constructor,
-           Hh = Th.precision;
-         if (ih(hh) > 16) throw Error(nh + ih(hh));
-         if (!hh.s) return new Th(Vh);
-         for (null == bh ? (vh = !1, Zh = Hh) : Zh = bh, Oh = new Th(.03125); hh.abs().gte(.1);) hh = hh.times(Oh), oh += 5;
-         for (Zh += Math.log(Wh(2, oh)) / Math.LN10 * 2 + 5 | 0, Bh = xh = kh = new Th(Vh), Th.precision = Zh;;) {
-           if (xh = dh(xh.times(hh), Zh), Bh = Bh.times(++Rh), wh((Oh = kh.plus(lh(xh, Bh, Zh))).d).slice(0, Zh) === wh(kh.d).slice(0, Zh)) {
-             for (; oh--;) kh = dh(kh.times(kh), Zh);
-             return Th.precision = Hh, null == bh ? (vh = !0, dh(kh, Hh)) : kh
-           }
-           kh = Oh
+         function Ym(mm) {
+           var xm;
+           mm.done ? Xm(mm.value) : (xm = mm.value, xm instanceof Qm ? xm : new Qm((function(mm) {
+             mm(xm)
+           }))).then(nm, gm)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L274-L279` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L51-L53) · [Before (L274-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L274-L279)

```diff
-       }
- 
-       function ih(hh) {
-         for (var bh = 7 * hh.e, Bh = hh.d[0]; Bh >= 10; Bh /= 10) bh++;
-         return bh
-       }
+         Ym((am = am.apply(mm, xm || [])).next())
+       }))
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L281-L284` → after: `L55-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L55-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L55-L71) · [Before (L281-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L281-L284)

```diff
-       function Yh(hh, bh, Bh) {
-         if (bh > hh.LN10.sd()) throw vh = !0, Bh && (hh.precision = Bh), Error(Zh + "LN10 precision limit exceeded");
-         return dh(new hh(hh.LN10), bh)
-       }
+     function gm(mm, xm) {
+       var Qm, am, Xm, Om, nm = {
+         label: 0,
+         sent: function() {
+           if (1 & Xm[0]) throw Xm[1];
+           return Xm[1]
+         },
+         trys: [],
+         ops: []
+       };
+       return Om = {
+         next: gm(0),
+         throw: gm(1),
+         return: gm(2)
+       }, "function" === typeof Symbol && (Om[Symbol.iterator] = function() {
+         return this
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L287-L304` → after: `L74-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L74-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L74-L126) · [Before (L287-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L287-L304)

```diff
-         for (var bh = ""; hh--;) bh += "0";
-         return bh
-       }
- 
-       function Lh(hh, bh) {
-         var Bh, xh, kh, Oh, Rh, nh, oh, Wh, Th, Hh = 1,
-           th = hh,
-           fh = th.d,
-           Xh = th.constructor,
-           Kh = Xh.precision;
-         if (th.s < 1) throw Error(Zh + (th.s ? "NaN" : "-Infinity"));
-         if (th.eq(Vh)) return new Xh(0);
-         if (null == bh ? (vh = !1, Wh = Kh) : Wh = bh, th.eq(10)) return null == bh && (vh = !0), Yh(Xh, Wh);
-         if (Wh += 10, Xh.precision = Wh, xh = (Bh = wh(fh)).charAt(0), Oh = ih(th), !(Math.abs(Oh) < 15e14)) return oh = Yh(Xh, Wh + 2, Kh).times(Oh + ""), th = Lh(new Xh(xh + "." + Bh.slice(1)), Wh - 10).plus(oh), Xh.precision = Kh, null == bh ? (vh = !0, dh(th, Kh)) : th;
-         for (; xh < 7 && 1 != xh || 1 == xh && Bh.charAt(1) > 3;) xh = (Bh = wh((th = th.times(hh)).d)).charAt(0), Hh++;
-         for (Oh = ih(th), xh > 1 ? (th = new Xh("0." + Bh), Oh++) : th = new Xh(xh + "." + Bh.slice(1)), nh = Rh = th = lh(th.minus(Vh), th.plus(Vh), Wh), Th = dh(th.times(th), Wh), kh = 3;;) {
- ... (2 more removed lines; see GitHub link above)
+         return function(Ym) {
+           return function(gm) {
+             if (Qm) throw new TypeError("Generator is already executing.");
+             for (; Om && (Om = 0, gm[0] && (nm = 0)), nm;) try {
+               if (Qm = 1, am && (Xm = 2 & gm[0] ? am.return : gm[0] ? am.throw || ((Xm = am.return) && Xm.call(am), 0) : am.next) && !(Xm = Xm.call(am, gm[1])).done) return Xm;
+               switch (am = 0, Xm && (gm = [2 & gm[0], Xm.value]), gm[0]) {
+                 case 0:
+                 case 1:
+                   Xm = gm;
+                   break;
+                 case 4:
+                   return nm.label++, {
+                     value: gm[1],
+                     done: !1
+                   };
+                 case 5:
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L308-L330` → after: `L132-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L132-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L132-L142) · [Before (L308-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L308-L330)

```diff
-       function ph(hh, bh) {
-         var Bh, xh, Vh;
-         for ((Bh = bh.indexOf(".")) > -1 && (bh = bh.replace(".", "")), (xh = bh.search(/e/i)) > 0 ? (Bh < 0 && (Bh = xh), Bh += +bh.slice(xh + 1), bh = bh.substring(0, xh)) : Bh < 0 && (Bh = bh.length), xh = 0; 48 === bh.charCodeAt(xh);) ++xh;
-         for (Vh = bh.length; 48 === bh.charCodeAt(Vh - 1);) --Vh;
-         if (bh = bh.slice(xh, Vh)) {
-           if (Vh -= xh, Bh = Bh - xh - 1, hh.e = oh(Bh / 7), hh.d = [], xh = (Bh + 1) % 7, Bh < 0 && (xh += 7), xh < Vh) {
-             for (xh && hh.d.push(+bh.slice(0, xh)), Vh -= 7; xh < Vh;) hh.d.push(+bh.slice(xh, xh += 7));
-             xh = 7 - (bh = bh.slice(xh)).length
-           } else xh -= Vh;
-           for (; xh--;) bh += "0";
-           if (hh.d.push(+bh), vh && (hh.e > fh || hh.e < -fh)) throw Error(nh + Bh)
-         } else hh.s = 0, hh.e = 0, hh.d = [0];
-         return hh
-       }
- 
-       function dh(hh, bh, Bh) {
- ... (7 more removed lines; see GitHub link above)
+     function Ym(mm, xm) {
+       var Qm = "function" === typeof Symbol && mm[Symbol.iterator];
+       if (!Qm) return mm;
+       var am, Xm, Om = Qm.call(mm),
+         nm = [];
+       try {
+         for (;
+           (void 0 === xm || xm-- > 0) && !(am = Om.next()).done;) nm.push(am.value)
+       } catch (gm) {
+         Xm = {
+           error: gm
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L332-L345` → after: `L144-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L144-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L144-L242) · [Before (L332-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L332-L345)

```diff
-         if (void 0 !== Bh && (Zh = Th / (kh = Wh(10, Oh - Vh - 1)) % 10 | 0, Rh = bh < 0 || void 0 !== Xh[th + 1] || Th % kh, Rh = Bh < 4 ? (Zh || Rh) && (0 == Bh || Bh == (hh.s < 0 ? 3 : 2)) : Zh > 5 || 5 == Zh && (4 == Bh || Rh || 6 == Bh && (xh > 0 ? Vh > 0 ? Th / Wh(10, Oh -  … [truncated]
-         if (0 == xh ? (Xh.length = th, kh = 1, th--) : (Xh.length = th + 1, kh = Wh(10, 7 - xh), Xh[th] = Vh > 0 ? (Th / Wh(10, Oh - Vh) % Wh(10, Vh) | 0) * kh : 0), Rh)
-           for (;;) {
-             if (0 == th) {
-               (Xh[0] += kh) == Hh && (Xh[0] = 1, ++hh.e);
-               break
-             }
-             if (Xh[th] += kh, Xh[th] != Hh) break;
-             Xh[th--] = 0, kh = 1
-           }
-         for (xh = Xh.length; 0 === Xh[--xh];) Xh.pop();
-         if (vh && (hh.e > fh || hh.e < -fh)) throw Error(nh + ih(hh));
-         return hh
-       }
+       } finally {
+         try {
+           am && !am.done && (Qm = Om.return) && Qm.call(Om)
+         } finally {
+           if (Xm) throw Xm.error
+         }
+       }
+       return nm
+     }
+ 
+     function cm(mm, xm, Qm) {
+       if (Qm || 2 === arguments.length)
+         for (var am, Xm = 0, Om = xm.length; Xm < Om; Xm++) !am && Xm in xm || (am || (am = Array.prototype.slice.call(xm, 0, Xm)), am[Xm] = xm[Xm]);
+       return mm.concat(am || Array.prototype.slice.call(xm))
+     }
+     Object.create;
+ ... (83 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L347-L367` → after: `L244-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L244-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L244-L255) · [Before (L347-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L347-L367)

```diff
-       function Ih(hh, bh) {
-         var Bh, xh, Vh, kh, Oh, Zh, Rh, nh, oh, Wh, Th = hh.constructor,
-           th = Th.precision;
-         if (!hh.s || !bh.s) return bh.s ? bh.s = -bh.s : bh = new Th(hh), vh ? dh(bh, th) : bh;
-         if (Rh = hh.d, Wh = bh.d, xh = bh.e, nh = hh.e, Rh = Rh.slice(), Oh = nh - xh) {
-           for ((oh = Oh < 0) ? (Bh = Rh, Oh = -Oh, Zh = Wh.length) : (Bh = Wh, xh = nh, Zh = Rh.length), Oh > (Vh = Math.max(Math.ceil(th / 7), Zh) + 2) && (Oh = Vh, Bh.length = 1), Bh.reverse(), Vh = Oh; Vh--;) Bh.push(0);
-           Bh.reverse()
-         } else {
-           for ((oh = (Vh = Rh.length) < (Zh = Wh.length)) && (Zh = Vh), Vh = 0; Vh < Zh; Vh++)
-             if (Rh[Vh] != Wh[Vh]) {
-               oh = Rh[Vh] < Wh[Vh];
-               break
-             } Oh = 0
-         }
-         for (oh && (Bh = Rh, Rh = Wh, Wh = Bh, bh.s = -bh.s), Zh = Rh.length, Vh = Wh.length - Zh; Vh > 0; --Vh) Rh[Zh++] = 0;
-         for (Vh = Wh.length; Vh > Oh;) {
- ... (5 more removed lines; see GitHub link above)
+     function ym(mm, xm) {
+       var Qm = function(mm) {
+         var xm = mm.name;
+         if (xm && -1 !== xm.lastIndexOf(".") && !mm.type) {
+           var Qm = xm.split(".").pop().toLowerCase(),
+             am = Km.get(Qm);
+           am && Object.defineProperty(mm, "type", {
+             value: am,
+             writable: !1,
+             configurable: !1,
+             enumerable: !0
+           })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L369-L371` → after: `L257-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L257-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L257-L266) · [Before (L369-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L369-L371)

```diff
-         for (; 0 === Rh[--Zh];) Rh.pop();
-         for (; 0 === Rh[0]; Rh.shift()) --xh;
-         return Rh[0] ? (bh.d = Rh, bh.e = xh, vh ? dh(bh, th) : bh) : new Th(0)
+         return mm
+       }(mm);
+       if ("string" !== typeof Qm.path) {
+         var am = mm.webkitRelativePath;
+         Object.defineProperty(Qm, "path", {
+           value: "string" === typeof xm ? xm : "string" === typeof am && am.length > 0 ? am : mm.name,
+           writable: !1,
+           configurable: !1,
+           enumerable: !0
+         })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L374-L379` → after: `L272-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L272-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L272-L274) · [Before (L374-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L374-L379)

```diff
-       function Jh(hh, bh, Bh) {
-         var xh, Vh = ih(hh),
-           kh = wh(hh.d),
-           Oh = kh.length;
-         return bh ? (Bh && (xh = Bh - Oh) > 0 ? kh = kh.charAt(0) + "." + kh.slice(1) + Qh(xh) : Oh > 1 && (kh = kh.charAt(0) + "." + kh.slice(1)), kh = kh + (Vh < 0 ? "e" : "e+") + Vh) : Vh < 0 ? (kh = "0." + Qh(-Vh - 1) + kh, Bh && (xh = Bh - Oh) > 0 && (kh += Qh(xh))) : Vh >=  … [truncated]
-       }
+     function Fm(mm) {
+       return "object" === typeof mm && null !== mm
+     }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L381-L383` → after: `L276-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L276-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L276-L280) · [Before (L381-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L381-L383)

```diff
-       function Sh(hh, bh) {
-         if (hh.length > bh) return hh.length = bh, !0
-       }
+     function bm(mm) {
+       return Pm(mm.target.files).map((function(mm) {
+         return ym(mm)
+       }))
+     }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L385-L399` → after: `L282-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L282-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L282-L297) · [Before (L385-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L385-L399)

```diff
-       function ah(hh) {
-         if (!hh || "object" !== typeof hh) throw Error(Zh + "Object expected");
-         var bh, Bh, xh, Vh = ["precision", 1, kh, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-         for (bh = 0; bh < Vh.length; bh += 3)
-           if (void 0 !== (xh = hh[Bh = Vh[bh]])) {
-             if (!(oh(xh) === xh && xh >= Vh[bh + 1] && xh <= Vh[bh + 2])) throw Error(Rh + Bh + ": " + xh);
-             this[Bh] = xh
-           } if (void 0 !== (xh = hh[Bh = "LN10"])) {
-           if (xh != Math.LN10) throw Error(Rh + Bh + ": " + xh);
-           this[Bh] = new this(xh)
-         }
-         return this
-       }
-       Oh = function hh(bh) {
-         var Bh, xh, Vh;
+     function Vm(mm) {
+       return nm(this, void 0, void 0, (function() {
+         return gm(this, (function(xm) {
+           switch (xm.label) {
+             case 0:
+               return [4, Promise.all(mm.map((function(mm) {
+                 return mm.getFile()
+               })))];
+             case 1:
+               return [2, xm.sent().map((function(mm) {
+                 return ym(mm)
+               }))]
+           }
+         }))
+       }))
+     }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L401-L412` → after: `L299-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L299-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L299-L313) · [Before (L401-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L401-L412)

```diff
-         function kh(hh) {
-           var bh = this;
-           if (!(bh instanceof kh)) return new kh(hh);
-           if (bh.constructor = kh, hh instanceof kh) return bh.s = hh.s, bh.e = hh.e, void(bh.d = (hh = hh.d) ? hh.slice() : hh);
-           if ("number" === typeof hh) {
-             if (0 * hh !== 0) throw Error(Rh + hh);
-             if (hh > 0) bh.s = 1;
-             else {
-               if (!(hh < 0)) return bh.s = 0, bh.e = 0, void(bh.d = [0]);
-               hh = -hh, bh.s = -1
-             }
-             return hh === ~~hh && hh < 1e7 ? (bh.e = 0, void(bh.d = [hh])) : ph(bh, hh.toString())
+     function Dm(mm, xm) {
+       return nm(this, void 0, void 0, (function() {
+         var Qm;
+         return gm(this, (function(am) {
+           switch (am.label) {
+             case 0:
+               return mm.items ? (Qm = Pm(mm.items).filter((function(mm) {
+                 return "file" === mm.kind
+               })), "drop" !== xm ? [2, Qm] : [4, Promise.all(Qm.map(tm))]) : [3, 2];
+             case 1:
+               return [2, um(Jm(am.sent()))];
+             case 2:
+               return [2, um(Pm(mm.files).map((function(mm) {
+                 return ym(mm)
+               })))]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L414-L435` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L315-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L315-L317) · [Before (L414-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L414-L435)

```diff
-           if ("string" !== typeof hh) throw Error(Rh + hh);
-           if (45 === hh.charCodeAt(0) ? (hh = hh.slice(1), bh.s = -1) : bh.s = 1, !Th.test(hh)) throw Error(Rh + hh);
-           ph(bh, hh)
-         }
-         if (kh.prototype = Xh, kh.ROUND_UP = 0, kh.ROUND_DOWN = 1, kh.ROUND_CEIL = 2, kh.ROUND_FLOOR = 3, kh.ROUND_HALF_UP = 4, kh.ROUND_HALF_DOWN = 5, kh.ROUND_HALF_EVEN = 6, kh.ROUND_HALF_CEIL = 7, kh.ROUND_HALF_FLOOR = 8, kh.clone = hh, kh.config = kh.set = ah, void 0 === bh & … [truncated]
-           for (Vh = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Bh = 0; Bh < Vh.length;) bh.hasOwnProperty(xh = Vh[Bh++]) || (bh[xh] = this[xh]);
-         return kh.config(bh), kh
-       }(Oh), Oh.default = Oh.Decimal = Oh, Vh = new Oh(1), void 0 === (xh = function() {
-         return Oh
-       }.call(bh, Bh, bh, hh)) || (hh.exports = xh)
-     }()
-   },
-   9375: (hh, bh, Bh) => {
-     var xh = Bh(8838)(Bh(8691), "DataView");
-     hh.exports = xh
-   },
- ... (6 more removed lines; see GitHub link above)
+         }))
+       }))
+     }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L438-L443` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L320-L322) · [Before (L438-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L438-L443)

```diff
-       var bh = -1,
-         Bh = null == hh ? 0 : hh.length;
-       for (this.clear(); ++bh < Bh;) {
-         var xh = hh[bh];
-         this.set(xh[0], xh[1])
-       }
+       return mm.filter((function(mm) {
+         return -1 === em.indexOf(mm.name)
+       }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L455-L457` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L326-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L326-L327) · [Before (L455-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L455-L457)

```diff
-       var bh = -1,
-         Bh = null == hh ? 0 : hh.length;
-       for (this.clear(); ++bh < Bh;) {
+       if (null === mm) return [];
+       for (var xm = [], Qm = 0; Qm < mm.length; Qm++) {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L459` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L329) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L459)

```diff
-         this.set(xh[0], xh[1])
+         xm.push(am)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L476-L481` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L335-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L335-L337) · [Before (L476-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L476-L481)

```diff
-       var bh = -1,
-         Bh = null == hh ? 0 : hh.length;
-       for (this.clear(); ++bh < Bh;) {
-         var xh = hh[bh];
-         this.set(xh[0], xh[1])
-       }
+       if ("function" !== typeof mm.webkitGetAsEntry) return Am(mm);
+       var xm = mm.webkitGetAsEntry();
+       return xm && xm.isDirectory ? km(xm) : Am(mm)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L499-L501` → after: `L341-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L341-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L341-L343) · [Before (L499-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L499-L501)

```diff
-       var bh = -1,
-         Bh = null == hh ? 0 : hh.length;
-       for (this.__data__ = new xh; ++bh < Bh;) this.add(hh[bh])
+       return mm.reduce((function(mm, xm) {
+         return cm(cm([], Ym(mm), !1), Ym(Array.isArray(xm) ? Jm(xm) : [xm]), !1)
+       }), [])
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L514-L550` → after: `L347-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L347-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L347-L350) · [Before (L514-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L514-L550)

```diff
-       var bh = this.__data__ = new xh(hh);
-       this.size = bh.size
-     }
-     Rh.prototype.clear = Vh, Rh.prototype.delete = kh, Rh.prototype.get = Oh, Rh.prototype.has = vh, Rh.prototype.set = Zh, hh.exports = Rh
-   },
-   8725: (hh, bh, Bh) => {
-     var xh = Bh(8691).Symbol;
-     hh.exports = xh
-   },
-   9252: (hh, bh, Bh) => {
-     var xh = Bh(8691).Uint8Array;
-     hh.exports = xh
-   },
-   9391: (hh, bh, Bh) => {
-     var xh = Bh(8838)(Bh(8691), "WeakMap");
-     hh.exports = xh
- ... (21 more removed lines; see GitHub link above)
+       var xm = mm.getAsFile();
+       if (!xm) return Promise.reject("".concat(mm, " is not a File"));
+       var Qm = ym(xm);
+       return Promise.resolve(Qm)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L552-L559` → after: `L352-L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L352-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L352-L358) · [Before (L552-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L552-L559)

```diff
-   },
-   9279: hh => {
-     hh.exports = function(hh, bh) {
-       for (var Bh = -1, xh = null == hh ? 0 : hh.length, Vh = 0, kh = []; ++Bh < xh;) {
-         var Oh = hh[Bh];
-         bh(Oh, Bh, hh) && (kh[Vh++] = Oh)
-       }
-       return kh
+ 
+     function Zm(mm) {
+       return nm(this, void 0, void 0, (function() {
+         return gm(this, (function(xm) {
+           return [2, mm.isDirectory ? km(mm) : om(mm)]
+         }))
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L561-L565` → after: `L360-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L360-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L360-L394) · [Before (L561-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L561-L565)

```diff
-   },
-   9609: (hh, bh, Bh) => {
-     var xh = Bh(9611);
-     hh.exports = function(hh, bh) {
-       return !!(null == hh ? 0 : hh.length) && xh(hh, bh, 0) > -1
+ 
+     function km(mm) {
+       var xm = mm.createReader();
+       return new Promise((function(mm, Qm) {
+         var am = [];
+         ! function Xm() {
+           var Om = this;
+           xm.readEntries((function(xm) {
+             return nm(Om, void 0, void 0, (function() {
+               var Om, nm, Ym;
+               return gm(this, (function(gm) {
+                 switch (gm.label) {
+                   case 0:
+                     if (xm.length) return [3, 5];
+                     gm.label = 1;
+                   case 1:
+ ... (19 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L567-L572` → after: `L396-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L396-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L396-L409) · [Before (L567-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L567-L572)

```diff
-   },
-   9639: hh => {
-     hh.exports = function(hh, bh, Bh) {
-       for (var xh = -1, Vh = null == hh ? 0 : hh.length; ++xh < Vh;)
-         if (Bh(bh, hh[xh])) return !0;
-       return !1
+ 
+     function om(mm) {
+       return nm(this, void 0, void 0, (function() {
+         return gm(this, (function(xm) {
+           return [2, new Promise((function(xm, Qm) {
+             mm.file((function(Qm) {
+               var am = ym(Qm, mm.fullPath);
+               xm(am)
+             }), (function(mm) {
+               Qm(mm)
+             }))
+           }))]
+         }))
+       }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L574-L592` → after: `L411-L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L411-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L411-L420) · [Before (L574-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L574-L592)

```diff
-   },
-   9298: (hh, bh, Bh) => {
-     var xh = Bh(9304),
-       Vh = Bh(9143),
-       kh = Bh(8756),
-       Oh = Bh(9308),
-       vh = Bh(9103),
-       Zh = Bh(9320),
-       Rh = Object.prototype.hasOwnProperty;
-     hh.exports = function(hh, bh) {
-       var Bh = kh(hh),
-         nh = !Bh && Vh(hh),
-         oh = !Bh && !nh && Oh(hh),
-         Wh = !Bh && !nh && !oh && Zh(hh),
-         Th = Bh || nh || oh || Wh,
-         Hh = Th ? xh(hh.length, String) : [],
- ... (3 more removed lines; see GitHub link above)
+     var Sm = Qm(8730);
+ 
+     function Tm(mm) {
+       return function(mm) {
+         if (Array.isArray(mm)) return hm(mm)
+       }(mm) || function(mm) {
+         if ("undefined" !== typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
+       }(mm) || fm(mm) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L594-L597` → after: `L422-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L422-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L422-L430) · [Before (L594-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L594-L597)

```diff
-   },
-   9002: hh => {
-     hh.exports = function(hh, bh) {
-       for (var Bh = -1, xh = null == hh ? 0 : hh.length, Vh = Array(xh); ++Bh < xh;) Vh[Bh] = bh(hh[Bh], Bh, hh);
+ 
+     function rm(mm, xm) {
+       var Qm = Object.keys(mm);
+       if (Object.getOwnPropertySymbols) {
+         var am = Object.getOwnPropertySymbols(mm);
+         xm && (am = am.filter((function(xm) {
+           return Object.getOwnPropertyDescriptor(mm, xm).enumerable
+         }))), Qm.push.apply(Qm, am)
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L600-L603` → after: `L433-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L433-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L433-L442) · [Before (L600-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L600-L603)

```diff
-   },
-   9128: hh => {
-     hh.exports = function(hh, bh) {
-       for (var Bh = -1, xh = bh.length, Vh = hh.length; ++Bh < xh;) hh[Vh + Bh] = bh[Bh];
+ 
+     function dm(mm) {
+       for (var xm = 1; xm < arguments.length; xm++) {
+         var Qm = null != arguments[xm] ? arguments[xm] : {};
+         xm % 2 ? rm(Object(Qm), !0).forEach((function(xm) {
+           sm(mm, xm, Qm[xm])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : rm(Object(Qm)).forEach((function(xm) {
+           Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
+         }))
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L606-L632` → after: `L445-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L445-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L445-L447) · [Before (L606-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L606-L632)

```diff
-   },
-   9236: hh => {
-     hh.exports = function(hh, bh) {
-       for (var Bh = -1, xh = null == hh ? 0 : hh.length; ++Bh < xh;)
-         if (bh(hh[Bh], Bh, hh)) return !0;
-       return !1
-     }
-   },
-   9688: hh => {
-     hh.exports = function(hh) {
-       return hh.split("")
-     }
-   },
-   8920: (hh, bh, Bh) => {
-     var xh = Bh(8928);
-     hh.exports = function(hh, bh) {
- ... (11 more removed lines; see GitHub link above)
+ 
+     function sm(mm, xm, Qm) {
+       return xm in mm ? Object.defineProperty(mm, xm, {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L635` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L452) · [Before (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L635)

```diff
-       }) : hh[bh] = Bh
+       }) : mm[xm] = Qm, mm
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L637-L649` → after: `L454-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L454-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L454-L478) · [Before (L637-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L637-L649)

```diff
-   },
-   9474: (hh, bh, Bh) => {
-     var xh = Bh(9483),
-       Vh = Bh(9495)(xh);
-     hh.exports = Vh
-   },
-   9867: (hh, bh, Bh) => {
-     var xh = Bh(9474);
-     hh.exports = function(hh, bh) {
-       var Bh = !0;
-       return xh(hh, (function(hh, xh, Vh) {
-         return Bh = !!bh(hh, xh, Vh)
-       })), Bh
+ 
+     function Gm(mm, xm) {
+       return function(mm) {
+         if (Array.isArray(mm)) return mm
+       }(mm) || function(mm, xm) {
+         var Qm = null == mm ? null : "undefined" !== typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
+         if (null == Qm) return;
+         var am, Xm, Om = [],
+           nm = !0,
+           gm = !1;
+         try {
+           for (Qm = Qm.call(mm); !(nm = (am = Qm.next()).done) && (Om.push(am.value), !xm || Om.length !== xm); nm = !0);
+         } catch (Ym) {
+           gm = !0, Xm = Ym
+         } finally {
+           try {
+ ... (9 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L651-L659` → after: `L480-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L480-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L480-L485) · [Before (L651-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L651-L659)

```diff
-   },
-   9762: (hh, bh, Bh) => {
-     var xh = Bh(8718);
-     hh.exports = function(hh, bh, Bh) {
-       for (var Vh = -1, kh = hh.length; ++Vh < kh;) {
-         var Oh = hh[Vh],
-           vh = bh(Oh);
-         if (null != vh && (void 0 === Zh ? vh === vh && !xh(vh) : Bh(vh, Zh))) var Zh = vh,
-           Rh = Oh
+ 
+     function fm(mm, xm) {
+       if (mm) {
+         if ("string" === typeof mm) return hm(mm, xm);
+         var Qm = Object.prototype.toString.call(mm).slice(8, -1);
+         return "Object" === Qm && mm.constructor && (Qm = mm.constructor.name), "Map" === Qm || "Set" === Qm ? Array.from(mm) : "Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm) ? hm(mm, xm) : void 0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L663-L19343` → after: `L494-L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L494-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L494-L497) · [Before (L663-L19343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L663-L19343)

```diff
-   },
-   9618: hh => {
-     hh.exports = function(hh, bh, Bh, xh) {
-       for (var Vh = hh.length, kh = Bh + (xh ? 1 : -1); xh ? kh-- : ++kh < Vh;)
-         if (bh(hh[kh], kh, hh)) return kh;
-       return -1
-     }
-   },
-   9121: (hh, bh, Bh) => {
-     var xh = Bh(9128),
-       Vh = Bh(9136);
-     hh.exports = function hh(bh, Bh, kh, Oh, vh) {
-       var Zh = -1,
-         Rh = bh.length;
-       for (kh || (kh = Vh), vh || (vh = []); ++Zh < Rh;) {
-         var nh = bh[Zh];
- ... (18665 more removed lines; see GitHub link above)
+     var Um = "file-invalid-type",
+       Nm = "file-too-large",
+       wm = "file-too-small",
+       Im = "too-many-files",
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19346-L19347` → after: `L502-L503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L502-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L502-L503) · [Before (L19346-L19347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L19346-L19347)

```diff
-           top: hh.top + window.scrollY - document.documentElement.clientTop,
-           left: hh.left + window.scrollX - document.documentElement.clientLeft
+           code: Um,
+           message: "File type must be ".concat(xm)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19438-L19441` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L508-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L508-L509) · [Before (L19438-L19441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L19438-L19441)

```diff
-           xmin: Oh,
-           xmax: vh,
-           a: oh,
-           b: (xh - oh * Bh) / bh
+           code: Nm,
+           message: "File is larger than ".concat(mm, " ").concat(1 === mm ? "byte" : "bytes")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19551-L19625` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L514-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L514-L515) · [Before (L19551-L19625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L19551-L19625)

```diff
-           x: hh + Math.cos(-vh * xh) * Bh,
-           y: bh + Math.sin(-vh * xh) * Bh
-         }
-       },
-       nh = function(hh, bh) {
-         var Bh = hh.x,
-           xh = hh.y,
-           Vh = bh.cx,
-           kh = bh.cy,
-           Oh = function(hh, bh) {
-             var Bh = hh.x,
-               xh = hh.y,
-               Vh = bh.x,
-               kh = bh.y;
-             return Math.sqrt(Math.pow(Bh - Vh, 2) + Math.pow(xh - kh, 2))
-           }({
- ... (59 more removed lines; see GitHub link above)
+           code: wm,
+           message: "File is smaller than ".concat(mm, " ").concat(1 === mm ? "byte" : "bytes")
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19708-L19715` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L518-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L518-L520) · [Before (L19708-L19715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L19708-L19715)

```diff
-       Yh = null,
-       Qh = null,
-       Lh = function hh(bh) {
-         if (bh === Yh && Array.isArray(Qh)) return Qh;
-         var Bh = [];
-         return Th.Children.forEach(bh, (function(bh) {
-           Oh()(bh) || ((0, Hh.isFragment)(bh) ? Bh = Bh.concat(hh(bh.props.children)) : Bh.push(bh))
-         })), Qh = Bh, Yh = bh, Bh
+       lm = {
+         code: Im,
+         message: "Too many files"
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19719-L19932` → after: `L524-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L524-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L524-L526) · [Before (L19719-L19932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L19719-L19932)

```diff
-       var Bh = [],
-         xh = [];
-       return xh = Array.isArray(bh) ? bh.map((function(hh) {
-         return ih(hh)
-       })) : [ih(bh)], Lh(hh).forEach((function(hh) {
-         var bh = Vh()(hh, "type.displayName") || Vh()(hh, "type.name"); - 1 !== xh.indexOf(bh) && Bh.push(hh)
-       })), Bh
-     }
- 
-     function dh(hh, bh) {
-       var Bh = ph(hh, bh);
-       return Bh && Bh[0]
-     }
-     var Ih = function(hh) {
-         if (!hh || !hh.props) return !1;
-         var bh = hh.props,
- ... (198 more removed lines; see GitHub link above)
+       var Qm = "application/x-moz-file" === mm.type || (0, Sm.c)(mm, xm);
+       return [Qm, Qm ? null : Em(xm)]
+     }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19935` → after: `L529-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L529-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L529-L536) · [Before (L19935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L19935)

```diff
-       return !0 === bh ? Vh()(hh, Bh) : Oh()(bh) ? Vh()(hh, bh) : hh
+       if (Wm(mm.size))
+         if (Wm(xm) && Wm(Qm)) {
+           if (mm.size > Qm) return [!1, Bm(Qm)];
+           if (mm.size < xm) return [!1, pm(xm)]
+         } else {
+           if (Wm(xm) && mm.size < xm) return [!1, pm(xm)];
+           if (Wm(Qm) && mm.size > Qm) return [!1, Bm(Qm)]
+         } return [!0, null]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19951-L19955` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L540) · [Before (L19951-L19955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L19951-L19955)

```diff
-       return Oh = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
-         return typeof hh
-       } : function(hh) {
-         return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
-       }, Oh(hh)
+       return void 0 !== mm && null !== mm
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20006-L20033` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L544) · [Before (L20006-L20033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20006-L20033)

```diff
-       if ("object" === typeof hh && null !== hh) {
-         var bh = hh.$$typeof;
-         switch (bh) {
-           case xh:
-             switch (hh = hh.type) {
-               case kh:
-               case vh:
-               case Oh:
-               case Wh:
-               case Th:
-                 return hh;
-               default:
-                 switch (hh = hh && hh.$$typeof) {
-                   case nh:
-                   case Rh:
-                   case oh:
- ... (12 more removed lines; see GitHub link above)
+       return "function" === typeof mm.isPropagationStopped ? mm.isPropagationStopped() : "undefined" !== typeof mm.cancelBubble && mm.cancelBubble
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20035-L20042` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L546) · [Before (L20035-L20042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20035-L20042)

```diff
-     Bh = Symbol.for("react.module.reference"), bh.isFragment = function(hh) {
-       return Xh(hh) === kh
-     }
-   },
-   9031: (hh, bh, Bh) => {
-     hh.exports = Bh(9039)
-   },
-   8667: (hh, bh, Bh) => {
+ 
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20044-L20052` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L548-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L548-L550) · [Before (L20044-L20052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20044-L20052)

```diff
-       var bh, Bh, Vh = "";
-       if ("string" == typeof hh || "number" == typeof hh) Vh += hh;
-       else if ("object" == typeof hh)
-         if (Array.isArray(hh)) {
-           var kh = hh.length;
-           for (bh = 0; bh < kh; bh++) hh[bh] && (Bh = xh(hh[bh])) && (Vh && (Vh += " "), Vh += Bh)
-         } else
-           for (Bh in hh) hh[Bh] && (Vh && (Vh += " "), Vh += Bh);
-       return Vh
+       return mm.dataTransfer ? Array.prototype.some.call(mm.dataTransfer.types, (function(mm) {
+         return "Files" === mm || "application/x-moz-file" === mm
+       })) : !!mm.target && !!mm.target.files
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20054-L20059` → after: `L552-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L552-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L552-L554) · [Before (L20054-L20059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20054-L20059)

```diff
-     Bh.d(bh, {
-       b: () => Vh
-     });
-     const Vh = function() {
-       for (var hh, bh, Bh = 0, Vh = "", kh = arguments.length; Bh < kh; Bh++)(hh = arguments[Bh]) && (bh = xh(hh)) && (Vh && (Vh += " "), Vh += bh);
-       return Vh
+ 
+     function zm(mm) {
+       mm.preventDefault()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20071-L20094` → after: `L558-L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L558-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L558-L563) · [Before (L20071-L20094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20071-L20094)

```diff
-       var hh, bh, Bh = (0, Vh.e)().unknown(void 0),
-         Oh = Bh.domain,
-         vh = Bh.range,
-         Zh = 0,
-         Rh = 1,
-         nh = !1,
-         oh = 0,
-         Wh = 0,
-         Th = .5;
- 
-       function Hh() {
-         var Bh = Oh().length,
-           xh = Rh < Zh,
-           Vh = xh ? Rh : Zh,
-           kh = xh ? Zh : Rh;
-         hh = (kh - Vh) / Math.max(1, Bh - oh + 2 * Wh), nh && (hh = Math.floor(hh)), Vh += (kh - Vh - hh * (Bh - oh)) * Th, bh = hh * (1 - oh), nh && (Vh = Math.round(Vh), bh = Math.round(bh));
- ... (8 more removed lines; see GitHub link above)
+       for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+       return function(mm) {
+         for (var Qm = arguments.length, am = new Array(Qm > 1 ? Qm - 1 : 0), Xm = 1; Xm < Qm; Xm++) am[Xm - 1] = arguments[Xm];
+         return xm.some((function(xm) {
+           return !jm(mm) && xm && xm.apply(void 0, [mm].concat(am)), jm(mm)
+         }))
```
