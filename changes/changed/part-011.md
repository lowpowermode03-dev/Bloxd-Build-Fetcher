# Changed — Bundle Modifications Report (Part 011 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `11 / 182` (**298** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (107 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 42. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1435-L1460` → after: `L3528-L3531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3528-L3531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3528-L3531) · [Before (L1435-L1460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1435-L1460)

```diff
-       let {
-         leaderboard: Hm
-       } = mm;
-       const Um = (0, Pm.b)(),
-         Lm = (0, Bm.j)((0, Am.e)()),
-         Fm = (0, Dm.j)(),
-         [hm, bm] = (0, dm.useState)((() => MH(Fm))),
-         [am, km] = (0, dm.useState)(null);
-       return (0, dm.useEffect)((() => {
-         null === Fm && (0, xm.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, dm.useEffect)((() => {
-         null !== Fm && (bm((mm => (null === mm || void 0 === mm ? void 0 : mm.seq) === Fm.seq ? mm : MH(Fm))), void 0 !== Fm.focusName && "players" === Fm.page ? km({
-           name: Fm.focusName,
- ... (10 more removed lines; see GitHub link above)
+       const xm = cm;
+       if (mm.byteLength < xm + 12) return !1;
+       const Qm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
+       return Qm.getUint32(xm, !0) === am && Qm.getUint32(xm + 4, !0) === Om && Qm.getUint32(xm + 8, !0) === gm
```

#### 43. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1463` → after: `L3534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3534) · [Before (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1463)

```diff
-   43111: (mm, Hm, Um) => {
+   42145: (mm, xm, Qm) => {
```

#### 44. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1465-L1466` → after: `L3536-L3539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3536-L3539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3536-L3539) · [Before (L1465-L1466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1465-L1466)

```diff
-       e: () => Fm,
-       h: () => Pm
+       d: () => Xm,
+       h: () => Km,
+       j: () => nm,
+       l: () => Ym
```

#### 45. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1468-L1472` → after: `L3541-L3550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3541-L3550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3541-L3550) · [Before (L1468-L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1468-L1472)

```diff
-     var dm = Um(1972),
-       xm = Um(2727),
-       Am = Um(2704);
-     const Dm = 1e4;
-     let Bm = 0;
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

#### 46. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1475-L1476` → after: `L3553-L3570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3553-L3570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3553-L3570) · [Before (L1475-L1476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1475-L1476)

```diff
-       const Hm = ++Bm;
-       return new Promise((Um => {
+       return Om.has(mm)
+     }
+ 
+     function gm(mm, xm) {
+       Om.has(mm) || Om.set(mm, xm)
+     }
+ 
+     function Ym(mm, xm) {
+       return !!(0, am.c)(xm) && (gm(mm, xm), !0)
+     }
+     const cm = [
+       ["error", mm => mm.error],
+       ["unhandledrejection", mm => mm.reason]
+     ];
+ 
+     function Km(mm, xm, Qm) {
+ ... (2 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1478-L1481` → after: `L3572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3572) · [Before (L1478-L1481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1478-L1481)

```diff
-             Pm(), clearTimeout(Lm), !1 === (null === Hm || void 0 === Hm ? void 0 : Hm.ok) && (0, dm.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: mm.type
-             }), Um(Hm)
+             gm(mm, Qm), Fm(), Ym(new Xm(xm, Qm))
```

#### 48. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1483-L1488` → after: `L3574-L3582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3574-L3582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3574-L3582) · [Before (L1483-L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1483-L1488)

```diff
-           Pm = xm.c.subscribe("lobbyManage", (mm => {
-             const Um = function(mm, Hm) {
-               var Um;
-               return null !== (Um = null === mm || void 0 === mm ? void 0 : mm.results.find((mm => mm.requestId === Hm))) && void 0 !== Um ? Um : null
-             }(mm, Hm);
-             null !== Um && Bm(Um)
+           ym = mm => {
+             mm instanceof WebAssembly.RuntimeError ? Km(mm) : (Fm(), Ym(mm))
+           },
+           em = cm.map((mm => {
+             let [xm, Qm] = mm;
+             return [xm, mm => {
+               const xm = Qm(mm);
+               (0, am.c)(xm) && Km(xm)
+             }]
```

#### 49. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1490-L1547` → after: `L3584-L3592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3584-L3592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3584-L3592) · [Before (L1490-L1547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1490-L1547)

```diff
-           Lm = setTimeout((() => {
-             Bm(null)
-           }), Dm);
-         Am.gameBridge.send("lobbyManage", {
-           ...mm,
-           requestId: Hm
-         })
-       }))
-     }
-     const Lm = [{
-       translationKey: "lobbyManageEntry:noAnswer"
-     }];
-     class Fm {
-       constructor(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pm;
-         this.onChange = mm, this.sendAction = Hm, this.pending = new Map, this.statuses = new Map
- ... (42 more removed lines; see GitHub link above)
+           Fm = () => {
+             for (const [mm, xm] of em) null === nm || void 0 === nm || nm.removeEventListener(mm, xm)
+           };
+         for (const [mm, xm] of em) null === nm || void 0 === nm || nm.addEventListener(mm, xm);
+         let bm;
+         try {
+           bm = Qm()
+         } catch (Vm) {
+           return void ym(Vm)
```

#### 50. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1549-L1552` → after: `L3594-L3597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3594-L3597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3594-L3597) · [Before (L1549-L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1549-L1552)

```diff
-       }
-       isPending(mm) {
-         return this.pending.has(mm)
-       }
+         bm.then((mm => {
+           Fm(), Om(mm)
+         }), ym)
+       }))
```

#### 51. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1555` → after: `L3600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3600) · [Before (L1555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1555)

```diff
-   43481: (mm, Hm, Um) => {
+   42251: (mm, xm, Qm) => {
```

#### 52. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1557-L1558` → after: `L3602-L3620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3602-L3620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3602-L3620) · [Before (L1557-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1557-L1558)

```diff
-       c: () => Am,
-       f: () => Dm
+       A: () => lm,
+       C: () => km,
+       E: () => Am,
+       F: () => Zm,
+       J: () => Rm,
+       L: () => ax,
+       N: () => Qx,
+       R: () => Xx,
+       U: () => Um,
+       V: () => pm,
+       W: () => hm,
+       b: () => Im,
+       e: () => Em,
+       h: () => Hm,
+       k: () => zm,
+       o: () => jm,
+ ... (3 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1560-L1561` → after: `L3622-L3661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3622-L3661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3622-L3661) · [Before (L1560-L1561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1560-L1561)

```diff
-     var dm = Um(151),
-       xm = Um(1471);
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

#### 54. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1564-L1568` → after: `L3664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3664) · [Before (L1564-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1564-L1568)

```diff
-       return Hm.map((Hm => {
-         if ("string" === typeof Hm) return Hm;
-         const dm = "str" in Hm ? Hm.str : Hm;
-         return "string" === typeof dm ? dm : "entityName" in dm ? dm.entityName : "translationKey" in dm ? mm(dm.translationKey, (0, xm.v)(dm.params, Um)) : ""
-       })).join("")
+       return mm === Ym ? "program retry" : mm === gm ? "program link" : mm === ym ? "program link stall" : mm === em ? "program link pending" : mm === Fm ? "program preview link pending" : mm === cm || mm === Km || mm === bm || mm === Vm ? `program ${xm} ${Qm}` : "program"
```

#### 55. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1571-L1574` → after: `L3678-L3679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3678-L3679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3678-L3679) · [Before (L1571-L1574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1571-L1574)

```diff
-     function Dm(mm, Hm, Um, Am, Dm) {
-       return Dm - Am < 6e4 ? mm(`${Um}JustNow`) : mm(Um, {
-         time: (0, dm.O)((0, xm.s)(Hm, Um), Am, Dm)
-       })
+     function Am(mm, xm) {
+       return mm !== Xm.I.RenderInternal ? null : xm === Pm ? "recovered" : xm === tm ? "failed" : null
```

#### 56. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1589-L1593` → after: `L3682-L3723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3682-L3723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3682-L3723) · [Before (L1589-L1593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1589-L1593)

```diff
-     function xm(mm, Hm, Um) {
-       const dm = mm.filter((mm => mm.name !== Hm)),
-         xm = dm.filter((mm => "none" === mm.role)).sort(((mm, Hm) => Hm.at - mm.at)),
-         Am = dm.filter((mm => "none" !== mm.role)).sort(((mm, Hm) => Um.indexOf(mm.role) - Um.indexOf(Hm.role) || Hm.at - mm.at));
-       return [...mm.some((mm => mm.name === Hm)) && null !== Hm ? [Hm] : [], ...[...xm, ...Am].map((mm => mm.name))]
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
+         5: "particle system",
+         6: "geometry",
+         7: "texture",
+ ... (26 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1597-L1603` → after: `L3727-L3737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3727-L3737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3727-L3737) · [Before (L1597-L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1597-L1603)

```diff
-       const Um = mm.banned.map((mm => mm.name)),
-         dm = new Set(Um);
-       return {
-         here: xm(mm.here, Hm, mm.roles.map((mm => mm.role))),
-         away: mm.away.filter((mm => !dm.has(mm.name))).map((mm => mm.name)),
-         banned: Um
-       }
+       if (mm !== Xm.I.RenderSerialLinks || (255 & xm) !== Tm) return null;
+       const Qm = Gm(xm);
+       if (0 === Qm) return "twins_on";
+       const am = fm(Qm);
+       return null === am ? null : `twins_off_${am}`
+     }
+ 
+     function Um(mm) {
+       var xm;
+       const Qm = null === (xm = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== mm && void 0 !== mm ? mm : "")) || void 0 === xm ? void 0 : xm[1];
+       return null !== Qm && void 0 !== Qm ? Qm : null
```

#### 58. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1607-L1618` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3765) · [Before (L1607-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1607-L1618)

```diff
-       const dm = new Set([...mm.here, ...mm.away, ...mm.banned]),
-         xm = Am(Hm, Um),
-         Dm = Hm => {
-           const Um = xm[Hm].filter((mm => !dm.has(mm)));
-           for (const mm of Um) dm.add(mm);
-           return [...mm[Hm], ...Um]
-         };
-       return {
-         here: Dm("here"),
-         away: Dm("away"),
-         banned: Dm("banned")
-       }
+       return mm === Xm.I.RenderSerialLinks && (xm & (1 << Bm) - 1) === Qm ? xm >>> Bm : null
```

#### 59. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1622-L1637` → after: `L3769-L3927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3769-L3927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3769-L3927) · [Before (L1622-L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1622-L1637)

```diff
-       const Um = mm.here.find((mm => mm.name === Hm));
-       if (Um) return {
-         section: "here",
-         player: Um
-       };
-       const dm = mm.banned.find((mm => mm.name === Hm));
-       if (dm) return {
-         section: "banned",
-         bannedAt: dm.at
-       };
-       const xm = mm.away.find((mm => mm.name === Hm));
-       return xm ? {
-         section: "away",
-         player: xm
-       } : {
-         section: "gone"
+       return mm === Xm.I.RenderSerialLinks && (255 & xm) === rm
+     }
+ 
+     function Mm(mm, xm) {
+       return mm === Xm.I.RenderSerialLinks && (void 0 !== sm[255 & xm] || null !== pm(mm, xm, Im) || null !== pm(mm, xm, Em))
+     }
+     const im = {
+       8: "view",
+       9: "minute",
+       10: "loss"
+     };
+ 
+     function Wm(mm, xm) {
+       return mm === Xm.I.RenderSerialLinks && void 0 !== Nm[xm]
+     }
+ 
+ ... (143 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1640-L1647` → after: `L3930-L3931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3930-L3931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3930-L3931) · [Before (L1640-L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1640-L1647)

```diff
-     const Pm = {
-       gamemode: !1,
-       roles: [],
-       fixedRole: null,
-       kick: !1,
-       ban: !1,
-       unban: !1
-     };
+     const mx = 2,
+       xx = new Map;
```

#### 61. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1650-L1651` → after: `L3934-L3938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3934-L3938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3934-L3938) · [Before (L1650-L1651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1650-L1651)

```diff
-       const Hm = mm.can.roles.filter((Hm => "none" !== Hm || "none" !== mm.role));
-       return Hm.some((Hm => Hm !== mm.role)) ? Hm : []
+       let {
+         group: xm,
+         instance: Qm
+       } = mm, am = xx.get(xm);
+       return void 0 === am && (am = [], xx.set(xm, am)), !am.includes(Qm) && (am.length >= mx || (am.push(Qm), !1))
```

#### 62. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1654-L1670` → after: `L3941-L3942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3941-L3942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3941-L3942) · [Before (L1654-L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1654-L1670)

```diff
-     function Fm(mm, Hm) {
-       if ("banned" === mm.section) return {
-         ...Pm,
-         unban: !0
-       };
-       if ("gone" === mm.section) return Pm;
-       const {
-         player: Um
-       } = mm, dm = "here" === mm.section, xm = Lm(Um), Am = dm && Hm && null !== Um.gamemode && Um.can.gamemode;
-       return {
-         gamemode: Am,
-         roles: xm,
-         fixedRole: 0 !== xm.length || "none" === Um.role && !Am ? null : Um.role,
-         kick: dm && Um.can.kick,
-         ban: Um.can.ban,
-         unban: !1
- ... (1 more removed lines; see GitHub link above)
+     function ax() {
+       return xx.size > 0
```

#### 63. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1673-L1674` → after: `L3945-L3946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3945-L3946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3945-L3946) · [Before (L1673-L1674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1673-L1674)

```diff
-     function hm(mm, Hm) {
-       return mm.here.filter((mm => mm.name !== Hm && "none" === mm.role && mm.can.kick)).length
+     function Xx() {
+       xx.clear()
```

#### 64. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1677` → after: `L3949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3949) · [Before (L1677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1677)

```diff
-   43335: (mm, Hm, Um) => {
+   42334: (mm, xm, Qm) => {
```

#### 65. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1680` → after: `L3952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3952) · [Before (L1680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1680)

```diff
-       e: () => Bm
+       d: () => Um
```

#### 66. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1682-L1684` → after: `L3954-L3963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3954-L3963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3954-L3963) · [Before (L1682-L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1682-L1684)

```diff
-     var dm = Um(50),
-       xm = Um(4965),
-       Am = Um(43111);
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
```

#### 67. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1687-L1710` → after: `L3966-L3975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3966-L3975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3966-L3975) · [Before (L1687-L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1687-L1710)

```diff
-       const mm = (0, xm.n)("lobbyManage"),
-         [Hm, Um] = (0, dm.useReducer)((mm => mm + 1), 0),
-         [Dm] = (0, dm.useState)((() => new Am.e(Um)));
-       return (0, dm.useEffect)((() => {
-         const mm = Dm.nextDeadline();
-         if (null === mm) return;
-         const Hm = setTimeout((() => {
-           Dm.expire(Date.now()), Um()
-         }), Math.max(0, mm - Date.now()));
-         return () => {
-           clearTimeout(Hm)
-         }
-       })), (0, dm.useMemo)((() => null === mm ? null : {
-         state: mm,
-         send: (mm, Hm, dm) => {
-           const xm = Dm.send(mm, Hm, null !== dm && void 0 !== dm ? dm : null);
- ... (8 more removed lines; see GitHub link above)
+       const mm = (0, cm.y)(),
+         xm = null === mm ? void 0 : function(mm) {
+           return "adreno_6" === mm ? (0, ym.f)() ? .1 : 1 : "adreno_7" === mm ? .1 : void 0
+         }(mm);
+       return void 0 !== xm && function() {
+         const mm = Km.f.getItem(em);
+         if ("number" === typeof mm && mm >= 0 && mm < 1) return mm;
+         const xm = Math.random();
+         return Km.f.setItem(em, xm), xm
+       }() >= xm
```

#### 68. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1713-L1724` → after: `L3982-L3997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3982-L3997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3982-L3997) · [Before (L1713-L1724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1713-L1724)

```diff
-     function Bm() {
-       const [mm, Hm] = (0, dm.useState)(new Map);
-       return {
-         get: Hm => mm.get(Hm),
-         hold: (0, dm.useCallback)(((mm, Um, dm) => {
-           Hm((Hm => new Map(Hm).set(mm, Um))), dm.then((() => {
-             Hm((Hm => {
-               const Um = new Map(Hm);
-               return Um.delete(mm), Um
-             }))
-           }))
-         }), [])
+     function Pm(mm, xm) {
+       const Qm = Dm.o[xm.policy];
+       if (void 0 !== xm.builtIn) return mm.setShaderPackPreset((0, am.h)(xm.builtIn, xm.plantless), Qm);
+       const Xm = (0, um.b)(xm.variants);
+       return mm.setShaderPack(Xm.variantFlags, Xm.hooks, Xm.moduleCodes, (0, Dm.D)(xm.layers), Qm, xm.keepCircleShadows)
+     }
+     var tm = Qm(42346);
+     const Jm = 0,
+       Am = 1,
+       Zm = 2,
+       km = 3,
+       om = 4,
+       Sm = "shaderPack:failedToCompile";
+     class Tm extends Error {
+       constructor(mm) {
+         super(`the shader pack can't run in this game: ${mm}`), this.messageKey = mm, this.name = "ShaderPackJoinError"
```

#### 69. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1727-L1732` → after: `L4000-L4001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4000-L4001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4000-L4001) · [Before (L1727-L1732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1727-L1732)

```diff
-   },
-   45354: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => xm
-     });
-     var dm = Um(50);
+     let rm = !1;
+     const dm = "strict";
```

#### 70. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1735-L1791` → after: `L4004-L4047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4004-L4047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4004-L4047) · [Before (L1735-L1791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1735-L1791)

```diff
-       let {
-         pages: Hm,
-         bodyRef: Um,
-         innerRef: xm,
-         tabsRef: Am,
-         mountedCount: Dm,
-         lastMounted: Bm,
-         placeFocused: Pm
-       } = mm;
-       const Lm = (0, dm.useRef)(new Map),
-         [Fm, hm] = (0, dm.useState)(null),
-         bm = (0, dm.useRef)(Fm),
-         am = (0, dm.useRef)(0),
-         [km, Rm] = (0, dm.useState)(Hm[0]),
-         lm = null !== Fm && void 0 !== Fm ? Fm : Hm.includes(km) ? km : Hm[0],
-         Im = (0, dm.useRef)(Pm);
- ... (41 more removed lines; see GitHub link above)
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
+ ... (28 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1793-L1819` → after: `L4049-L4086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4049-L4086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4049-L4086) · [Before (L1793-L1819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1793-L1819)

```diff
-       }), []);
-       const Qm = (0, dm.useRef)(new Map);
-       return {
-         lit: lm,
-         held: Fm,
-         jumpTo: mm => {
-           Nm(mm), sm(mm)
-         },
-         placeHeld: pm,
-         sectionRef: mm => {
-           let Hm = Qm.current.get(mm);
-           return void 0 === Hm && (Hm = Hm => {
-             Hm ? Lm.current.set(mm, Hm) : Lm.current.delete(mm)
-           }, Qm.current.set(mm, Hm)), Hm
-         },
-         scrollerProps: {
- ... (11 more removed lines; see GitHub link above)
+         return this.refused || this.failedPolicies.has(xm) ? Sm : null
+       }
+       runsInJoinedGame() {
+         return this.joined && !this.offInThisGame && !rm
+       }
+       joinedGlLook() {
+         return this.runsInJoinedGame() ? "low" : "classic"
+       }
+       reachInJoinedGame() {
+         const mm = this.codeInJoinedGame();
+         return null === mm ? null : (0, tm.f)(mm, this.policy)
+       }
+       implInJoinedGame() {
+         const mm = this.codeInJoinedGame();
+         return null === mm ? null : (0, tm.e)(mm)
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1824-L1836` → after: `L4171-L4172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4171-L4172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4171-L4172) · [Before (L1824-L1836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1824-L1836)

```diff
-   },
-   43240: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => hm
-     });
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(2317),
-       Bm = Um(1946),
-       Pm = Um(1957),
-       Lm = Um(1844),
-       Fm = Um(1361);
+     const fm = "wasmShaderPackNotice";
+     let hm = !1;
```

#### 73. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1838-L1884` → after: `L4174-L4238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4174-L4238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4174-L4238) · [Before (L1838-L1884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1838-L1884)

```diff
-     function hm(mm) {
-       let {
-         label: Hm,
-         icon: Um,
-         placeholder: xm,
-         onSubmit: hm
-       } = mm;
-       const bm = (0, dm.useRef)(null),
-         [am, km] = (0, dm.useState)(""),
-         [Rm, lm] = (0, dm.useState)("Enter"),
-         [Im, Nm] = (0, dm.useState)(null);
-       (0, dm.useEffect)((() => {
-         if ("Success" !== Rm && "Error" !== Rm) return;
-         const mm = setTimeout((() => {
-           "Success" === Rm && bm.current && (bm.current.value = "", km("")), lm("Enter")
-         }), "Success" === Rm ? 1e3 : 4e3);
- ... (31 more removed lines; see GitHub link above)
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
+ ... (49 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1886-L1895` → after: `L4240-L4277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4240-L4277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4240-L4277) · [Before (L1886-L1895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1886-L1895)

```diff
-             onEnter: sm
-           }), (0, Fm.jsxs)(Bm.d, {
-             className: "PlayerSearchInputButton SmallTextLight",
-             disabled: "Enter" !== Rm || "" === am.trim(),
-             onClick: sm,
-             children: [(0, Fm.jsx)(Lm.d, {
-               name: Um
-             }), " ", Hm]
-           })]
-         })]
+             harnessPolicy: Om()
+           }
+         }(Km, Om)),
+         policyOf: Nm,
+         likelyGame: Vm.i,
+         core: em,
+         previews: bm,
+         noWebGpu: Xm,
+         notify: (mm, xm, Qm) => {
+           const am = {
+             translationKey: mm,
+             stillCurrent: xm,
+             reasonKey: Qm
+           };
+           nm.k.LK(fm, am, !0)
+         },
+ ... (22 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1899` → after: `L4291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4291) · [Before (L1899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1899)

```diff
-   43222: (mm, Hm, Um) => {
+   42268: (mm, xm, Qm) => {
```

#### 76. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1901` → after: `L4293-L4294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4293-L4294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4293-L4294) · [Before (L1901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1901)

```diff
-       d: () => hm
+       e: () => nm,
+       f: () => Om
```

#### 77. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1903-L1915` → after: `L4296-L4307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4296-L4307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4296-L4307) · [Before (L1903-L1915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1903-L1915)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(1471),
-       Bm = Um(1844),
-       Pm = Um(1361);
-     const Lm = {
-         unlisted: "link",
-         public: "globe",
-         whitelist: "user-check",
-         private: "lock"
-       },
-       Fm = ["unlisted", "public", "whitelist", "private"];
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

#### 78. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1918-L1968` → after: `L4310-L4311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4310-L4311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4310-L4311) · [Before (L1918-L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1918-L1968)

```diff
-       let {
-         visibility: Hm,
-         onPick: Um
-       } = mm;
-       const {
-         t: xm
-       } = (0, Dm.I)(), hm = (0, dm.useRef)([]);
-       return (0, Pm.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": xm("worldSocial:whoCanJoin"),
-         children: Fm.map(((mm, dm) => {
-           const Dm = mm === Hm;
-           return (0, Pm.jsxs)("button", {
-             ref: mm => {
-               hm.current[dm] = mm
- ... (35 more removed lines; see GitHub link above)
+       const xm = Xm.get(mm >>> am.Hd.STORE_SHIFT);
+       return void 0 === xm ? "unnamed store full" : `${xm} full at ${mm&am.Hd.ROWS}`
```

#### 79. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1981-L2019` → after: `L4315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4315) · [Before (L1981-L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L1981-L2019)

```diff
-       let {
-         Rb: Hm,
-         children: Um,
-         ...Bm
-       } = mm;
-       const {
-         t: Pm
-       } = (0, dm.I)();
-       return (0, Dm.jsx)("div", {
-         className: "WhitelistTickRow",
-         "data-click-sound": "on",
-         onClick: () => {
-           Hm.onChange(!Hm.on)
-         },
-         children: (0, Dm.jsx)(xm.f, {
-           ...Bm,
- ... (23 more removed lines; see GitHub link above)
+       return "store " + (mm >>> am.Hd.STORE_SHIFT)
```

#### 80. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2022` → after: `L4318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4318) · [Before (L2022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2022)

```diff
-   43220: (mm, Hm, Um) => {
+   42371: (mm, xm, Qm) => {
```

#### 81. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2024` → after: `L4320-L4325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4320-L4325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4320-L4325) · [Before (L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2024)

```diff
-       c: () => Nm
+       c: () => gm,
+       e: () => Dm,
+       f: () => Ym,
+       h: () => cm,
+       l: () => Km,
+       m: () => em
```

#### 82. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2026-L2040` → after: `L4327-L4377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4327-L4377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4327-L4377) · [Before (L2026-L2040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2026-L2040)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(1471),
-       Bm = Um(2202),
-       Pm = Um(92),
-       Lm = Um(14),
-       Fm = Um(1972),
-       hm = Um(6127),
-       bm = Um(7343),
-       am = Um(39895),
-       km = Um(1946),
-       Rm = Um(1844),
-       lm = Um(1544),
-       Im = Um(1361);
+     var am = Qm(42e3),
+       Xm = Qm(42373);
+     const Om = "atlas:",
+       nm = 3e4;
+     class gm extends Error {
+       constructor(mm, xm) {
+         super(`fetching ${mm} answered HTTP ${xm}`), this.url = mm, this.status = xm, this.name = "TerrainTextureFetchError"
+       }
+     }
+ 
+     function Ym(mm) {
+       if (!mm.startsWith(Om)) return null;
+       const xm = Number(mm.slice(Om.length));
+       return Number.isInteger(xm) && xm >= 0 ? xm : null
+     }
+     async function cm() {
+ ... (35 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2050-L2060` → after: `L4381-L4384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4381-L4384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4381-L4384) · [Before (L2050-L2060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2050-L2060)

```diff
-         t: sm
-       } = (0, Dm.I)(), {
-         isTouchScreen: pm
-       } = (0, Lm.l)(["isTouchScreen"]), [Mm] = (0, dm.useState)(pm), Km = Pm.featureFlags.canUseInviteLinks || (0, hm.d)(), Qm = (0, am.j)(Km && null === Um), [qm, cm] = (0, hm.k)(), Xm = (0, dm.useRef)(null);
-       if (null !== Um) return (0, Im.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, Im.jsx)(Rm.d, {
-           name: "lock"
-         }), (0, Im.jsx)("span", {
-           children: Um
-         })]
+         width: xm,
+         height: Qm
+       } = mm, Xm = Math.max(1, Math.min(Qm, ym)), Om = (0, am.h)(xm, Xm, {
+         willReadFrequently: !0
```

#### 84. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2062-L2073` → after: `L4386-L4406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4386-L4406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4386-L4406) · [Before (L2062-L2073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2062-L2073)

```diff
-       const tm = Km ? Qm : Hm,
-         jm = Mm && Km && (0, hm.e)(),
-         Zm = mm => {
-           null !== tm && (0, hm.g)(tm, {
-             useShareSheet: mm,
-             shareText: sm("socialBar:worldLinkShareText"),
-             onOutcome: mm => {
-               if ((0, Fm.reportAnalyticsClick)({
-                   id: "world_social.copy_link",
-                   value: "copied" !== mm || Km ? mm : "code"
-                 }), "copied" === mm) cm();
-               else if ("failed" === mm) {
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
+         pixels: nm
+       }
+     }
+     async function Fm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Km;
+       const am = [],
+ ... (5 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2075-L2077` → after: `L4408-L4409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4408-L4409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4408-L4409) · [Before (L2075-L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2075-L2077)

```diff
-                 null === (Hm = Xm.current) || void 0 === Hm || Hm.focus(), Bm.h.showMessage({
-                   translationKey: "partyBar:copyFailed"
-                 })
+                 const am = Ym(mm);
+                 return null === am ? null : null !== (Qm = xm.atlasSheets[am]) && void 0 !== Qm ? Qm : null
```

#### 86. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2080` → after: `L4426-L4502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4426-L4502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4426-L4502) · [Before (L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2080)

```diff
-           })
+           } catch (ym) {
+             return am.push({
+               name: mm,
+               url: cm,
+               error: ym
+             }), null
+           }
+         }))),
+         nm = Xm.filter((mm => null !== mm)),
+         gm = new Uint32Array(2 * nm.length);
+       nm.forEach(((mm, xm) => {
+         let {
+           texture: Qm
+         } = mm;
+         gm[2 * xm] = Qm.width, gm[2 * xm + 1] = Qm.height
+       }));
+ ... (61 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2082-L2099` → after: `L4504-L4654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4504-L4654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4504-L4654) · [Before (L2082-L2099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2082-L2099)

```diff
-       return (0, Im.jsxs)("div", {
-         className: Am()("WorldSocialLinkRow", {
-           WorldSocialLinkRowShares: jm
-         }),
-         children: [!Km && (0, Im.jsx)("span", {
-           className: "WorldSocialCodeLabel",
-           children: sm("worldSocial:worldCode")
-         }), (0, Im.jsx)(lm.d, {
-           as: "input",
-           level: 2,
-           surface: "input",
-           ref: Xm,
-           className: "WorldSocialLink",
-           readOnly: !0,
-           value: null !== tm && void 0 !== tm ? tm : "",
-           "aria-label": sm(Km ? "worldSocial:worldLink" : "worldSocial:worldCode"),
- ... (2 more removed lines; see GitHub link above)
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
+ ... (135 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2101-L2105` → after: `L4656-L4668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4656-L4668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4656-L4668) · [Before (L2101-L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2101-L2105)

```diff
-         }), (0, Im.jsxs)(km.d, {
-           className: "WorldSocialCopy",
-           disabled: Nm || null === tm,
-           onClick: () => {
-             Zm(!1)
+         },
+         framed: {
+           closeBrowser: {
+             first: "wasmUnsupported:graphicsLostHelp",
+             still: "wasmUnsupported:graphicsLostStillHelp"
+           },
+           iphone: Om.iphone,
+           chromebook: Om.chromebook
+         },
+         last: {
+           closeBrowser: {
+             first: "wasmUnsupported:graphicsLostHelpTryAgain",
+             still: "wasmUnsupported:graphicsLostStillHelpTryAgain"
```

#### 89. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2107-L2121` → after: `L4670-L4672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4670-L4672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4670-L4672) · [Before (L2107-L2121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2107-L2121)

```diff
-           children: [(0, Im.jsx)(Rm.d, {
-             name: qm ? "check" : "copy"
-           }), " ", sm(qm ? "general:copied" : "general:copy")]
-         }), xm && (0, Im.jsxs)(km.d, {
-           className: "WorldSocialCopy",
-           disabled: Nm,
-           onClick: bm.openDiscordInvite,
-           children: [(0, Im.jsx)(Rm.d, {
-             name: "user-plus"
-           }), " ", sm("general:invite")]
-         }), jm && (0, Im.jsxs)(km.d, {
-           className: "WorldSocialShare",
-           disabled: Nm || null === tm,
-           onClick: () => {
-             Zm(!0)
+           iphone: {
+             first: "wasmUnsupported:graphicsLostHelpTryAgainDevice",
+             still: "wasmUnsupported:graphicsLostStillHelpTryAgainIphone"
```

#### 90. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2123-L2127` → after: `L4674-L4682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4674-L4682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4674-L4682) · [Before (L2123-L2127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2123-L2127)

```diff
-           children: [(0, Im.jsx)(Rm.d, {
-             name: "up-from-bracket"
-           }), " ", sm("worldSocial:share")]
-         })]
-       })
+           chromebook: {
+             first: "wasmUnsupported:graphicsLostHelpTryAgainDevice",
+             still: "wasmUnsupported:graphicsLostStillHelpTryAgainChromebook"
+           }
+         }
+       };
+ 
+     function Ym(mm, xm, Qm) {
+       return "noContext" === mm || "openBrowser" === xm ? Om[xm] : "app" === xm ? nm : gm[Qm]["iphone" === xm || "chromebook" === xm ? xm : "closeBrowser"]
```

#### 91. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2146-L2154` → after: `L4686-L4704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4686-L4704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4686-L4704) · [Before (L2146-L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2146-L2154)

```diff
-       var Um;
-       return {
-         isError: !1,
-         name: mm,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== Hm && void 0 !== Hm ? Hm : {},
-         nameColour: null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.nameColour) && void 0 !== Um ? Um : dm.e,
-         location: {
-           status: "offline"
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
+         confirm: "general:tryAgain",
+ ... (3 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2159-L2202` → after: `L4717-L4721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4717-L4721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4717-L4721) · [Before (L2159-L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2159-L2202)

```diff
-     function bm(mm) {
-       let {
-         player: Hm,
-         isFriend: Um = !1,
-         status: dm,
-         showLocation: Pm = void 0 === dm,
-         Rb: hm,
-         onSendFriendRequest: bm,
-         actions: am,
-         zIndex: km
-       } = mm;
-       const {
-         t: Rm
-       } = (0, xm.I)();
-       let lm = dm;
-       null !== hm && void 0 !== hm && hm.on && (lm = (0, Fm.jsxs)(Fm.Fragment, {
- ... (28 more removed lines; see GitHub link above)
+     function Km(mm, xm) {
+       return {
+         ...cm(mm, xm),
+         help: Ym(mm, xm, "last").still
+       }
```

#### 93. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2205` → after: `L4724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4724) · [Before (L2205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2205)

```diff
-     function am(mm) {
+     function ym(mm, xm, Qm) {
```

#### 94. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2207-L2213` → after: `L4726-L4728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4726-L4728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4726-L4728) · [Before (L2207-L2213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2207-L2213)

```diff
-         row: Hm,
-         Rb: Um,
-         canInvite: dm,
-         pending: Am,
-         invited: Dm,
-         onInvite: Bm,
-         zIndex: Lm
+         stillNone: am,
+         keepsTrying: Xm,
+         framed: Om
```

#### 95. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2215-L2232` → after: `L4730-L4738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4730-L4738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4730-L4738) · [Before (L2215-L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2215-L2232)

```diff
-       const {
-         t: hm
-       } = (0, xm.I)(), am = "online" === Hm.place ? Pm.d : Pm.e;
-       return (0, Fm.jsx)(bm, {
-         player: Hm.friend,
-         isFriend: !0,
-         status: "here" === Hm.place ? hm("worldSocial:inThisWorld") : void 0,
-         showLocation: !0,
-         Rb: Um,
-         zIndex: Lm,
-         actions: dm && (0, Fm.jsx)(am, {
-           className: "WorldSocialInvite SmallTextLight",
-           disabled: Am || Dm,
-           onClick: Bm,
-           ariaLabel: `${hm("worldSocial:invite")} ${Hm.friend.name}`,
-           children: hm(Dm ? "worldSocial:invited" : "worldSocial:invite")
- ... (2 more removed lines; see GitHub link above)
+       const nm = Ym(mm, xm, Om ? "framed" : "waiting"),
+         gm = {
+           ...cm(mm, xm),
+           help: am ? nm.still : nm.first
+         };
+       return Xm ? {
+         ...gm,
+         note: "wasmUnsupported:keepsTrying"
+       } : gm
```

#### 96. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2247-L2255` → after: `L4741-L4752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4741-L4752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4741-L4752) · [Before (L2247-L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2247-L2255)

```diff
-     function Pm(mm) {
-       const Hm = {
-         lobbyName: mm,
-         answer: null,
-         response: xm.c.getSocialSettings(mm)
-       };
-       return Hm.response.then((mm => {
-         Hm.answer = mm
-       })), Hm
+     function em(mm, xm) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: xm ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: mm.code
+         },
+         discordLink: xm,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
```

#### 97. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2259-L2260` → after: `L4755-L4760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4755-L4760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4755-L4760) · [Before (L2259-L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2259-L2260)

```diff
-     function Fm(mm) {
-       Lm.set(mm.lobbyName, mm)
+     function Fm(mm, xm, Qm) {
+       const am = xm ? "wasmScreens:glOpenLostHelpApp" : Qm ? "wasmScreens:glOpenLostHelp" : "wasmScreens:glOpenLostHelpNoDiscord";
+       return {
+         ...em(mm, Qm),
+         help: am
+       }
```

#### 98. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2332-L2364` → after: `L4765-L4771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4765-L4771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4765-L4771) · [Before (L2332-L2364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2332-L2364)

```diff
-         settings: Dm,
-         unconfirmed: Fm,
-         loading: km,
-         retry: qm,
-         refresh: cm,
-         change: async function(Hm, Um) {
-           let {
-             quiet: dm = !1,
-             onAnswer: Am
-           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-           const Dm = lm.current;
-           if (null === Dm) return !1;
-           const Pm = bm();
-           Xm(Um(Dm)), sm.current > 0 && (pm.current = !0), sm.current++;
-           const Lm = await xm.c.setSocialSettings(mm, Hm);
-           sm.current--;
- ... (17 more removed lines; see GitHub link above)
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 99. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2394-L2401` → after: `L4776-L4786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4776-L4786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4776-L4786) · [Before (L2394-L2401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2394-L2401)

```diff
-       const xm = [],
-         Am = mm.flatMap((mm => "here" === mm.place ? [mm.friend.name] : []));
-       for (const Dm of [...Am, ...Hm]) dm(xm, Dm) || dm(Um, Dm) || xm.push(Dm);
-       return xm
-     }
- 
-     function Dm(mm, Hm) {
-       return null === mm || void 0 === mm || !mm.canManage || dm(mm.whitelist, Hm) ? "none" : "whitelist" === mm.visibility ? "required" : "quiet"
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

#### 100. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2405-L2409` → after: `L4799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4799) · [Before (L2405-L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2405-L2409)

```diff
-       if (null === mm) return !0;
-       const {
-         visibility: Hm
-       } = mm;
-       return "public" === Hm || "unlisted" === Hm || "whitelist" === Hm && mm.canManage
+       return mm.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
```

#### 101. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2412-L2422` → after: `L4803-L4807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4803-L4807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4803-L4807) · [Before (L2412-L2422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2412-L2422)

```diff
-     function Pm(mm, Hm, Um) {
-       if (Um) {
-         const Um = Hm.filter((Hm => !dm(mm.whitelist, Hm)));
-         return {
-           ...mm,
-           whitelist: [...mm.whitelist, ...Um]
-         }
-       }
-       return {
-         ...mm,
-         whitelist: mm.whitelist.filter((mm => !dm(Hm, mm)))
+     function Ym() {
+       if (null === gm) try {
+         mm = (0, am.getBrowserName)(), xm = (0, am.getBrowserVersion)(), Qm = (0, am.getOperatingSystem)(), Xm = (0, am.getOperatingSystemVersion)(), gm = `${mm.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===xm?"unknown":nm(xm)}-${Qm}${void 0===Xm?"":`_${nm(Xm)}`}`
+       } catch (Om) {
+         console.warn("The user agent couldn't be read for its browser code", Om), gm = "unknown"
```

#### 102. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2424-L2428` → after: `L4809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4809) · [Before (L2424-L2428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2424-L2428)

```diff
-     }
- 
-     function Lm(mm, Hm) {
-       const Um = [];
-       for (let dm = 0; dm < mm.length; dm += Hm) Um.push(mm.slice(dm, dm + Hm));
+       var mm, xm, Qm, Xm;
```

#### 103. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2449-L2461` → after: `L4814-L4855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4814-L4855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4814-L4855) · [Before (L2449-L2461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2449-L2461)

```diff
-       const mm = (0, xm.n)("lobbyLeaderboardInfo");
-       return (0, dm.useMemo)((() => function(mm) {
-         if (null === mm) return null;
-         const Hm = Object.entries(mm),
-           Um = Hm.filter((mm => {
-             let [, Hm] = mm;
-             return void 0 !== Hm
-           }));
-         if (Um.length === Hm.length) return mm;
-         const dm = Object.fromEntries(Um),
-           xm = Object.keys(mm).filter((mm => !Object.hasOwn(dm, mm)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${xm.join(", ")}`), dm
-       }(mm)), [mm])
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
+       const xm = `WGPU-${Ym()}`,
+         am = (mm, am) => {
+           const {
+             reason: nm,
+             message: gm
+           } = am, Ym = String(gm);
+           if ((0, Xm.z)(nm, Ym)) return;
+           const cm = {
+             pipeline: null !== mm && void 0 !== mm ? mm : "",
+             reason: String(nm),
+             browserMessage: Ym
+           };
+           Promise.resolve().then((() => Qm(42237))).then((mm => {
+             let {
+               reportCrash: Qm
+ ... (26 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2464` → after: `L4858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4858) · [Before (L2464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2464)

```diff
-   8729: (mm, Hm, Um) => {
+   8682: (mm, xm, Qm) => {
```

#### 105. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2468-L2470` → after: `L4861-L4863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4861-L4863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4861-L4863) · [Before (L2468-L2470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2468-L2470)

```diff
-       D: () => Bm,
-       G: () => Lm,
-       d: () => Dm,
+       E: () => Om,
+       H: () => gm,
+       L: () => cm,
```

#### 106. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2472-L2473` → after: `L4865-L4866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4865-L4866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4865-L4866) · [Before (L2472-L2473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2472-L2473)

```diff
-       i: () => hm,
-       k: () => bm,
+       f: () => Xm,
+       j: () => ym,
```

#### 107. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2477-L2478` → after: `L4870-L4872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4870-L4872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4870-L4872) · [Before (L2477-L2478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/153.js#L2477-L2478)

```diff
-       v: () => am,
-       x: () => km
+       t: () => am,
+       x: () => Fm,
+       y: () => bm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (121 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L2)

```diff
- export const ids = [154];
+ export const ids = [151, 154];
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L4)

```diff
-   10392: (mm, Hm, Um) => {
+   44998: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L6)

```diff
-       default: () => bU
+       LobbyManageView: () => Ax
```

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L8-L51` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L8-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L8-L34) · [Before (L8-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L8-L51)

```diff
-     Um(8670);
-     var dm = Um(50),
-       xm = Um(2008),
-       Am = Um(1471),
-       Dm = Um(1844),
-       Bm = Um(1957),
-       Pm = Um(1946),
-       Lm = Um(1373),
-       Fm = Um(1376),
-       hm = Um(1140),
-       bm = Um(10395),
-       am = Um(10400),
-       km = Um(7965),
-       Rm = Um(10412),
-       lm = Um(10360),
-       Im = Um(10369),
- ... (28 more removed lines; see GitHub link above)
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
+       Fm = Qm(1835),
+       bm = Qm(1949),
+       Vm = Qm(1139);
+     var Dm = Qm(2762),
+       um = Qm(4014),
+       Pm = Qm(1934),
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L56-L60` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L38) · [Before (L56-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L56-L60)

```diff
-         game: dm,
-         opening: xm,
-         dimmed: Pm,
-         failed: Lm,
-         onOpen: Fm
+         status: xm
```

#### 6. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L62-L104` → after: `L40-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L40-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L40-L46) · [Before (L62-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L62-L104)

```diff
-       const {
-         t: hm
-       } = (0, Am.I)();
-       return (0, Zm.jsxs)("li", {
-         children: [(0, Zm.jsxs)("button", {
-           type: "button",
-           className: "StudioMonetiseGame",
-           "aria-disabled": xm || Pm,
-           "aria-busy": xm,
-           onClick: Fm,
-           children: [(0, Zm.jsx)("span", {
-             className: "StudioMonetiseFoundThumbnail",
-             children: (0, Zm.jsx)(qm.c, {
-               game: dm
-             })
-           }), (0, Zm.jsxs)("span", {
- ... (27 more removed lines; see GitHub link above)
+       return (0, sm.jsx)("span", {
+         className: Km()("LobbyManageStatus", {
+           LobbyManageStatusRefused: !xm.ok
+         }),
+         children: (0, sm.jsx)(rm.b, {
+           text: xm.text
+         })
```

#### 7. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L110` → after: `L52-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L52-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L52-L57) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L110)

```diff
-         games: Hm
+         names: xm,
+         cap: Qm,
+         filterFrom: Xm,
+         moreLabel: Om,
+         reveal: nm = null,
+         renderRow: gm
```

#### 8. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L113-L134` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L60-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L60-L69) · [Before (L113-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L113-L134)

```diff
-         userContext: Um
-       } = (0, Fm.e)(), xm = (0, Qm.useNavigatePreserveSearch)(), [Am, Dm] = (0, dm.useState)(null), [Bm, Pm] = (0, dm.useState)(null), Lm = (0, jm.b)();
-       return (0, Zm.jsx)(Zm.Fragment, {
-         children: Hm.map((mm => (0, Zm.jsx)(zm, {
-           game: mm,
-           opening: Am === mm.schematicId,
-           dimmed: null !== Am && Am !== mm.schematicId,
-           failed: Bm === mm.schematicId,
-           onOpen: () => {
-             (async mm => {
-               if (null === Am) {
-                 Dm(mm), Pm(null);
-                 try {
-                   const {
-                     ownerDbId: Hm
-                   } = await (0, Rm.i)(Um, mm);
- ... (6 more removed lines; see GitHub link above)
+         t: Ym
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

#### 9. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L136` → after: `L71-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L71-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L71-L86) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L136)

```diff
-         }, mm.schematicId)))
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
+         })]
```

#### 10. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L139-L140` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L89-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L89-L90) · [Before (L139-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L139-L140)

```diff
-     const um = (0, dm.memo)((function(mm) {
-       var Hm;
+ 
+     function hm(mm) {
```

#### 11. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L142-L143` → after: `L92-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L92-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L92-L97) · [Before (L142-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L142-L143)

```diff
-         player: Um,
-         games: dm
+         value: xm,
+         placeholder: Qm,
+         ariaLabel: Xm,
+         maxLength: Om,
+         wide: nm = !1,
+         onSave: gm
```

#### 12. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L145-L198` → after: `L99-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L99-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L99-L114) · [Before (L145-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L145-L198)

```diff
-       const {
-         t: xm
-       } = (0, Am.I)(), Bm = "fulfilled" === Um.status ? Um.value : null, Pm = "fulfilled" === dm.status ? dm.value : [], Lm = null === Bm && 0 === Pm.length, Fm = "rejected" === Um.status && "rejected" === dm.status, hm = [Lm && !Fm ? (bm = "rejected" === Um.status, am = "rejecte … [truncated]
-       var bm, am;
-       return (0, Zm.jsxs)(Zm.Fragment, {
-         children: [!Lm && (0, Zm.jsxs)("ul", {
-           className: "StudioMonetiseGames",
-           children: [null !== Bm && (0, Zm.jsx)("li", {
-             children: (0, Zm.jsxs)(Qm.LinkPreserveSearch, {
-               className: "StudioMonetiseGame",
-               to: (0, Im.e)(Bm.dbId, !0),
-               children: [(0, Zm.jsxs)("span", {
-                 className: "StudioMonetiseGameText",
-                 children: [(0, Zm.jsx)("span", {
-                   className: "StudioMonetiseGameTitle",
-                   children: null !== (Hm = Bm.name) && void 0 !== Hm ? Hm : Bm.dbId
- ... (38 more removed lines; see GitHub link above)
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
```

#### 13. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L207-L241` → after: `L118-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L118-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L118-L136) · [Before (L207-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L207-L241)

```diff
-         am(hm), null !== Mm.current && (Mm.current.value = hm), "" === hm ? (pm.current++, Nm(null), lm(!1)) : qm(hm)
-       }), [hm]), (0, tm.e)(Qm, Rm), (0, Zm.jsxs)(cm.d, {
-         level: 2,
-         surface: "panel",
-         as: "section",
-         className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
-         children: [(0, Zm.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, Zm.jsx)(Dm.d, {
-             name: "magnifying-glass"
-           }), Um("creatorMonetise:findTitle")]
-         }), (0, Zm.jsxs)("div", {
-           className: "StudioMonetiseCreatorFinderSearch",
-           children: [(0, Zm.jsx)(Xm.b, {
-             domRef: Mm,
-             defaultValue: hm,
- ... (19 more removed lines; see GitHub link above)
+         null === Fm.current && Ym.current && (Ym.current.value = xm)
+       }), [xm, cm]), (0, am.useEffect)((() => () => {
+         em.current = !1, Vm()
+       }), []), (0, sm.jsx)("div", {
+         className: Km()("LobbyManageRuleInput", {
+           LobbyManageRuleInputWide: nm
+         }),
+         onBlur: Vm,
+         children: (0, sm.jsx)(dm.b, {
+           domRef: Ym,
+           defaultValue: xm,
+           placeholderText: Qm,
+           ariaLabel: Xm,
+           maxLength: Om,
+           onValueChange: mm => {
+             Fm.current = mm
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L244-L249` → after: `L139-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L139-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L139-L145) · [Before (L244-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L244-L249)

```diff
-     var em = Um(10429),
-       Sm = Um(2028),
-       rm = Um(10436),
-       gm = Um(10420),
-       ym = Um(10622);
-     const Em = em.i - 5;
+     const Um = ["mod", "coOwner"],
+       Nm = {
+         coOwner: "lobbyManage:roleCanCoOwner",
+         mod: "lobbyManage:roleCanMod",
+         coder: "lobbyManage:roleCanCoder",
+         builder: "lobbyManage:roleCanBuilder"
+       };
```

#### 15. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L253` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L150-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L150-L156) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L253)

```diff
-         canEdit: Hm
+         name: gm,
+         place: cm,
+         openedIn: Km,
+         isYou: em,
+         manage: bm,
+         hiddenNames: Vm,
+         zIndex: Dm
```

#### 16. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L256-L260` → after: `L159-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L159-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L159-L180) · [Before (L256-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L256-L260)

```diff
-         t: Um
-       } = (0, Am.I)(), dm = (0, lm.k)(), xm = (0, Zm.jsxs)(Zm.Fragment, {
-         children: [Um("creatorMonetise:noGamesLink"), (0, Zm.jsx)(Dm.d, {
-           name: "arrow-right"
-         })]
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
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L262-L277` → after: `L182-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L182-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L182-L351) · [Before (L262-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L262-L277)

```diff
-       return (0, Zm.jsxs)(cm.d, {
-         level: 2,
-         surface: "panel",
-         className: "StudioMonetiseSection StudioMonetiseNoGames",
-         children: [(0, Zm.jsx)(Dm.d, {
-           name: "gamepad"
-         }), (0, Zm.jsx)("p", {
-           children: Um(Hm ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
-         }), Hm && dm && (0, Zm.jsx)("span", {
-           className: "StudioMonetiseLink StudioMonetiseLinkOff StudioMonetiseNoGamesLink",
-           children: xm
-         }), Hm && !dm && (0, Zm.jsx)(Qm.LinkPreserveSearch, {
-           className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
-           to: Sm.A.myGames,
-           children: xm
-         })]
+       else if ("role" === (null === dm || void 0 === dm ? void 0 : dm.kind)) {
+         var mx;
+         Hm = `${um("lobbyManage:roleConfirm",{playerName:gm,role:Mm(dm.role)})} ${null!==(mx=im(dm.role))&&void 0!==mx?mx:""}`
+       } else if (Em) Hm = (0, sm.jsx)(Gm, {
+         status: Em
+       });
+       else if (em) Hm = um("lobbyManage:you");
+       else if ("here" === cm.section) "none" === cm.player.role && lm - cm.player.at < 6e5 && (Hm = (0, Tm.g)(um, rm.code, "lobbyManage:joinedAgo", cm.player.at, lm));
+       else if ("away" === cm.section) {
+         if (cm.player.at > 0) {
+           const mm = "kicked" === cm.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
+           Hm = (0, Tm.g)(um, rm.code, mm, cm.player.at, lm)
+         }
+       } else "banned" === cm.section ? null !== cm.bannedAt && (Hm = (0, Tm.g)(um, rm.code, "lobbyManage:bannedAgo", cm.bannedAt, lm)) : "banned" === Km && (Hm = um("lobbyManageEntry:unbanned"));
+       return (0, sm.jsx)("div", {
+         className: "LobbyManagePlayerRow",
+ ... (154 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L283` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L359-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L359-L361) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L283)

```diff
-         game: Hm
+         manage: nm,
+         focusRequest: gm,
+         onFocused: Ym
```

#### 19. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L287-L293` → after: `L365-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L365-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L365-L409) · [Before (L287-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L287-L293)

```diff
-       } = (0, Am.I)(), dm = (0, lm.k)(), xm = Hm.products.filter((mm => "membership" === mm.kind)).length, Bm = Hm.products.filter(em.g).length, Pm = Hm.products.filter(ym.r).length;
-       return (0, Zm.jsx)("li", {
-         children: (0, Zm.jsxs)(Qm.LinkPreserveSearch, {
-           className: "StudioMonetiseGame",
-           to: (0, Im.g)(Hm.schematicId, dm),
-           children: [(0, Zm.jsxs)("span", {
-             className: "StudioMonetiseGameText",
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
+ ... (29 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L295-L297` → after: `L411-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L411-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L411-L413) · [Before (L295-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L295-L297)

```diff
-               className: "StudioMonetiseGameTitle",
-               children: Hm.published ? Hm.name : Um("creatorMonetise:gameDraft", {
-                 name: Hm.name
+               className: "LobbyManageConfirmText",
+               children: cm("lobbyManage:kickAllConfirm", {
+                 count: Sm
```

#### 21. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L299-L313` → after: `L415-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L415-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L415-L433) · [Before (L299-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L299-L313)

```diff
-             }), (0, Zm.jsxs)("span", {
-               className: "StudioMonetiseGameCounts",
-               children: [Um("creatorMonetise:gameCounts", {
-                 products: Hm.products.length - xm,
-                 memberships: xm
-               }), Pm > 0 && (0, Zm.jsx)("span", {
-                 className: "StudioMonetiseGameRejected",
-                 children: Um("creatorMonetise:gameRejected", {
-                   count: Pm
-                 })
-               }), Bm > 0 && (0, Zm.jsx)("span", {
-                 className: "StudioMonetiseGameInReview",
-                 children: Um("creatorMonetise:gameInReview", {
-                   count: Bm
-                 })
+             }), (0, sm.jsxs)("div", {
+               className: "LobbyManageButtons",
+               children: [(0, sm.jsx)(Pm.T, {
+                 className: "LobbyManageIconButton SmallTextLight",
+                 analyticsClick: {
+                   id: "lobby_manage.kick_all"
+                 },
+                 onClick: () => {
+                   om(!1), nm.send({
+                     type: "kickAll"
+                   }, "kickAll")
+                 },
+                 children: cm("lobbyManage:kickAll")
+               }), (0, sm.jsx)(Pm.g, {
+                 className: "LobbyManageIconButton SmallTextLight",
+                 onClick: () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L316-L317` → after: `L436-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L436-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L436-L446) · [Before (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L316-L317)

```diff
-           }), (0, Zm.jsx)(Dm.d, {
-             name: "arrow-right"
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
```

#### 23. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L319` → after: `L448-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L448-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L448-L478) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L319)

```diff
-         })
+         }), Zm.away.length > 0 && (0, sm.jsxs)(Im.d, {
+           className: "LobbyManageBox",
+           children: [(0, sm.jsx)(um.f, {
+             label: cm("lobbyManage:notHere"),
+             meta: Zm.away.length
+           }), (0, sm.jsx)(fm, {
+             names: Zm.away,
+             cap: 5,
+             filterFrom: null,
+             moreLabel: cm("lobbyManage:allCount", {
+               count: Zm.away.length
+             }),
+             reveal: null !== (Xm = null === gm || void 0 === gm ? void 0 : gm.name) && void 0 !== Xm ? Xm : null,
+             renderRow: rm("away")
+           })]
+         }), Zm.banned.length > 0 && (0, sm.jsxs)(Im.d, {
+ ... (15 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L325-L327` → after: `L499-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L499-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L499-L505) · [Before (L325-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L325-L327)

```diff
-         owner: Hm,
-         justAccepted: Um,
-         state: dm
+         state: Xm,
+         lobbyName: Om,
+         listed: nm,
+         isListed: gm,
+         qP: Ym,
+         hG: cm,
+         statusOf: Km
```

#### 25. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L330-L374` → after: `L508-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L508-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L508-L605) · [Before (L330-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L330-L374)

```diff
-         t: xm
-       } = (0, Am.I)(), Pm = null === Hm, Lm = "loaded" === dm.status ? dm.data : null, Fm = null === Lm ? 0 : (0, gm.b)(Lm);
-       return (0, Zm.jsxs)(Zm.Fragment, {
-         children: [Um && (0, Zm.jsxs)("div", {
-           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
-           children: [(0, Zm.jsx)(Dm.d, {
-             name: "circle-check"
-           }), xm("creatorMonetise:accepted")]
-         }), "monetiseRevoked" === (null === Hm || void 0 === Hm ? void 0 : Hm.tab) && (0, Zm.jsxs)("div", {
-           className: "StudioMonetiseNotice",
-           children: [(0, Zm.jsx)(Dm.d, {
-             name: "ban"
-           }), xm("creatorMonetise:offForCreator")]
-         }), "loading" === dm.status && (0, Zm.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, Zm.jsx)(Bm.e, {})
- ... (29 more removed lines; see GitHub link above)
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
+         return {
+ ... (82 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L390-L391` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L612-L613) · [Before (L390-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L390-L391)

```diff
-         items: Hm,
-         games: Um
+         manage: xm,
+         listing: Qm
```

#### 27. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L393-L399` → after: `L615-L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L615-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L615-L671) · [Before (L393-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L393-L399)

```diff
-       return Um.flatMap((mm => {
-         const Um = Hm.filter((Hm => Hm.product.schematicId === mm));
-         return 0 === Um.length ? [] : [{
-           schematicId: mm,
-           items: Um
-         }]
-       }))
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

#### 28. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L405-L406` → after: `L676-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L676-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L676-L678) · [Before (L405-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L405-L406)

```diff
-         schematicId: Um,
-         items: dm
+         value: xm,
+         ariaLabel: Qm,
+         onSave: Xm
```

#### 29. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L408` → after: `L680-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L680-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L680-L716) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L408)

```diff
-       return null !== (Hm = dm[0].gameName) && void 0 !== Hm ? Hm : Um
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
+ ... (21 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L413-L415` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L721) · [Before (L413-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L413-L415)

```diff
-         items: Hm,
-         gamesWithMore: Um,
-         cursor: dm
+         manage: xm
```

#### 31. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L417-L428` → after: `L723-L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L723-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L723-L734) · [Before (L417-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L417-L428)

```diff
-       return {
-         games: im({
-           items: Hm,
-           games: Ym([], Hm)
-         }).map((mm => ({
-           ...mm,
-           more: Um.includes(mm.schematicId) ? {
-             from: null
-           } : null
-         }))),
-         cursor: dm
-       }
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
+       })
```

#### 32. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L434-L436` → after: `L737-L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L737-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L737-L742) · [Before (L434-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L434-L436)

```diff
-     function AH() {}
-     const DH = (0, dm.memo)((function(mm) {
-       var Hm, Um;
+     function mx(mm) {
+       return mm.map((mm => mm.toLowerCase())).sort().join(",")
+     }
+ 
+     function xx(mm) {
+       var xm;
```

#### 33. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L438-L443` → after: `L744-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L744-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L744-L746) · [Before (L438-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L438-L443)

```diff
-         game: dm,
-         counts: xm,
-         players: Bm,
-         assets: Pm,
-         review: Lm,
-         footer: Fm
+         manage: Qm,
+         lobbyName: Om,
+         worldCode: nm
```

#### 34. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L447-L475` → after: `L750-L832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L750-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L750-L832) · [Before (L447-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L447-L475)

```diff
-       } = (0, Am.I)(), {
-         schematicId: bm,
-         items: am
-       } = dm, [{
-         product: km,
-         ownerName: Rm
-       }] = am, lm = void 0 !== Lm, Nm = (null !== (Hm = null === xm || void 0 === xm ? void 0 : xm.sold) && void 0 !== Hm ? Hm : 0) > 0 || am.some((mm => "product" === mm.product.kind && null !== mm.product.live));
-       return (0, Zm.jsxs)("li", {
-         className: "StudioMonetiseProductGame",
-         children: [(0, Zm.jsxs)("div", {
-           className: "StudioMonetiseProductGameHead",
-           children: [(0, Zm.jsxs)(Qm.LinkPreserveSearch, {
-             className: "StudioMonetiseLink StudioMonetiseArrowLink",
-             to: (0, Im.g)(bm),
-             children: [hm("creatorMonetise:queueOpen", {
-               game: mH(dm),
- ... (13 more removed lines; see GitHub link above)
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
+       (0, am.useEffect)((() => {
+         const mm = tm.current;
+         null !== mm && (mm.visibility !== Dm.visibility || Am && mx(mm.whitelist) !== Jm) && Fm()
+       }), [Dm.visibility, Jm, Am, Fm]);
+ ... (67 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L477-L497` → after: `L834-L880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L834-L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L834-L880) · [Before (L477-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L477-L497)

```diff
-         }), (0, Zm.jsx)("ul", {
-           className: "CreatorProductRows",
-           children: am.map((mm => {
-             var Hm, Um, dm;
-             const Am = null === xm || void 0 === xm ? void 0 : xm.bySku.find((Hm => {
-               let {
-                 sku: Um
-               } = Hm;
-               return Um === mm.product.sku
-             }));
-             return (0, Zm.jsx)(dH.d, {
-               product: mm.product,
-               count: null === xm ? null : null !== (Hm = null === Am || void 0 === Am ? void 0 : Am.count) && void 0 !== Hm ? Hm : 0,
-               assets: Pm,
-               isDeveloper: lm,
-               onProduct: null !== (Um = null === Lm || void 0 === Lm ? void 0 : Lm.onProduct) && void 0 !== Um ? Um : AH,
- ... (5 more removed lines; see GitHub link above)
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
+               id: "lobby_manage.whitelist_remove"
+             }), Zm(xm ? {
+               whitelistAdd: [mm]
+             } : {
+               whitelistRemove: mm
+             }, (Qm => (0, im.p)(Qm, [mm], xm))).then((xm => {
+ ... (31 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L499` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L882) · [Before (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L499)

```diff
-     }));
+     }
```

#### 37. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L503-L512` → after: `L887-L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L887-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L887-L888) · [Before (L503-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L503-L512)

```diff
-         icon: Hm,
-         title: Um,
-         failed: dm,
-         empty: xm,
-         more: Am,
-         status: Lm,
-         hasGames: Fm,
-         loadingMore: hm,
-         onMore: bm,
-         children: am
+         manage: Qm,
+         lobbyName: am
```

#### 38. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L514-L540` → after: `L890-L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L890-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L890-L950) · [Before (L514-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L514-L540)

```diff
-       return (0, Zm.jsxs)(cm.d, {
-         level: 2,
-         surface: "panel",
-         as: "section",
-         className: "StudioMonetiseSection StudioMonetiseProductsByGame",
-         children: [(0, Zm.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, Zm.jsx)(Dm.d, {
-             name: Hm
-           }), Um]
-         }), "loading" === Lm && (0, Zm.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, Zm.jsx)(Bm.e, {})
-         }), "error" === Lm && (0, Zm.jsx)("div", {
-           className: "StudioMonetiseSectionNone",
-           children: dm
- ... (11 more removed lines; see GitHub link above)
+       const {
+         t: Om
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
+ ... (45 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L544-L551` → after: `L954-L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L954-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L954-L1021) · [Before (L544-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L544-L551)

```diff
-     var PH = Um(1814);
- 
-     function LH(mm) {
-       const [Hm, Um] = (0, dm.useState)(!1);
-       return [Hm, (0, dm.useCallback)((Hm => {
-         Um(!0), Hm.catch((Hm => {
-           console.error(`Failed to load more: ${mm}`, Hm), PH.NotificationProvider.showAlertPopup({
-             title: mm
+     var ax = Qm(11133),
+       Xx = Qm(1809);
+     const Ox = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
+     const nx = (0, am.memo)((function(mm) {
+       var xm;
+       let {
+         rule: Qm,
+         value: am,
+         status: Xm,
+         pending: Om,
+         hiddenNames: nm,
+         vW: gm,
+         onAction: Ym
+       } = mm;
+       const {
+         t: cm
+ ... (52 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L553-L558` → after: `L1023-L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1023-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1023-L1066) · [Before (L553-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L553-L558)

```diff
-         })).finally((() => {
-           Um(!1)
-         }))
-       }), [mm])]
-     }
-     const FH = 1500;
+         }), ("number" === Qm.kind || "text" === Qm.kind) && (0, sm.jsx)(hm, {
+           value: null === am ? "" : String(am),
+           placeholder: Vm,
+           ariaLabel: Fm,
+           onSave: mm => {
+             const xm = mm.trim(),
+               am = Number(xm);
+             return Km("number" === Qm.kind && "" !== xm && Number.isFinite(am) ? am : xm)
+           }
+         }), "action" === Qm.kind && (0, sm.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [Dm.length > 3 && (0, sm.jsx)(Sm.c, {
+             options: Dm,
+             value: {
+               value: "",
+               label: null !== Vm && void 0 !== Vm ? Vm : Fm
+ ... (28 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L562-L640` → after: `L1075-L1092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1075-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1075-L1092) · [Before (L562-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L562-L640)

```diff
-         userContext: Hm,
-         isUserContextUpdating: Um
-       } = (0, Fm.e)(), [xm, Am] = (0, dm.useState)(0), [Dm, Bm] = (0, dm.useState)(0);
-       (0, dm.useEffect)((() => {
-         const mm = setTimeout((() => {
-           Bm(xm)
-         }), FH);
-         return () => {
-           clearTimeout(mm)
-         }
-       }), [xm]);
-       const [Pm, Lm] = (0, Gm.j)((async () => HH(await (0, Rm.u)(Hm, null))), [Hm, Dm], mm && !Um, "Failed to load creator products on sale", {
-         keepOnReload: () => !0,
-         keepOnFailedReload: !0
-       }), hm = (0, dm.useCallback)((async mm => {
-         const Um = await (0, Rm.u)(Hm, mm);
- ... (63 more removed lines; see GitHub link above)
+         t: Om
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
+ ... (2 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L642` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1094) · [Before (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L642)

```diff
-               Fm(Dm(hm, bm.from))
+               Xm(mm, "remove")
```

#### 43. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L644-L645` → after: `L1096-L1097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1096-L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1096-L1097) · [Before (L644-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L644-L645)

```diff
-             children: Bm("creatorMonetise:onSaleMoreOfGame", {
-               game: mH(Hm)
+             children: (0, sm.jsx)(Fm.d, {
+               name: "xmark"
```

#### 44. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L647-L686` → after: `L1099-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1099-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1099-L1119) · [Before (L647-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L647-L686)

```diff
-           })
-         })
-       })),
-       aH = (0, dm.memo)((function(mm) {
-         let {
-           load: {
-             state: Hm,
-             loadMoreGames: Um,
-             loadMoreOfGame: dm
-           }
-         } = mm;
-         const {
-           t: xm
-         } = (0, Am.I)(), Dm = (0, fm.d)(), [Bm, Pm] = LH("creatorMonetise:onSaleFailed"), Lm = "loaded" === Hm.status ? Hm.data.games : [], Fm = "loaded" === Hm.status ? Hm.data.cursor : null, hm = (0, wm.g)(Lm);
-         return (0, Zm.jsx)(BH, {
-           icon: "store",
- ... (24 more removed lines; see GitHub link above)
+           })]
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
+ ... (5 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L688-L695` → after: `L1121-L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1121-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1121-L1122) · [Before (L688-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L688-L695)

```diff
-       id: "Products",
-       icon: (0, Zm.jsx)("img", {
-         src: sH.d[0],
-         alt: "",
-         draggable: !1
-       }),
-       titleKey: "creatorMonetise:productsTitle",
-       bodyKey: "creatorMonetise:productsBody"
+       group: "gameplay",
+       title: "lobbyManage:gameplay"
```

#### 46. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L697-L700` → after: `L1124-L1125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1124-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1124-L1125) · [Before (L697-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L697-L700)

```diff
-       id: "Memberships",
-       icon: (0, Zm.jsx)(NH.c, {}),
-       titleKey: "creatorMonetise:membershipsTitle",
-       bodyKey: "creatorMonetise:membershipsBody"
+       group: "world",
+       title: "lobbyManage:world"
```

#### 47. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L703-L718` → after: `L1128-L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1128-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1128-L1146) · [Before (L703-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L703-L718)

```diff
-     function MH() {
-       const {
-         t: mm
-       } = (0, Am.I)(), {
-         userContext: Hm
-       } = (0, Fm.e)(), Um = (0, lm.k)(), dm = Hm.isLoggedIn();
-       return (0, Zm.jsx)(Pm.X, {
-         className: "StudioMonetiseFix",
-         disabled: Um,
-         onClick: Um ? void 0 : () => {
-           dm ? lH.d.openAccountSettings() : (0, IH.e)({
-             titleKey: "creatorMonetise:logInTitle"
-           })
-         },
-         children: mm(dm ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
-       })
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

#### 48. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L721-L733` → after: `L1149-L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1149-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1149-L1161) · [Before (L721-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L721-L733)

```diff
-     function KH() {
-       const {
-         t: mm
-       } = (0, Am.I)(), Hm = (0, lm.k)();
-       return (0, Zm.jsx)(Pm.X, {
-         className: "StudioMonetiseFix",
-         disabled: Hm,
-         href: Sm.A.myGames,
-         onClick: () => {
-           (0, Qm.navigatePreserveSearch)(Sm.A.myGames)
-         },
-         children: mm("studio:myGames")
-       })
+     function cx(mm) {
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

#### 49. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L738-L739` → after: `L1166-L1167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1166-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1166-L1167) · [Before (L738-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L738-L739)

```diff
-         status: Hm,
-         isOwn: Um
+         manage: xm,
+         rowsShown: Qm
```

#### 50. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L743-L769` → after: `L1171-L1241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1171-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1171-L1241) · [Before (L743-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L743-L769)

```diff
-       } = (0, Am.I)();
-       return (0, Zm.jsx)("ul", {
-         className: "StudioMonetiseRequirementList",
-         children: km.h.map((mm => {
-           const xm = Hm.requirements[mm];
-           return (0, Zm.jsxs)(cm.d, {
-             level: 2,
-             surface: "card",
-             as: "li",
-             className: RH()("StudioMonetiseRequirement", {
-               StudioMonetiseRequirementMet: xm
-             }),
-             children: [(0, Zm.jsx)("span", {
-               className: "StudioMonetiseRequirementIcon",
-               children: (0, Zm.jsx)(Dm.d, {
-                 name: xm ? "check" : "xmark"
- ... (11 more removed lines; see GitHub link above)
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
+           value: Qm
+ ... (55 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L777-L779` → after: `L1251-L1254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1251-L1254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1251-L1254) · [Before (L777-L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L777-L779)

```diff
-         status: Hm,
-         isOwn: Um,
-         onAccepted: xm
+         sectionRef: xm,
+         held: Qm,
+         heading: am,
+         children: Xm
```

#### 52. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L781-L859` → after: `L1256-L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1256-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1256-L1267) · [Before (L781-L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L781-L859)

```diff
-       const {
-         t: Bm
-       } = (0, Am.I)(), [Lm, Fm] = (0, dm.useState)(!1), hm = null !== Hm.agreement, am = (0, lm.k)(), {
-         unmetCount: Rm,
-         canAccept: Im
-       } = (0, km.w)(Hm, Um && !am), Nm = function(mm) {
-         return 0 === mm ? null : 1 === mm ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
-       }(Rm);
-       return (0, Zm.jsxs)(Zm.Fragment, {
-         children: [(0, Zm.jsxs)(cm.d, {
-           level: 2,
-           surface: "panel",
-           as: "section",
-           className: "StudioMonetiseOnboarding",
-           children: [(0, Zm.jsx)(Pm.G, {}), (0, Zm.jsxs)("header", {
-             className: "StudioMonetiseHero",
- ... (63 more removed lines; see GitHub link above)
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
+           })
+         }), Xm]
```

#### 53. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L862-L876` → after: `L1270-L1315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1270-L1315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1270-L1315) · [Before (L862-L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L862-L876)

```diff
-     var cH = Um(1820),
-       vH = Um(8749);
-     const XH = [{
-       icon: "store",
-       key: "creatorPayout:helpStores"
-     }, {
-       icon: "globe",
-       key: "creatorPayout:helpServers"
-     }, {
-       icon: "rocket-launch",
-       key: "creatorPayout:helpMarketing"
-     }, {
-       icon: "house",
-       key: "creatorPayout:helpTeam"
-     }];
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

#### 54. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L878` → after: `L1317-L1320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1317-L1320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1317-L1320) · [Before (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L878)

```diff
-     function tH() {
+     function Px(mm) {
+       let {
+         page: xm
+       } = mm;
```

#### 55. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L881-L883` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1323) · [Before (L881-L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L881-L883)

```diff
-       } = (0, Am.I)(), [Hm, Um] = (0, dm.useState)(!1), xm = () => {
-         Um(!1)
-       };
+       } = (0, ym.A)(), am = Vx[xm];
```

#### 56. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L885-L929` → after: `L1325-L1327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1325-L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1325-L1327) · [Before (L885-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L885-L929)

```diff
-         children: [(0, Zm.jsx)("button", {
-           type: "button",
-           className: "CreatorPayoutHelpButton",
-           "aria-label": mm("creatorPayout:help"),
-           onClick: () => {
-             Um(!0)
-           },
-           children: (0, Zm.jsx)(Dm.d, {
-             name: "circle-question"
-           })
-         }), Hm && (0, Zm.jsx)(cH.k, {
-           close: xm,
-           exitButton: !0,
-           tone: "neutral",
-           title: "creatorPayout:helpTitle",
-           className: "CreatorPayoutHelpPopup",
- ... (29 more removed lines; see GitHub link above)
+         children: [(0, sm.jsx)(Fm.d, {
+           name: am.icon
+         }), " ", Qm(am.title)]
```

#### 57. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L946-L947` → after: `L1332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1332) · [Before (L946-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L946-L947)

```diff
-       const Hm = oH.find((Hm => Hm > mm));
-       if (void 0 !== Hm) return Hm;
+       var xm;
```

#### 58. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L949-L956` → after: `L1334-L1424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1334-L1424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1334-L1424) · [Before (L949-L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L949-L956)

```diff
-         fromUsd: Um,
-         stepUsd: dm
-       } = zH.reduce(((Hm, Um) => Um.fromUsd <= mm ? Um : Hm));
-       return Um + (Math.floor((mm - Um) / dm) + 1) * dm
-     }
- 
-     function uH(mm) {
-       return Math.round(mm * CH)
+         t: Qm
+       } = (0, ym.A)(), {
+         pages: Om,
+         landing: nm
+       } = mm, gm = (0, am.useRef)(null), Ym = (0, am.useRef)(null), cm = (0, am.useRef)(null), [Fm] = (0, am.useState)(null !== (xm = null === nm || void 0 === nm ? void 0 : nm.page) && void 0 !== xm ? xm : null), bm = null !== Fm && Om.includes(Fm) ? [Fm, ...Om.filter((mm => mm  … [truncated]
+         const xm = cx(vx(mm.manage.state.rules, (mm => mm.value)));
+         return Math.max(1, Math.ceil(xm.length / Dx))
+       })), um = bm.flatMap((mm => "rules" === mm ? Array(Dm).fill(mm) : [mm])), Pm = function(mm, xm) {
+         const [Qm, Xm] = (0, am.useState)(mm), Om = Qm >= xm;
+         return Om && Qm !== 1 / 0 && Xm(1 / 0), (0, am.useLayoutEffect)((() => {
+           if (Om) return;
+           let mm = !0;
+           return (0, Vm.c)().then((() => {
+             mm && Xm((mm => mm + 1))
+           })), () => {
+             mm = !1
+ ... (75 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L960-L968` → after: `L1428-L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1428-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1428-L1430) · [Before (L960-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L960-L968)

```diff
-       const Hm = [];
-       for (let Um = JH(0);; Um = JH(Um)) {
-         const dm = uH(Um),
-           xm = mm >= dm;
-         if (Hm.push({
-             payoutUsd: Um,
-             barSuperGems: dm,
-             reached: xm
-           }), !xm) return Hm
+       return void 0 === (null === mm || void 0 === mm ? void 0 : mm.page) ? null : {
+         page: mm.page,
+         seq: mm.seq
```

#### 60. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L983` → after: `L1434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1434) · [Before (L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L983)

```diff
-     function gH(mm, Hm) {
+     function Ax(mm) {
```

#### 61. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L985-L986` → after: `L1436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1436) · [Before (L985-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L985-L986)

```diff
-         visible: Um,
-         fading: dm
+         leaderboard: xm
```

#### 62. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L988-L1003` → after: `L1438-L1495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1438-L1495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1438-L1495) · [Before (L988-L1003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L988-L1003)

```diff
-       const {
-         milestones: xm,
-         rolledOver: Am,
-         barPosition: Dm
-       } = mm, Bm = xm.length - 1, Pm = Math.max(0, Bm - (Um - 1)), Lm = 0 === Pm ? 0 : xm[Pm - 1].payoutUsd, Fm = 0 === Pm ? 0 : xm[Pm - 1].barSuperGems, hm = Um + dm, bm = [];
-       for (let Qm = Pm, qm = Lm; bm.length < hm; Qm++) {
-         var am, km;
-         const mm = Qm < xm.length ? xm[Qm] : null;
-         qm = null !== (am = null === mm || void 0 === mm ? void 0 : mm.payoutUsd) && void 0 !== am ? am : JH(qm);
-         const Hm = Qm < Bm ? "reached" : Qm === Bm ? "next" : "ahead",
-           dm = Math.max(0, bm.length + 1 - Um);
-         bm.push({
-           usd: qm,
-           barSuperGems: null !== (km = null === mm || void 0 === mm ? void 0 : mm.barSuperGems) && void 0 !== km ? km : uH(qm),
-           state: Hm,
-           distance: dm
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
+ ... (42 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1006-L1032` → after: `L1507-L1551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1507-L1551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1507-L1551) · [Before (L1006-L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1006-L1032)

```diff
-       const Rm = mm => {
-           let Hm = Fm;
-           for (const [Um, dm] of bm.entries()) {
-             if (mm < dm.barSuperGems) return (0, eH.c)((Um + (mm - Hm) / (dm.barSuperGems - Hm)) / hm, 0, 1);
-             Hm = dm.barSuperGems
-           }
-           return 1
-         },
-         lm = Rm(Dm),
-         Im = Math.min(lm, Rm(Am)),
-         Nm = Math.max(0, mm.superGems),
-         sm = (pm = mm.memberCoreDays, Math.round(pm * nH * ZH / 7));
-       var pm;
-       const Mm = Nm + sm === 0 ? 0 : sm / (Nm + sm),
-         Km = lm - Im;
-       return {
- ... (11 more removed lines; see GitHub link above)
+       send(mm, xm, Qm) {
+         var am;
+         return this.statuses.delete(xm), this.pending.set(xm, (null !== (am = this.pending.get(xm)) && void 0 !== am ? am : 0) + 1), this.sendAction(mm).then((mm => {
+           var am;
+           const Xm = null !== mm && void 0 !== mm ? mm : {
+               requestId: -1,
+               ok: !1,
+               message: cm
+             },
+             Om = (null !== (am = this.pending.get(xm)) && void 0 !== am ? am : 1) - 1;
+           Om > 0 ? this.pending.set(xm, Om) : this.pending.delete(xm);
+           const nm = !Xm.ok || Xm.message.length > 0 ? Xm.message : null === Qm ? null : [Qm];
+           return null !== nm && this.statuses.set(xm, {
+             ok: Xm.ok,
+             text: nm,
+             until: Date.now() + 4e3
+ ... (29 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1036-L1037` → after: `L1563-L1568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1563-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1563-L1568) · [Before (L1036-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1036-L1037)

```diff
-     function yH(mm) {
-       return mm < 1e4 ? mm.toLocaleString() : (0, SH.c)(mm)
+     function Om(mm, xm, Qm) {
+       return xm.map((xm => {
+         if ("string" === typeof xm) return xm;
+         const am = "str" in xm ? xm.str : xm;
+         return "string" === typeof am ? am : "entityName" in am ? am.entityName : "translationKey" in am ? mm(am.translationKey, (0, Xm.q)(am.params, Qm)) : ""
+       })).join("")
```

#### 65. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1042-L1061` → after: `L1571-L1573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1571-L1573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1571-L1573) · [Before (L1042-L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1042-L1061)

```diff
-     function WH(mm) {
-       let {
-         line: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, Am.I)(), dm = function(mm) {
-         return null !== mm.priceSuperGems && mm.barSuperGems < mm.priceSuperGems ? mm.priceSuperGems : null
-       }(Hm);
-       return (0, Zm.jsxs)("span", {
-         className: RH()("CreatorPayoutLineCount", {
-           CreatorPayoutLineCountLost: null !== dm && Hm.barSuperGems <= 0
-         }),
-         children: [(0, Zm.jsx)(NH.g, {}), null !== dm && (0, Zm.jsx)("s", {
-           className: "CreatorPayoutLineStruck",
-           children: dm.toLocaleString()
- ... (4 more removed lines; see GitHub link above)
+     function nm(mm, xm, Qm, Om, nm) {
+       return nm - Om < 6e4 ? mm(`${Qm}JustNow`) : mm(Qm, {
+         time: (0, am.K)((0, Xm.n)(xm, Qm), Om, nm)
```

#### 66. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1065-L1072` → after: `L1589-L1593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1589-L1593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1589-L1593) · [Before (L1065-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1065-L1072)

```diff
-     function OH(mm, Hm) {
-       var Um, dm;
-       switch (Hm.kind) {
-         case "adjustment":
-           return null !== (Um = Hm.note) && void 0 !== Um ? Um : mm("creatorPayout:lineAdjustment");
-         case "superGemSale":
-           return null !== (dm = Hm.productName) && void 0 !== dm ? dm : Hm.sku
-       }
+     function Xm(mm, xm, Qm) {
+       const am = mm.filter((mm => mm.name !== xm)),
+         Xm = am.filter((mm => "none" === mm.role)).sort(((mm, xm) => xm.at - mm.at)),
+         Om = am.filter((mm => "none" !== mm.role)).sort(((mm, xm) => Qm.indexOf(mm.role) - Qm.indexOf(xm.role) || xm.at - mm.at));
+       return [...mm.some((mm => mm.name === xm)) && null !== xm ? [xm] : [], ...[...Xm, ...Om].map((mm => mm.name))]
```

#### 67. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1118-L1124` → after: `L1596-L1603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1596-L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1596-L1603) · [Before (L1118-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1118-L1124)

```diff
-     function YH(mm) {
-       let {
-         children: Hm
-       } = mm;
-       return (0, Zm.jsx)(Zm.Fragment, {
-         children: (0, jH.e)() && Hm
-       })
+     function Om(mm, xm) {
+       const Qm = mm.banned.map((mm => mm.name)),
+         am = new Set(Qm);
+       return {
+         here: Xm(mm.here, xm, mm.roles.map((mm => mm.role))),
+         away: mm.away.filter((mm => !am.has(mm.name))).map((mm => mm.name)),
+         banned: Qm
+       }
```

#### 68. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1128-L1131` → after: `L1607-L1618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1607-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1607-L1618) · [Before (L1128-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1128-L1131)

```diff
-       return (0, Zm.jsx)(fH, {
-         line: mm,
-         isOwn: Um
-       }, Hm)
+       const am = new Set([...mm.here, ...mm.away, ...mm.banned]),
+         Xm = Om(xm, Qm),
+         nm = xm => {
+           const Qm = Xm[xm].filter((mm => !am.has(mm)));
+           for (const mm of Qm) am.add(mm);
+           return [...mm[xm], ...Qm]
+         };
+       return {
+         here: nm("here"),
+         away: nm("away"),
+         banned: nm("banned")
+       }
```

#### 69. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1134-L1174` → after: `L1621-L1638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1621-L1638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1621-L1638) · [Before (L1134-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1134-L1174)

```diff
-     function mU(mm) {
-       let {
-         progress: Hm,
-         isOwn: Um
-       } = mm;
-       const {
-         t: xm
-       } = (0, Am.I)(), [Bm, Pm] = (0, dm.useState)(!1), {
-         transactions: Lm
-       } = Hm, Fm = Lm.slice(0, Bm ? wH : GH);
-       return (0, Zm.jsxs)("div", {
-         className: "CreatorPayoutSales",
-         children: [(0, Zm.jsx)("h3", {
-           className: "CreatorPayoutSubTitle",
-           children: xm(null === Hm.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
-         }), 0 === Lm.length && (0, Zm.jsx)("p", {
- ... (25 more removed lines; see GitHub link above)
+     function gm(mm, xm) {
+       const Qm = mm.here.find((mm => mm.name === xm));
+       if (Qm) return {
+         section: "here",
+         player: Qm
+       };
+       const am = mm.banned.find((mm => mm.name === xm));
+       if (am) return {
+         section: "banned",
+         bannedAt: am.at
+       };
+       const Xm = mm.away.find((mm => mm.name === xm));
+       return Xm ? {
+         section: "away",
+         player: Xm
+       } : {
+ ... (2 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1177-L1179` → after: `L1641-L1646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1641-L1646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1641-L1646) · [Before (L1177-L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1177-L1179)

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

#### 71. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1183-L1188` → after: `L1650-L1651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1650-L1651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1650-L1651) · [Before (L1183-L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1183-L1188)

```diff
-       let {
-         part: Hm
-       } = mm;
-       return (0, Zm.jsx)("span", {
-         className: HU[Hm]
-       })
+       const xm = mm.can.roles.filter((xm => "none" !== xm || "none" !== mm.role));
+       return xm.some((xm => xm !== mm.role)) ? xm : []
```

#### 72. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1190-L1198` → after: `L1653-L1657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1653-L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1653-L1657) · [Before (L1190-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1190-L1198)

```diff
-     var dU = Um(1965);
-     const xU = 4,
-       AU = {
-         visible: 7,
-         fading: 2
-       },
-       DU = {
-         visible: 3,
-         fading: 1
+ 
+     function Km(mm, xm) {
+       if ("banned" === mm.section) return {
+         ...Ym,
+         unban: !0
```

#### 73. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1200-L1207` → after: `L1659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1659) · [Before (L1200-L1207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1200-L1207)

```diff
-     const BU = (0, dm.memo)((function(mm) {
-       let {
-         usd: Hm,
-         barSuperGems: Um,
-         state: xm,
-         leftPercent: Bm,
-         distance: Pm
-       } = mm;
+       if ("gone" === mm.section) return Ym;
```

#### 74. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1209-L1215` → after: `L1661-L1703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1661-L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1661-L1703) · [Before (L1209-L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1209-L1215)

```diff
-         t: Lm
-       } = (0, Am.I)(), Fm = (0, dm.useRef)(null), hm = "next" === xm;
-       return (0, dU.e)(Fm, hm), (0, Zm.jsxs)("li", {
-         ref: Fm,
-         className: RH()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${xm}`, Pm > 0 && `CreatorPayoutTrackMilestone_far${Pm}`),
-         style: {
-           left: `${Bm}%`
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

#### 75. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1217-L1234` → after: `L1705-L1711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1705-L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1705-L1711) · [Before (L1217-L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1217-L1234)

```diff
-         children: [hm && (0, Zm.jsx)("span", {
-           className: "CreatorPayoutTrackRays"
-         }), (0, Zm.jsx)("span", {
-           className: "CreatorPayoutTrackUsd",
-           children: Lm("creatorPayout:usd", {
-             amount: yH(Hm)
-           })
-         }), (0, Zm.jsx)("span", {
-           className: "CreatorPayoutTrackMarker",
-           children: "reached" === xm && (0, Zm.jsx)(Dm.d, {
-             name: "check"
-           })
-         }), (0, Zm.jsxs)("span", {
-           className: "CreatorPayoutTrackGems",
-           children: [(0, Zm.jsx)(NH.g, {}), (0, SH.c)(Um)]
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

#### 76. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1236-L1334` → after: `L1713-L1725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1713-L1725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1713-L1725) · [Before (L1236-L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1236-L1334)

```diff
-     function PU(mm) {
-       let {
-         track: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, Am.I)(), {
-         milestones: dm,
-         fill: xm,
-         filled: Bm,
-         startUsd: Pm,
-         fadeFrom: Lm,
-         nextUsd: Fm
-       } = Hm, hm = dm.length, bm = {
-         transform: `translateX(${0===Bm?"-100%":`max(${100*(Bm-1)}%, -100% + ${xU}px)`})`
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

#### 77. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1339-L1340` → after: `L1736-L1742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1736-L1742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1736-L1742) · [Before (L1339-L1340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1339-L1340)

```diff
-         progress: Hm,
-         joined: Um
+         pages: xm,
+         bodyRef: Qm,
+         innerRef: Xm,
+         tabsRef: Om,
+         mountedCount: nm,
+         lastMounted: gm,
+         placeFocused: Ym
```

#### 78. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1342-L1393` → after: `L1744-L1822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1744-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1744-L1822) · [Before (L1342-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1342-L1393)

```diff
-       const {
-         t: dm
-       } = (0, Am.I)(), xm = gH(Hm, (0, hm.l)(Lm.p) ? DU : AU), {
-         fill: Bm,
-         unlockedUsd: Fm
-       } = xm;
-       return (0, Zm.jsxs)(Zm.Fragment, {
-         children: [(0, Zm.jsx)(PU, {
-           track: xm
-         }), Um && (0, Zm.jsxs)("div", {
-           className: "CreatorPayoutFoot",
-           children: [(0, Zm.jsxs)("span", {
-             className: "CreatorPayoutLegend",
-             children: [Bm.rolledOver > 0 && (0, Zm.jsxs)("span", {
-               className: "CreatorPayoutLegendItem",
-               children: [(0, Zm.jsx)(UU, {
- ... (36 more removed lines; see GitHub link above)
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

#### 79. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1398-L1400` → after: `L1840-L1843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1840-L1843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1840-L1843) · [Before (L1398-L1400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1398-L1400)

```diff
-         isOwn: Hm,
-         joined: Um,
-         state: dm
+         label: xm,
+         icon: Qm,
+         placeholder: Xm,
+         onSubmit: ym
```

#### 80. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1402-L1410` → after: `L1845-L1868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1845-L1868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1845-L1868) · [Before (L1402-L1410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1402-L1410)

```diff
-       const {
-         t: xm
-       } = (0, Am.I)();
-       let Pm = rH;
-       return Um && (Pm = "loaded" === dm.status ? dm.data : null), (0, Zm.jsxs)(cm.d, {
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

#### 81. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1412-L1414` → after: `L1870-L1890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1870-L1890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1870-L1890) · [Before (L1412-L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1412-L1414)

```diff
-           className: "CreatorPayoutTitleRow",
-           children: [(0, Zm.jsxs)("h2", {
-             className: "StudioMonetiseSectionTitle",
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
+ ... (5 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1416-L1434` → after: `L1892-L1893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1892-L1893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1892-L1893) · [Before (L1416-L1434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1416-L1434)

```diff
-               name: "coins"
-             }), xm(Hm ? "creatorPayout:title" : "creatorPayout:titleDev")]
-           }), (0, Zm.jsx)(tH, {})]
-         }), (0, Zm.jsx)("p", {
-           className: "StudioMonetiseSectionIntro",
-           children: xm(Um ? "creatorPayout:intro" : "creatorPayout:introNotYet")
-         }), Um && "loading" === dm.status && (0, Zm.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, Zm.jsx)(Bm.e, {})
-         }), Um && "error" === dm.status && (0, Zm.jsx)("p", {
-           className: "StudioMonetiseSectionNone",
-           children: xm("creatorPayout:failedToLoad")
-         }), null !== Pm && (0, Zm.jsxs)(Zm.Fragment, {
-           children: [(0, Zm.jsx)(LU, {
-             progress: Pm,
-             joined: Um
- ... (3 more removed lines; see GitHub link above)
+               name: Qm
+             }), " ", xm]
```

#### 83. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1443-L1449` → after: `L1919-L1920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1919-L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1919-L1920) · [Before (L1443-L1449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1443-L1449)

```diff
-         load: {
-           state: Um,
-           loadingMore: xm,
-           loadMore: Dm,
-           onProduct: Bm,
-           onDeleted: Pm
-         }
+         visibility: xm,
+         onPick: Qm
```

#### 84. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1453-L1486` → after: `L1924-L1967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1924-L1967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1924-L1967) · [Before (L1453-L1486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1453-L1486)

```diff
-       } = (0, Am.I)(), Fm = (0, fm.d)(), hm = "loaded" === Um.status ? Um.data : null, bm = (0, dm.useMemo)((() => null === hm ? [] : im(hm)), [hm]), am = (0, wm.g)(bm), km = (0, dm.useMemo)((() => ({
-         onProduct: Bm,
-         onDeleted: Pm
-       })), [Bm, Pm]), Rm = null !== (Hm = null === hm || void 0 === hm ? void 0 : hm.cursor) && void 0 !== Hm ? Hm : null;
-       return (0, Zm.jsx)(BH, {
-         icon: "shield-halved",
-         title: Lm("creatorMonetise:queueTitle"),
-         failed: Lm("creatorMonetise:queueFailed"),
-         empty: Lm("creatorMonetise:queueEmpty"),
-         more: Lm("creatorMonetise:queueMore"),
-         status: Um.status,
-         hasGames: bm.length > 0,
-         loadingMore: xm,
-         onMore: null === Rm ? null : () => {
-           Dm(Rm)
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

#### 85. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1492` → after: `L1982-L1984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1982-L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1982-L1984) · [Before (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1492)

```diff
-         dbId: Hm
+         Py: xm,
+         children: Qm,
+         ...gm
```

#### 86. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1496-L1552` → after: `L1988-L2002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1988-L2002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L1988-L2002) · [Before (L1496-L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1496-L1552)

```diff
-       } = (0, Am.I)(), xm = (0, lm.k)(), {
-         userContext: Nm
-       } = (0, Fm.e)(), sm = (0, km.y)(Hm, {
-         refresh: !0
-       }), [pm, Mm] = (0, dm.useState)(!1), [Km, Qm] = (0, dm.useState)(!1), qm = (0, dm.useRef)(null), cm = () => {
-         qm.current ??= km.f.prefetch(Nm)
-       };
-       (0, dm.useEffect)((() => () => {
-         var mm;
-         null === (mm = qm.current) || void 0 === mm || mm.call(qm)
-       }), []);
-       const Xm = void 0 === Hm,
-         tm = Xm || xm,
-         jm = "loaded" === sm.kind ? sm.status.tab : null,
-         Cm = "loaded" === sm.kind && "monetiseOnboarding" === jm && null !== sm.status.agreement,
-         nm = "monetiseManage" === jm || "monetiseRevoked" === jm || Cm,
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

#### 87. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1554-L1571` → after: `L2004-L2013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2004-L2013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2004-L2013) · [Before (L1554-L1571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1554-L1571)

```diff
-             onProduct: (0, dm.useCallback)((mm => {
-               Dm((Hm => {
-                 const Um = Hm.items.flatMap((Hm => Hm.product.schematicId !== mm.schematicId || Hm.product.sku !== mm.sku ? [Hm] : (0, em.g)(mm) ? [{
-                   ...Hm,
-                   product: mm
-                 }] : []));
-                 return {
-                   ...Hm,
-                   items: Um
-                 }
-               })), Hm(mm)
-             }), [Dm, Hm]),
-             onDeleted: (0, dm.useCallback)((mm => {
-               Dm((Hm => {
-                 const Um = Hm.items.filter((Hm => Hm.product.schematicId !== mm.schematicId || Hm.product.sku !== mm.sku));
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

#### 88. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1573-L1639` → after: `L2015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2015) · [Before (L1573-L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1573-L1639)

```diff
-               }))
-             }), [Dm])
-           }
-         }(Vm, (0, dm.useCallback)((mm => {
-           fm(mm), wm()
-         }), [fm, wm])),
-         [mH, HH] = (0, dm.useState)(!1);
-       !mH && "loaded" === im.state.status && im.state.data.games.length > 0 && HH(!0);
-       const UH = (0, Zm.jsxs)(Zm.Fragment, {
-         children: [xm && void 0 !== Hm && (0, Zm.jsx)(lm.e, {
-           name: "loaded" === sm.kind ? sm.status.name : null,
-           exitTo: (0, Im.e)(Hm)
-         }), !tm && Em && (0, Zm.jsx)(lm.g, {
-           to: (0, Im.e)(Hm, !0)
-         })]
-       });
- ... (51 more removed lines; see GitHub link above)
+               })
```

#### 89. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1641-L1664` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2017-L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2017-L2018) · [Before (L1641-L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1641-L1664)

```diff
-           })]
-         }), Vm && (0, Zm.jsx)(Tm, {}), Vm && mH && BH, "monetiseOnboarding" === dH.tab && (0, Zm.jsx)(qH, {
-           status: dH,
-           isOwn: tm,
-           onAccepted: () => {
-             Mm(!0)
-           }
-         }), "monetiseRevoked" === dH.tab && tm && (0, Zm.jsx)(am.c, {
-           status: dH
-         }), gm && PH, (nm || "monetiseOnboarding" === dH.tab && tm) && (0, Zm.jsx)(FU, {
-           isOwn: tm,
-           joined: nm,
-           state: Jm
-         }), !gm && PH, Vm && !mH && BH, Vm && (0, Zm.jsx)(aH, {
-           load: Wm
-         }), Km && xH && (0, Zm.jsx)(bm.b, {
- ... (8 more removed lines; see GitHub link above)
+           })
+         })
```

#### 90. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1668` → after: `L2022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2022) · [Before (L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1668)

```diff
-   8749: (mm, Hm, Um) => {
+   42842: (mm, xm, Qm) => {
```

#### 91. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1670` → after: `L2024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2024) · [Before (L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1670)

```diff
-       b: () => Pm
+       e: () => ym
```

#### 92. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1672-L1676` → after: `L2026-L2033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2026-L2033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2026-L2033) · [Before (L1672-L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1672-L1676)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(2333),
-       Bm = Um(1361);
+     var am = Qm(1469),
+       Xm = Qm(5111),
+       Om = Qm(7380),
+       nm = Qm(39607),
+       gm = Qm(39611),
+       Ym = Qm(1934),
+       cm = Qm(1835),
+       Km = Qm(1375);
```

#### 93. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1680-L1683` → after: `L2037-L2040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2037-L2040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2037-L2040) · [Before (L1680-L1683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1680-L1683)

```diff
-         children: Hm,
-         className: Um,
-         padDefaultFocus: xm = !1,
-         onScrolledToEnd: Pm
+         worldCode: xm,
+         message: Qm,
+         discordInvite: ym,
+         pending: em
```

#### 94. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1685-L1700` → after: `L2042-L2065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2042-L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2042-L2065) · [Before (L1685-L1700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1685-L1700)

```diff
-       const Lm = (0, dm.useRef)(null),
-         {
-           after: Fm
-         } = (0, Dm.l)(Lm, "y");
-       return (0, dm.useEffect)((() => {
-         Fm || null === Pm || void 0 === Pm || Pm()
-       }), [Fm, Pm]), (0, Bm.jsx)("div", {
-         ref: Lm,
-         className: Am()("ScrollToEndText", Um, {
-           ScrollToEndTextMoreBelow: Fm
-         }),
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         "data-click-sound": "off",
-         "data-pad-default-focus": xm || void 0,
-         children: Hm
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

#### 95. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1704` → after: `L2069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2069) · [Before (L1704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1704)

```diff
-   10687: (mm, Hm, Um) => {
+   42859: (mm, xm, Qm) => {
```

#### 96. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1706-L1707` → after: `L2071-L2073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2071-L2073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2071-L2073) · [Before (L1706-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1706-L1707)

```diff
-       c: () => xm,
-       g: () => Dm
+       d: () => Fm,
+       h: () => em,
+       l: () => ym
```

#### 97. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1709-L1889` → after: `L2075-L2082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2075-L2082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2075-L2082) · [Before (L1709-L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1709-L1889)

```diff
-     const dm = [{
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

#### 98. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1891-L1898` → after: `L2084-L2093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2084-L2093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2084-L2093) · [Before (L1891-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1891-L1898)

```diff
-     function xm(mm) {
-       let Hm, Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
-       if ("number" === typeof mm) {
-         if (!Number.isFinite(mm)) return "0";
-         if (Math.abs(mm) < 100) {
-           const Hm = mm < 0 ? "-" : "",
-             Um = Math.abs(mm);
-           return Um >= 10 ? `${Hm}${Um.toFixed(1).replace(/\.0$/,"")}` : `${Hm}${Um.toFixed(2).replace(/\.?0+$/,"")}`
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

#### 99. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1920-L1929` → after: `L2097-L2098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2097-L2098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2097-L2098) · [Before (L1920-L1929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1920-L1929)

```diff
-     const Am = dm.map((mm => {
-       let {
-         threshold: Hm,
-         suffix: Um
-       } = mm;
-       return {
-         threshold: Number(Hm),
-         suffix: Um
-       }
-     })).filter((mm => {
+ 
+     function em(mm) {
```

#### 100. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1931` → after: `L2100-L2107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2100-L2107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2100-L2107) · [Before (L1931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1931)

```diff
-         threshold: Hm
+         player: xm,
+         isFriend: Qm = !1,
+         status: am,
+         showLocation: Ym = void 0 === am,
+         Py: ym,
+         onSendFriendRequest: em,
+         actions: Fm,
+         zIndex: bm
```

#### 101. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1933-L1934` → after: `L2109-L2142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2109-L2142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2109-L2142) · [Before (L1933-L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1933-L1934)

```diff
-       return Number.isFinite(Hm)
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

#### 102. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1937-L1949` → after: `L2145-L2171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2145-L2171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2145-L2171) · [Before (L1937-L1949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1937-L1949)

```diff
-       const Hm = Math.abs(mm),
-         Um = mm < 0 ? "-" : "";
-       for (const {
-           threshold: dm,
-           suffix: xm
-         }
-         of Am)
-         if (Hm >= dm) {
-           const mm = Hm / dm;
-           if (mm >= 1e3) return `${Um}${Hm.toExponential(2).replace("e+","e")}`;
-           let Am;
-           return Am = mm >= 100 ? Math.floor(mm).toString() : mm >= 10 ? mm.toFixed(1).replace(/\.0$/, "") : mm.toFixed(2).replace(/\.?0+$/, ""), `${Um}${Am}${xm}`
-         } return `${Um}${Hm}`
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

#### 103. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1952` → after: `L2174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2174) · [Before (L1952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1952)

```diff
-   10237: (mm, Hm, Um) => {
+   42830: (mm, xm, Qm) => {
```

#### 104. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1954-L1970` → after: `L2176-L2178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2176-L2178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2176-L2178) · [Before (L1954-L1970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1954-L1970)

```diff
-       C: () => pm,
-       G: () => Km,
-       J: () => lm,
-       K: () => sm,
-       M: () => Mm,
-       Q: () => Nm,
-       T: () => hm,
-       W: () => Lm,
-       _: () => am,
-       c: () => km,
-       f: () => Bm,
-       j: () => Dm,
-       m: () => Rm,
-       q: () => bm,
-       u: () => Fm,
-       y: () => Am,
- ... (1 more removed lines; see GitHub link above)
+       d: () => Km,
+       g: () => Ym,
+       k: () => Fm
```

#### 105. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1972-L1974` → after: `L2180-L2184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2180-L2184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2180-L2184) · [Before (L1972-L1974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1972-L1974)

```diff
-     var dm = Um(8660);
-     const xm = 2e3,
-       Am = 2e4;
+     var am = Qm(54),
+       Xm = Qm(3216),
+       Om = Qm(2724),
+       nm = Qm(1397),
+       gm = Qm(2196);
```

#### 106. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1977` → after: `L2187-L2194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2187-L2194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2187-L2194) · [Before (L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1977)

```diff
-       return mm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
+       const xm = {
+         lobbyName: mm,
+         answer: null,
+         response: Xm.b.getSocialSettings(mm)
+       };
+       return xm.response.then((mm => {
+         xm.answer = mm
+       })), xm
```

#### 107. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1981` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2199) · [Before (L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1981)

```diff
-       return mm.replace(/\$/g, "\\$")
+       cm.set(mm.lobbyName, mm)
```

#### 108. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1983` → after: `L2201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2201) · [Before (L1983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1983)

```diff
-     const Pm = /[.!?](?=\s|\*|_|$)|\n|$/g;
+     const ym = new Map;
```

#### 109. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1985-L1988` → after: `L2203-L2205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2203-L2205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2203-L2205) · [Before (L1985-L1988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1985-L1988)

```diff
-     function Lm(mm, Hm) {
-       Pm.lastIndex = Hm;
-       const Um = Pm.exec(mm);
-       return Um.index + Um[0].length
+     function em() {
+       var mm, xm;
+       return null !== (mm = null === (xm = nm.userContextManager.peekCurrentUserContextOwner()) || void 0 === xm ? void 0 : xm.whamm) && void 0 !== mm ? mm : null
```

#### 110. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1992` → after: `L2209-L2304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2209-L2304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2209-L2304) · [Before (L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1992)

```diff
-       return (0, dm.x)(mm, /\s+/g, (0, dm.r)(".!?")).flatMap((mm => mm.split("\n")))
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

#### 111. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1994` → after: `L2306-L2307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2306-L2307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2306-L2307) · [Before (L1994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1994)

```diff
- 
+   },
+   42835: (mm, xm, Qm) => {
```

#### 112. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1996-L2000` → after: `L2309-L2312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2309-L2312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2309-L2312) · [Before (L1996-L2000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L1996-L2000)

```diff
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hm;
-       const dm = [...mm.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((mm => mm.index)),
-         xm = dm.filter((mm => mm < Hm)),
-         Am = dm.find((mm => mm >= Um));
-       return [0 === xm.length ? 0 : xm.at(-1) + 1, void 0 === Am ? mm.length : Am + 1]
+       const Qm = xm.toLowerCase();
+       for (const am of mm)
+         if (am.toLowerCase() === Qm) return !0;
+       return !1
```

#### 113. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L2003-L2005` → after: `L2315-L2329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2315-L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2315-L2329) · [Before (L2003-L2005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L2003-L2005)

```diff
-     function bm(mm, Hm) {
-       const Um = mm.charCodeAt(Hm - 1);
-       return mm.slice(0, Hm > 0 && Hm < mm.length && Um >= 55296 && Um <= 56319 ? Hm - 1 : Hm)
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

#### 114. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L2008-L2009` → after: `L2332-L2336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2332-L2336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2332-L2336) · [Before (L2008-L2009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L2008-L2009)

```diff
-     function am(mm, Hm) {
-       return `${Hm}${mm.replace(/\\/g,"\\\\").split(Hm).join(`\\${Hm}`)}${Hm}`
+     function Om(mm, xm, Qm) {
+       const Xm = [],
+         Om = mm.flatMap((mm => "here" === mm.place ? [mm.friend.name] : []));
+       for (const nm of [...Om, ...xm]) am(Xm, nm) || am(Qm, nm) || Xm.push(nm);
+       return Xm
```

#### 115. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L2012-L2013` → after: `L2339-L2340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2339-L2340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2339-L2340) · [Before (L2012-L2013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L2012-L2013)

```diff
-     function km(mm) {
-       return mm.charAt(0).toUpperCase() + mm.slice(1)
+     function nm(mm, xm) {
+       return null === mm || void 0 === mm || !mm.canManage || am(mm.whitelist, xm) ? "none" : "whitelist" === mm.visibility ? "required" : "quiet"
```

#### 116. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L2017` → after: `L2344-L2348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2344-L2348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2344-L2348) · [Before (L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L2017)

```diff
-       return Math.round(mm).toLocaleString("en-US")
+       if (null === mm) return !0;
+       const {
+         visibility: xm
+       } = mm;
+       return "public" === xm || "unlisted" === xm || "whitelist" === xm && mm.canManage
```

#### 117. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L2020-L2021` → after: `L2351-L2362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2351-L2362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2351-L2362) · [Before (L2020-L2021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L2020-L2021)

```diff
-     function lm(mm) {
-       return mm.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((mm => "" !== mm))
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

#### 118. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L2026-L2030` → after: `L2366-L2368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2366-L2368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2366-L2368) · [Before (L2026-L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L2026-L2030)

```diff
-       return lm(mm).filter((mm => mm.length >= Im && !/\d/.test(mm))).map((mm => `${mm} ${Hm}`))
-     }
- 
-     function sm(mm) {
-       return mm.split(/[\s:_]+/).filter((mm => "" !== mm)).map(Dm).join("[`:_\\s]+")
+       const Qm = [];
+       for (let am = 0; am < mm.length; am += xm) Qm.push(mm.slice(am, am + xm));
+       return Qm
```

#### 119. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L2033-L2034` → after: `L2387-L2400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2387-L2400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2387-L2400) · [Before (L2033-L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L2033-L2034)

```diff
-     function pm(mm) {
-       return lm(mm.split(".").pop())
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

#### 120. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L2038` → after: `L2449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2449) · [Before (L2038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L2038)

```diff
-       return mm.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+       return Km.includes(mm)
```

#### 121. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L2042-L2048` → after: `L2453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2453) · [Before (L2042-L2048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/154.js#L2042-L2048)

```diff
-       let Hm = null;
-       return () => {
-         const Um = Hm ??= mm();
-         return Um.catch((() => {
-           Hm === Um && (Hm = null)
-         })), Um
-       }
+       return ym.includes(mm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 1. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L21` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L4-L6) · [Before (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L4-L21)

```diff
-   8796: (mm, Hm) => {
-     Hm.e = function(mm, Hm) {
-       if (mm && Hm) {
-         var Um = Array.isArray(Hm) ? Hm : Hm.split(","),
-           dm = mm.name || "",
-           xm = (mm.type || "").toLowerCase(),
-           Am = xm.replace(/\/.*$/, "");
-         return Um.some((function(mm) {
-           var Hm = mm.trim().toLowerCase();
-           return "." === Hm.charAt(0) ? dm.toLowerCase().endsWith(Hm) : Hm.endsWith("/*") ? Am === Hm.replace(/\/.*$/, "") : xm === Hm
-         }))
-       }
-       return !0
-     }
-   },
-   8769: (mm, Hm, Um) => {
- ... (2 more removed lines; see GitHub link above)
+   10355: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => FQ
```

#### 2. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L23-L25` → after: `L8-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L8-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L8-L51) · [Before (L23-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L23-L25)

```diff
-     var dm = Um(50),
-       xm = Um(8775),
-       Am = Um.n(xm);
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

#### 3. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L27-L35` → after: `L53-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L53-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L53-L106) · [Before (L27-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L27-L35)

```diff
-     function Dm(mm, Hm, Um, dm) {
-       return new(Um || (Um = Promise))((function(xm, Am) {
-         function Dm(mm) {
-           try {
-             Pm(dm.next(mm))
-           } catch (Hm) {
-             Am(Hm)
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

#### 4. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L37-L41` → after: `L108-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L108-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L108-L134) · [Before (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L37-L41)

```diff
-         function Bm(mm) {
-           try {
-             Pm(dm.throw(mm))
-           } catch (Hm) {
-             Am(Hm)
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

#### 5. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L43-L52` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L136-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L136-L137) · [Before (L43-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L43-L52)

```diff
-         }
- 
-         function Pm(mm) {
-           var Hm;
-           mm.done ? xm(mm.value) : (Hm = mm.value, Hm instanceof Um ? Hm : new Um((function(mm) {
-             mm(Hm)
-           }))).then(Dm, Bm)
-         }
-         Pm((dm = dm.apply(mm, Hm || [])).next())
-       }))
+         }, mm.schematicId)))
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L55-L63` → after: `L179-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L179-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L179-L204) · [Before (L55-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L55-L63)

```diff
-     function Bm(mm, Hm) {
-       var Um, dm, xm, Am, Dm = {
-         label: 0,
-         sent: function() {
-           if (1 & xm[0]) throw xm[1];
-           return xm[1]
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

#### 7. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L65-L71` → after: `L206-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L206-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L206-L249) · [Before (L65-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L65-L71)

```diff
-       return Am = {
-         next: Bm(0),
-         throw: Bm(1),
-         return: Bm(2)
-       }, "function" === typeof Symbol && (Am[Symbol.iterator] = function() {
-         return this
-       }), Am;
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

#### 8. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L73-L128` → after: `L251-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L251-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L251-L278) · [Before (L73-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L73-L128)

```diff
-       function Bm(Bm) {
-         return function(Pm) {
-           return function(Bm) {
-             if (Um) throw new TypeError("Generator is already executing.");
-             for (; Am && (Am = 0, Bm[0] && (Dm = 0)), Dm;) try {
-               if (Um = 1, dm && (xm = 2 & Bm[0] ? dm.return : Bm[0] ? dm.throw || ((xm = dm.return) && xm.call(dm), 0) : dm.next) && !(xm = xm.call(dm, Bm[1])).done) return xm;
-               switch (dm = 0, xm && (Bm = [2 & Bm[0], xm.value]), Bm[0]) {
-                 case 0:
-                 case 1:
-                   xm = Bm;
-                   break;
-                 case 4:
-                   return Dm.label++, {
-                     value: Bm[1],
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

#### 9. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L132-L151` → after: `L281-L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L281-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L281-L320) · [Before (L132-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L132-L151)

```diff
-     function Pm(mm, Hm) {
-       var Um = "function" === typeof Symbol && mm[Symbol.iterator];
-       if (!Um) return mm;
-       var dm, xm, Am = Um.call(mm),
-         Dm = [];
-       try {
-         for (;
-           (void 0 === Hm || Hm-- > 0) && !(dm = Am.next()).done;) Dm.push(dm.value)
-       } catch (Bm) {
-         xm = {
-           error: Bm
-         }
-       } finally {
-         try {
-           dm && !dm.done && (Um = Am.return) && Um.call(Am)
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

#### 10. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L154-L157` → after: `L323-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L323-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L323-L376) · [Before (L154-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L154-L157)

```diff
-     function Lm(mm, Hm, Um) {
-       if (Um || 2 === arguments.length)
-         for (var dm, xm = 0, Am = Hm.length; xm < Am; xm++) !dm && xm in Hm || (dm || (dm = Array.prototype.slice.call(Hm, 0, xm)), dm[xm] = Hm[xm]);
-       return mm.concat(dm || Array.prototype.slice.call(Hm))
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

#### 11. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L159-L242` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L378-L380) · [Before (L159-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L159-L242)

```diff
-     Object.create;
-     "function" === typeof SuppressedError && SuppressedError;
-     var Fm = new Map([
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

#### 12. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L245-L268` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L383-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L383-L385) · [Before (L245-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L245-L268)

```diff
-       var Um = function(mm) {
-         var Hm = mm.name;
-         if (Hm && -1 !== Hm.lastIndexOf(".") && !mm.type) {
-           var Um = Hm.split(".").pop().toLowerCase(),
-             dm = Fm.get(Um);
-           dm && Object.defineProperty(mm, "type", {
-             value: dm,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
-           })
-         }
-         return mm
-       }(mm);
-       if ("string" !== typeof Um.path) {
-         var dm = mm.webkitRelativePath;
- ... (8 more removed lines; see GitHub link above)
+       const Qm = new Set(mm);
+       for (const am of xm) Qm.add(am.product.schematicId);
+       return [...Qm]
```

#### 13. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L273` → after: `L389-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L389-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L389-L399) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L273)

```diff
-       return "object" === typeof mm && null !== mm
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

#### 14. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L277-L279` → after: `L403-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L403-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L403-L408) · [Before (L277-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L277-L279)

```diff
-       return Nm(mm.target.files).map((function(mm) {
-         return hm(mm)
-       }))
+       var xm;
+       let {
+         schematicId: Qm,
+         items: am
+       } = mm;
+       return null !== (xm = am[0].gameName) && void 0 !== xm ? xm : Qm
```

#### 15. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L283-L296` → after: `L412-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L412-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L412-L428) · [Before (L283-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L283-L296)

```diff
-       return Dm(this, void 0, void 0, (function() {
-         return Bm(this, (function(Hm) {
-           switch (Hm.label) {
-             case 0:
-               return [4, Promise.all(mm.map((function(mm) {
-                 return mm.getFile()
-               })))];
-             case 1:
-               return [2, Hm.sent().map((function(mm) {
-                 return hm(mm)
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

#### 16. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L299-L317` → after: `L434-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L434-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L434-L499) · [Before (L299-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L299-L317)

```diff
-     function lm(mm, Hm) {
-       return Dm(this, void 0, void 0, (function() {
-         var Um;
-         return Bm(this, (function(dm) {
-           switch (dm.label) {
-             case 0:
-               return mm.items ? (Um = Nm(mm.items).filter((function(mm) {
-                 return "file" === mm.kind
-               })), "drop" !== Hm ? [2, Um] : [4, Promise.all(Um.map(sm))]) : [3, 2];
-             case 1:
-               return [2, Im(pm(dm.sent()))];
-             case 2:
-               return [2, Im(Nm(mm.files).map((function(mm) {
-                 return hm(mm)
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

#### 17. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L320-L322` → after: `L502-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L502-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L502-L542) · [Before (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L320-L322)

```diff
-       return mm.filter((function(mm) {
-         return -1 === bm.indexOf(mm.name)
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

#### 18. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L326-L331` → after: `L547-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L547-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L547-L556) · [Before (L326-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L326-L331)

```diff
-       if (null === mm) return [];
-       for (var Hm = [], Um = 0; Um < mm.length; Um++) {
-         var dm = mm[Um];
-         Hm.push(dm)
-       }
-       return Hm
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

#### 19. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L335-L337` → after: `L561-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L561-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L561-L617) · [Before (L335-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L335-L337)

```diff
-       if ("function" !== typeof mm.webkitGetAsEntry) return Mm(mm);
-       var Hm = mm.webkitGetAsEntry();
-       return Hm && Hm.isDirectory ? Qm(Hm) : Mm(mm)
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

#### 20. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L340-L343` → after: `L703-L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L703-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L703-L718) · [Before (L340-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L340-L343)

```diff
-     function pm(mm) {
-       return mm.reduce((function(mm, Hm) {
-         return Lm(Lm([], Pm(mm), !1), Pm(Array.isArray(Hm) ? pm(Hm) : [Hm]), !1)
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

#### 21. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L346-L350` → after: `L721-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L721-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L721-L733) · [Before (L346-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L346-L350)

```diff
-     function Mm(mm) {
-       var Hm = mm.getAsFile();
-       if (!Hm) return Promise.reject("".concat(mm, " is not a File"));
-       var Um = hm(Hm);
-       return Promise.resolve(Um)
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

#### 22. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L354-L356` → after: `L737-L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L737-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L737-L770) · [Before (L354-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L354-L356)

```diff
-       return Dm(this, void 0, void 0, (function() {
-         return Bm(this, (function(Hm) {
-           return [2, mm.isDirectory ? Qm(mm) : qm(mm)]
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

#### 23. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L358` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L772) · [Before (L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L358)

```diff
-       }))
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L362-L388` → after: `L776-L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L776-L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L776-L830) · [Before (L362-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L362-L388)

```diff
-       var Hm = mm.createReader();
-       return new Promise((function(mm, Um) {
-         var dm = [];
-         ! function xm() {
-           var Am = this;
-           Hm.readEntries((function(Hm) {
-             return Dm(Am, void 0, void 0, (function() {
-               var Am, Dm, Pm;
-               return Bm(this, (function(Bm) {
-                 switch (Bm.label) {
-                   case 0:
-                     if (Hm.length) return [3, 5];
-                     Bm.label = 1;
-                   case 1:
-                     return Bm.trys.push([1, 3, , 4]), [4, Promise.all(dm)];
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

#### 25. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L390-L394` → after: `L832-L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L832-L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L832-L930) · [Before (L390-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L390-L394)

```diff
-           }), (function(mm) {
-             Um(mm)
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

#### 26. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L398-L409` → after: `L946-L952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L946-L952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L946-L952) · [Before (L398-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L398-L409)

```diff
-       return Dm(this, void 0, void 0, (function() {
-         return Bm(this, (function(Hm) {
-           return [2, new Promise((function(Hm, Um) {
-             mm.file((function(Um) {
-               var dm = hm(Um, mm.fullPath);
-               Hm(dm)
-             }), (function(mm) {
-               Um(mm)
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

#### 27. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L414-L420` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L956) · [Before (L414-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L414-L420)

```diff
-       return function(mm) {
-         if (Array.isArray(mm)) return om(mm)
-       }(mm) || function(mm) {
-         if ("undefined" !== typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
-       }(mm) || nm(mm) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return Math.round(mm * Gx)
```

#### 28. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L423-L429` → after: `L959-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L959-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L959-L968) · [Before (L423-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L423-L429)

```diff
-     function tm(mm, Hm) {
-       var Um = Object.keys(mm);
-       if (Object.getOwnPropertySymbols) {
-         var dm = Object.getOwnPropertySymbols(mm);
-         Hm && (dm = dm.filter((function(Hm) {
-           return Object.getOwnPropertyDescriptor(mm, Hm).enumerable
-         }))), Um.push.apply(Um, dm)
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

#### 29. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L434-L441` → after: `L983-L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L983-L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L983-L1032) · [Before (L434-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L434-L441)

```diff
-     function jm(mm) {
-       for (var Hm = 1; Hm < arguments.length; Hm++) {
-         var Um = null != arguments[Hm] ? arguments[Hm] : {};
-         Hm % 2 ? tm(Object(Um), !0).forEach((function(Hm) {
-           Zm(mm, Hm, Um[Hm])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Um)) : tm(Object(Um)).forEach((function(Hm) {
-           Object.defineProperty(mm, Hm, Object.getOwnPropertyDescriptor(Um, Hm))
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

#### 30. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L446-L452` → after: `L1036-L1037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1036-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1036-L1037) · [Before (L446-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L446-L452)

```diff
-     function Zm(mm, Hm, Um) {
-       return Hm in mm ? Object.defineProperty(mm, Hm, {
-         value: Um,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : mm[Hm] = Um, mm
+     function Mx(mm) {
+       return mm < 1e4 ? mm.toLocaleString() : (0, Bx.d)(mm)
```

#### 31. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L455-L478` → after: `L1042-L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1042-L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1042-L1062) · [Before (L455-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L455-L478)

```diff
-     function Cm(mm, Hm) {
-       return function(mm) {
-         if (Array.isArray(mm)) return mm
-       }(mm) || function(mm, Hm) {
-         var Um = null == mm ? null : "undefined" !== typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
-         if (null == Um) return;
-         var dm, xm, Am = [],
-           Dm = !0,
-           Bm = !1;
-         try {
-           for (Um = Um.call(mm); !(Dm = (dm = Um.next()).done) && (Am.push(dm.value), !Hm || Am.length !== Hm); Dm = !0);
-         } catch (Pm) {
-           Bm = !0, xm = Pm
-         } finally {
-           try {
-             Dm || null == Um.return || Um.return()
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

#### 32. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L482-L485` → after: `L1066-L1071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1066-L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1066-L1071) · [Before (L482-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L482-L485)

```diff
-       if (mm) {
-         if ("string" === typeof mm) return om(mm, Hm);
-         var Um = Object.prototype.toString.call(mm).slice(8, -1);
-         return "Object" === Um && mm.constructor && (Um = mm.constructor.name), "Map" === Um || "Set" === Um ? Array.from(mm) : "Arguments" === Um || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Um) ? om(mm, Hm) : void 0
+       var Qm, am;
+       switch (xm.kind) {
+         case "adjustment":
+           return null !== (Qm = xm.note) && void 0 !== Qm ? Qm : mm("creatorPayout:lineAdjustment");
+         case "superGemSale":
+           return null !== (am = xm.productName) && void 0 !== am ? am : xm.sku
```

#### 33. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L489-L492` → after: `L1118-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1118-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1118-L1124) · [Before (L489-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L489-L492)

```diff
-     function om(mm, Hm) {
-       (null == Hm || Hm > mm.length) && (Hm = mm.length);
-       for (var Um = 0, dm = new Array(Hm); Um < Hm; Um++) dm[Um] = mm[Um];
-       return dm
+     function Rx(mm) {
+       let {
+         children: xm
+       } = mm;
+       return (0, sm.jsx)(sm.Fragment, {
+         children: (0, dx.e)() && xm
+       })
```

#### 34. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L494-L516` → after: `L1126-L1194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1126-L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1126-L1194) · [Before (L494-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L494-L516)

```diff
-     var zm = "file-invalid-type",
-       Jm = "file-too-large",
-       um = "file-too-small",
-       Tm = "too-many-files",
-       em = function(mm) {
-         mm = Array.isArray(mm) && 1 === mm.length ? mm[0] : mm;
-         var Hm = Array.isArray(mm) ? "one of ".concat(mm.join(", ")) : mm;
-         return {
-           code: zm,
-           message: "File type must be ".concat(Hm)
-         }
-       },
-       Sm = function(mm) {
-         return {
-           code: Jm,
-           message: "File is larger than ".concat(mm, " ").concat(1 === mm ? "byte" : "bytes")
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

#### 35. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L519-L521` → after: `L1197-L1200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1197-L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1197-L1200) · [Before (L519-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L519-L521)

```diff
-         code: Tm,
-         message: "Too many files"
-       };
+         visible: 3,
+         fading: 1
+       },
+       gQ = 992;
```

#### 36. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L524-L525` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1203) · [Before (L524-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L524-L525)

```diff
-       var Um = "application/x-moz-file" === mm.type || (0, cm.e)(mm, Hm);
-       return [Um, Um ? null : em(Hm)]
+       return (0, cm.o)(mm, xm) || (0, cm.k)(mm, xm) && mm < gQ
```

#### 37. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L528-L536` → after: `L1241-L1339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1241-L1339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1241-L1339) · [Before (L528-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L528-L536)

```diff
-     function Em(mm, Hm, Um) {
-       if (Vm(mm.size))
-         if (Vm(Hm) && Vm(Um)) {
-           if (mm.size > Um) return [!1, Sm(Um)];
-           if (mm.size < Hm) return [!1, rm(Hm)]
-         } else {
-           if (Vm(Hm) && mm.size < Hm) return [!1, rm(Hm)];
-           if (Vm(Um) && mm.size > Um) return [!1, Sm(Um)]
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

#### 38. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L540` → after: `L1343-L1398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1343-L1398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1343-L1398) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L540)

```diff
-       return void 0 !== mm && null !== mm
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

#### 39. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L544` → after: `L1402-L1442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1402-L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1402-L1442) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L544)

```diff
-       return "function" === typeof mm.isPropagationStopped ? mm.isPropagationStopped() : "undefined" !== typeof mm.cancelBubble && mm.cancelBubble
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

#### 40. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L548-L550` → after: `L1446-L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1446-L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1446-L1492) · [Before (L548-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L548-L550)

```diff
-       return mm.dataTransfer ? Array.prototype.some.call(mm.dataTransfer.types, (function(mm) {
-         return "Files" === mm || "application/x-moz-file" === mm
-       })) : !!mm.target && !!mm.target.files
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

#### 41. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L554` → after: `L1496-L1670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1496-L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1496-L1670) · [Before (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L554)

```diff
-       mm.preventDefault()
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

#### 42. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L557-L563` → after: `L1683-L1916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1683-L1916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1683-L1916) · [Before (L557-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L557-L563)

```diff
-     function Gm() {
-       for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
-       return function(mm) {
-         for (var Um = arguments.length, dm = new Array(Um > 1 ? Um - 1 : 0), xm = 1; xm < Um; xm++) dm[xm - 1] = arguments[xm];
-         return Hm.some((function(Hm) {
-           return !Wm(mm) && Hm && Hm.apply(void 0, [mm].concat(dm)), Wm(mm)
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

#### 43. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L568` → after: `L1942-L1954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1942-L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1942-L1954) · [Before (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L568)

```diff
-       return "audio/*" === mm || "video/*" === mm || "image/*" === mm || "text/*" === mm || /\w+\/[-+.\w]+/g.test(mm)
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

#### 44. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L572` → after: `L1982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1982) · [Before (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L572)

```diff
-       return /^.*\.[\w]+$/.test(mm)
+       return mm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 45. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L580-L586` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1986) · [Before (L580-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L580-L586)

```diff
-       return function(mm) {
-         if (Array.isArray(mm)) return DH(mm)
-       }(mm) || function(mm) {
-         if ("undefined" !== typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
-       }(mm) || AH(mm) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return mm.replace(/\$/g, "\\$")
```

#### 46. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L590-L612` → after: `L1991-L1997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1991-L1997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L1991-L1997) · [Before (L590-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L590-L612)

```diff
-       return function(mm) {
-         if (Array.isArray(mm)) return mm
-       }(mm) || function(mm, Hm) {
-         var Um = null == mm ? null : "undefined" !== typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
-         if (null == Um) return;
-         var dm, xm, Am = [],
-           Dm = !0,
-           Bm = !1;
-         try {
-           for (Um = Um.call(mm); !(Dm = (dm = Um.next()).done) && (Am.push(dm.value), !Hm || Am.length !== Hm); Dm = !0);
-         } catch (Pm) {
-           Bm = !0, xm = Pm
-         } finally {
-           try {
-             Dm || null == Um.return || Um.return()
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

#### 47. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L616-L620` → after: `L2001-L2005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2001-L2005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L2001-L2005) · [Before (L616-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L616-L620)

```diff
-       if (mm) {
-         if ("string" === typeof mm) return DH(mm, Hm);
-         var Um = Object.prototype.toString.call(mm).slice(8, -1);
-         return "Object" === Um && mm.constructor && (Um = mm.constructor.name), "Map" === Um || "Set" === Um ? Array.from(mm) : "Arguments" === Um || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Um) ? DH(mm, Hm) : void 0
-       }
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm;
+       const am = [...mm.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((mm => mm.index)),
+         Xm = am.filter((mm => mm < xm)),
+         Om = am.find((mm => mm >= Qm));
+       return [0 === Xm.length ? 0 : Xm.at(-1) + 1, void 0 === Om ? mm.length : Om + 1]
```

#### 48. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L624-L626` → after: `L2009-L2010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2009-L2010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L2009-L2010) · [Before (L624-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L624-L626)

```diff
-       (null == Hm || Hm > mm.length) && (Hm = mm.length);
-       for (var Um = 0, dm = new Array(Hm); Um < Hm; Um++) dm[Um] = mm[Um];
-       return dm
+       const Qm = mm.charCodeAt(xm - 1);
+       return mm.slice(0, xm > 0 && xm < mm.length && Qm >= 55296 && Qm <= 56319 ? xm - 1 : xm)
```

#### 49. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L630-L637` → after: `L2014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L2014) · [Before (L630-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L630-L637)

```diff
-       var Um = Object.keys(mm);
-       if (Object.getOwnPropertySymbols) {
-         var dm = Object.getOwnPropertySymbols(mm);
-         Hm && (dm = dm.filter((function(Hm) {
-           return Object.getOwnPropertyDescriptor(mm, Hm).enumerable
-         }))), Um.push.apply(Um, dm)
-       }
-       return Um
+       return `${xm}${mm.replace(/\\/g,"\\\\").split(xm).join(`\\${xm}`)}${xm}`
```

#### 50. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L641-L649` → after: `L2018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L2018) · [Before (L641-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L641-L649)

```diff
-       for (var Hm = 1; Hm < arguments.length; Hm++) {
-         var Um = null != arguments[Hm] ? arguments[Hm] : {};
-         Hm % 2 ? BH(Object(Um), !0).forEach((function(Hm) {
-           LH(mm, Hm, Um[Hm])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Um)) : BH(Object(Um)).forEach((function(Hm) {
-           Object.defineProperty(mm, Hm, Object.getOwnPropertyDescriptor(Um, Hm))
-         }))
-       }
-       return mm
+       return mm.charAt(0).toUpperCase() + mm.slice(1)
```

#### 51. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L652-L658` → after: `L2021-L2022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2021-L2022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L2021-L2022) · [Before (L652-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L652-L658)

```diff
-     function LH(mm, Hm, Um) {
-       return Hm in mm ? Object.defineProperty(mm, Hm, {
-         value: Um,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : mm[Hm] = Um, mm
+     function Vm(mm) {
+       return Math.round(mm).toLocaleString("en-US")
```

#### 52. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L662-L674` → after: `L2031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L2031) · [Before (L662-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L662-L674)

```diff
-       if (null == mm) return {};
-       var Um, dm, xm = function(mm, Hm) {
-         if (null == mm) return {};
-         var Um, dm, xm = {},
-           Am = Object.keys(mm);
-         for (dm = 0; dm < Am.length; dm++) Um = Am[dm], Hm.indexOf(Um) >= 0 || (xm[Um] = mm[Um]);
-         return xm
-       }(mm, Hm);
-       if (Object.getOwnPropertySymbols) {
-         var Am = Object.getOwnPropertySymbols(mm);
-         for (dm = 0; dm < Am.length; dm++) Um = Am[dm], Hm.indexOf(Um) >= 0 || Object.prototype.propertyIsEnumerable.call(mm, Um) && (xm[Um] = mm[Um])
-       }
-       return xm
+       return Dm(mm).filter((mm => mm.length >= um && !/\d/.test(mm))).map((mm => `${mm} ${xm}`))
```

#### 53. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L753-L1076` → after: `L2034-L2035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2034-L2035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L2034-L2035) · [Before (L753-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L753-L1076)

```diff
-     function kH() {
-       var mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         Hm = PH(PH({}, bH), mm),
-         Um = Hm.accept,
-         xm = Hm.disabled,
-         Am = Hm.getFilesFromEvent,
-         Dm = Hm.maxSize,
-         Bm = Hm.minSize,
-         Pm = Hm.multiple,
-         Lm = Hm.maxFiles,
-         Fm = Hm.onDragEnter,
-         hm = Hm.onDragLeave,
-         bm = Hm.onDragOver,
-         am = Hm.onDrop,
-         km = Hm.onDropAccepted,
-         Rm = Hm.onDropRejected,
- ... (308 more removed lines; see GitHub link above)
+     function tm(mm) {
+       return mm.split(/[\s:_]+/).filter((mm => "" !== mm)).map(nm).join("[`:_\\s]+")
```

#### 54. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L1079-L1112` → after: `L2038-L2039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2038-L2039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L2038-L2039) · [Before (L1079-L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L1079-L1112)

```diff
-     function RH(mm, Hm) {
-       switch (Hm.type) {
-         case "focus":
-           return PH(PH({}, mm), {}, {
-             isFocused: !0
-           });
-         case "blur":
-           return PH(PH({}, mm), {}, {
-             isFocused: !1
-           });
-         case "openDialog":
-           return PH(PH({}, aH), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
-           return PH(PH({}, mm), {}, {
- ... (18 more removed lines; see GitHub link above)
+     function Jm(mm) {
+       return Dm(mm.split(".").pop())
```

#### 55. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L1115` → after: `L2042-L2054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2042-L2054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/155.js#L2042-L2054) · [Before (L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/155.js#L1115)

```diff
-     function lH() {}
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L5-L42` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L4-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L4-L14) · [Before (L5-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L5-L42)

```diff
-   9978: function(mm, Hm, Um) {
-     var dm;
-     ! function() {
-       var xm, Am = 1e9,
-         Dm = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         Bm = !0,
-         Pm = "[DecimalError] ",
-         Lm = Pm + "Invalid argument: ",
-         Fm = Pm + "Exponent out of range: ",
-         hm = Math.floor,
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

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L45-L196` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L27-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L27-L33) · [Before (L45-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L45-L196)

```diff
-       function pm(mm) {
-         var Hm, Um, dm, xm = mm.length - 1,
-           Am = "",
-           Dm = mm[0];
-         if (xm > 0) {
-           for (Am += Dm, Hm = 1; Hm < xm; Hm++)(Um = 7 - (dm = mm[Hm] + "").length) && (Am += cm(Um)), Am += dm;
-           (Um = 7 - (dm = (Dm = mm[Hm]) + "").length) && (Am += cm(Um))
-         } else if (0 === Dm) return "0";
-         for (; Dm % 10 === 0;) Dm /= 10;
-         return Am + Dm
-       }
-       Im.absoluteValue = Im.abs = function() {
-         var mm = new this.constructor(this);
-         return mm.s && (mm.s = 1), mm
-       }, Im.comparedTo = Im.cmp = function(mm) {
-         var Hm, Um, dm, xm, Am = this;
- ... (136 more removed lines; see GitHub link above)
+     function nm(mm, xm, Qm, am) {
+       return new(Qm || (Qm = Promise))((function(Xm, Om) {
+         function nm(mm) {
+           try {
+             Ym(am.next(mm))
+           } catch (xm) {
+             Om(xm)
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L232-L253` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L37-L41) · [Before (L232-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L232-L253)

```diff
-         function Um(mm, Hm, Um) {
-           for (var dm = 0; Um--;) mm[Um] -= dm, dm = mm[Um] < Hm[Um] ? 1 : 0, mm[Um] = dm * km + mm[Um] - Hm[Um];
-           for (; !mm[0] && mm.length > 1;) mm.shift()
-         }
-         return function(dm, xm, Am, Dm) {
-           var Bm, Lm, Fm, hm, bm, am, Rm, lm, Im, Nm, sm, pm, Mm, Km, qm, cm, Xm, tm, Zm = dm.constructor,
-             Cm = dm.s == xm.s ? 1 : -1,
-             nm = dm.d,
-             om = xm.d;
-           if (!dm.s) return new Zm(dm);
-           if (!xm.s) throw Error(Pm + "Division by zero");
-           for (Lm = dm.e - xm.e, Xm = om.length, qm = nm.length, lm = (Rm = new Zm(Cm)).d = [], Fm = 0; om[Fm] == (nm[Fm] || 0);) ++Fm;
-           if (om[Fm] > (nm[Fm] || 0) && --Lm, (pm = null == Am ? Am = Zm.precision : Dm ? Am + (Qm(dm) - Qm(xm)) + 1 : Am) < 0) return new Zm(0);
-           if (pm = pm / 7 + 2 | 0, Fm = 0, 1 == Xm)
-             for (hm = 0, om = om[0], pm++;
-               (Fm < qm || hm) && pm--; Fm++) Mm = hm * km + (nm[Fm] || 0), lm[Fm] = Mm / om | 0, hm = Mm % om | 0;
- ... (6 more removed lines; see GitHub link above)
+         function gm(mm) {
+           try {
+             Ym(am.throw(mm))
+           } catch (xm) {
+             Om(xm)
```

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L259-L272` → after: `L45-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L45-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L45-L49) · [Before (L259-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L259-L272)

```diff
-       function Km(mm, Hm) {
-         var Um, dm, Am, Dm, Pm, Lm = 0,
-           hm = 0,
-           am = mm.constructor,
-           km = am.precision;
-         if (Qm(mm) > 16) throw Error(Fm + Qm(mm));
-         if (!mm.s) return new am(xm);
-         for (null == Hm ? (Bm = !1, Pm = km) : Pm = Hm, Dm = new am(.03125); mm.abs().gte(.1);) mm = mm.times(Dm), hm += 5;
-         for (Pm += Math.log(bm(2, hm)) / Math.LN10 * 2 + 5 | 0, Um = dm = Am = new am(xm), am.precision = Pm;;) {
-           if (dm = jm(dm.times(mm), Pm), Um = Um.times(++Lm), pm((Dm = Am.plus(Mm(dm, Um, Pm))).d).slice(0, Pm) === pm(Am.d).slice(0, Pm)) {
-             for (; hm--;) Am = jm(Am.times(Am), Pm);
-             return am.precision = km, null == Hm ? (Bm = !0, jm(Am, km)) : Am
-           }
-           Am = Dm
+         function Ym(mm) {
+           var xm;
+           mm.done ? Xm(mm.value) : (xm = mm.value, xm instanceof Qm ? xm : new Qm((function(mm) {
+             mm(xm)
+           }))).then(nm, gm)
```

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L274-L279` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L51-L53) · [Before (L274-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L274-L279)

```diff
-       }
- 
-       function Qm(mm) {
-         for (var Hm = 7 * mm.e, Um = mm.d[0]; Um >= 10; Um /= 10) Hm++;
-         return Hm
-       }
+         Ym((am = am.apply(mm, xm || [])).next())
+       }))
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L281-L284` → after: `L55-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L55-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L55-L71) · [Before (L281-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L281-L284)

```diff
-       function qm(mm, Hm, Um) {
-         if (Hm > mm.LN10.sd()) throw Bm = !0, Um && (mm.precision = Um), Error(Pm + "LN10 precision limit exceeded");
-         return jm(new mm(mm.LN10), Hm)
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

#### 7. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L287-L304` → after: `L74-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L74-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L74-L126) · [Before (L287-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L287-L304)

```diff
-         for (var Hm = ""; mm--;) Hm += "0";
-         return Hm
-       }
- 
-       function Xm(mm, Hm) {
-         var Um, dm, Am, Dm, Lm, Fm, hm, bm, am, km = 1,
-           Rm = mm,
-           lm = Rm.d,
-           Im = Rm.constructor,
-           Nm = Im.precision;
-         if (Rm.s < 1) throw Error(Pm + (Rm.s ? "NaN" : "-Infinity"));
-         if (Rm.eq(xm)) return new Im(0);
-         if (null == Hm ? (Bm = !1, bm = Nm) : bm = Hm, Rm.eq(10)) return null == Hm && (Bm = !0), qm(Im, bm);
-         if (bm += 10, Im.precision = bm, dm = (Um = pm(lm)).charAt(0), Dm = Qm(Rm), !(Math.abs(Dm) < 15e14)) return hm = qm(Im, bm + 2, Nm).times(Dm + ""), Rm = Xm(new Im(dm + "." + Um.slice(1)), bm - 10).plus(hm), Im.precision = Nm, null == Hm ? (Bm = !0, jm(Rm, Nm)) : Rm;
-         for (; dm < 7 && 1 != dm || 1 == dm && Um.charAt(1) > 3;) dm = (Um = pm((Rm = Rm.times(mm)).d)).charAt(0), km++;
-         for (Dm = Qm(Rm), dm > 1 ? (Rm = new Im("0." + Um), Dm++) : Rm = new Im(dm + "." + Um.slice(1)), Fm = Lm = Rm = Mm(Rm.minus(xm), Rm.plus(xm), bm), am = jm(Rm.times(Rm), bm), Am = 3;;) {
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

#### 8. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L308-L330` → after: `L132-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L132-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L132-L142) · [Before (L308-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L308-L330)

```diff
-       function tm(mm, Hm) {
-         var Um, dm, xm;
-         for ((Um = Hm.indexOf(".")) > -1 && (Hm = Hm.replace(".", "")), (dm = Hm.search(/e/i)) > 0 ? (Um < 0 && (Um = dm), Um += +Hm.slice(dm + 1), Hm = Hm.substring(0, dm)) : Um < 0 && (Um = Hm.length), dm = 0; 48 === Hm.charCodeAt(dm);) ++dm;
-         for (xm = Hm.length; 48 === Hm.charCodeAt(xm - 1);) --xm;
-         if (Hm = Hm.slice(dm, xm)) {
-           if (xm -= dm, Um = Um - dm - 1, mm.e = hm(Um / 7), mm.d = [], dm = (Um + 1) % 7, Um < 0 && (dm += 7), dm < xm) {
-             for (dm && mm.d.push(+Hm.slice(0, dm)), xm -= 7; dm < xm;) mm.d.push(+Hm.slice(dm, dm += 7));
-             dm = 7 - (Hm = Hm.slice(dm)).length
-           } else dm -= xm;
-           for (; dm--;) Hm += "0";
-           if (mm.d.push(+Hm), Bm && (mm.e > lm || mm.e < -lm)) throw Error(Fm + Um)
-         } else mm.s = 0, mm.e = 0, mm.d = [0];
-         return mm
-       }
- 
-       function jm(mm, Hm, Um) {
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

#### 9. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L332-L345` → after: `L144-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L144-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L144-L242) · [Before (L332-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L332-L345)

```diff
-         if (void 0 !== Um && (Pm = am / (Am = bm(10, Dm - xm - 1)) % 10 | 0, Lm = Hm < 0 || void 0 !== Im[Rm + 1] || am % Am, Lm = Um < 4 ? (Pm || Lm) && (0 == Um || Um == (mm.s < 0 ? 3 : 2)) : Pm > 5 || 5 == Pm && (4 == Um || Lm || 6 == Um && (dm > 0 ? xm > 0 ? am / bm(10, Dm -  … [truncated]
-         if (0 == dm ? (Im.length = Rm, Am = 1, Rm--) : (Im.length = Rm + 1, Am = bm(10, 7 - dm), Im[Rm] = xm > 0 ? (am / bm(10, Dm - xm) % bm(10, xm) | 0) * Am : 0), Lm)
-           for (;;) {
-             if (0 == Rm) {
-               (Im[0] += Am) == km && (Im[0] = 1, ++mm.e);
-               break
-             }
-             if (Im[Rm] += Am, Im[Rm] != km) break;
-             Im[Rm--] = 0, Am = 1
-           }
-         for (dm = Im.length; 0 === Im[--dm];) Im.pop();
-         if (Bm && (mm.e > lm || mm.e < -lm)) throw Error(Fm + Qm(mm));
-         return mm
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

#### 10. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L347-L367` → after: `L244-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L244-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L244-L255) · [Before (L347-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L347-L367)

```diff
-       function Zm(mm, Hm) {
-         var Um, dm, xm, Am, Dm, Pm, Lm, Fm, hm, bm, am = mm.constructor,
-           Rm = am.precision;
-         if (!mm.s || !Hm.s) return Hm.s ? Hm.s = -Hm.s : Hm = new am(mm), Bm ? jm(Hm, Rm) : Hm;
-         if (Lm = mm.d, bm = Hm.d, dm = Hm.e, Fm = mm.e, Lm = Lm.slice(), Dm = Fm - dm) {
-           for ((hm = Dm < 0) ? (Um = Lm, Dm = -Dm, Pm = bm.length) : (Um = bm, dm = Fm, Pm = Lm.length), Dm > (xm = Math.max(Math.ceil(Rm / 7), Pm) + 2) && (Dm = xm, Um.length = 1), Um.reverse(), xm = Dm; xm--;) Um.push(0);
-           Um.reverse()
-         } else {
-           for ((hm = (xm = Lm.length) < (Pm = bm.length)) && (Pm = xm), xm = 0; xm < Pm; xm++)
-             if (Lm[xm] != bm[xm]) {
-               hm = Lm[xm] < bm[xm];
-               break
-             } Dm = 0
-         }
-         for (hm && (Um = Lm, Lm = bm, bm = Um, Hm.s = -Hm.s), Pm = Lm.length, xm = bm.length - Pm; xm > 0; --xm) Lm[Pm++] = 0;
-         for (xm = bm.length; xm > Dm;) {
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

#### 11. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L369-L371` → after: `L257-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L257-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L257-L266) · [Before (L369-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L369-L371)

```diff
-         for (; 0 === Lm[--Pm];) Lm.pop();
-         for (; 0 === Lm[0]; Lm.shift()) --dm;
-         return Lm[0] ? (Hm.d = Lm, Hm.e = dm, Bm ? jm(Hm, Rm) : Hm) : new am(0)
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

#### 12. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L374-L379` → after: `L272-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L272-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L272-L274) · [Before (L374-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L374-L379)

```diff
-       function Cm(mm, Hm, Um) {
-         var dm, xm = Qm(mm),
-           Am = pm(mm.d),
-           Dm = Am.length;
-         return Hm ? (Um && (dm = Um - Dm) > 0 ? Am = Am.charAt(0) + "." + Am.slice(1) + cm(dm) : Dm > 1 && (Am = Am.charAt(0) + "." + Am.slice(1)), Am = Am + (xm < 0 ? "e" : "e+") + xm) : xm < 0 ? (Am = "0." + cm(-xm - 1) + Am, Um && (dm = Um - Dm) > 0 && (Am += cm(dm))) : xm >=  … [truncated]
-       }
+     function Fm(mm) {
+       return "object" === typeof mm && null !== mm
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L381-L383` → after: `L276-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L276-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L276-L280) · [Before (L381-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L381-L383)

```diff
-       function nm(mm, Hm) {
-         if (mm.length > Hm) return mm.length = Hm, !0
-       }
+     function bm(mm) {
+       return Pm(mm.target.files).map((function(mm) {
+         return ym(mm)
+       }))
+     }
```

#### 14. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L385-L399` → after: `L282-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L282-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L282-L297) · [Before (L385-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L385-L399)

```diff
-       function om(mm) {
-         if (!mm || "object" !== typeof mm) throw Error(Pm + "Object expected");
-         var Hm, Um, dm, xm = ["precision", 1, Am, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-         for (Hm = 0; Hm < xm.length; Hm += 3)
-           if (void 0 !== (dm = mm[Um = xm[Hm]])) {
-             if (!(hm(dm) === dm && dm >= xm[Hm + 1] && dm <= xm[Hm + 2])) throw Error(Lm + Um + ": " + dm);
-             this[Um] = dm
-           } if (void 0 !== (dm = mm[Um = "LN10"])) {
-           if (dm != Math.LN10) throw Error(Lm + Um + ": " + dm);
-           this[Um] = new this(dm)
-         }
-         return this
-       }
-       Dm = function mm(Hm) {
-         var Um, dm, xm;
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

#### 15. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L401-L412` → after: `L299-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L299-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L299-L313) · [Before (L401-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L401-L412)

```diff
-         function Am(mm) {
-           var Hm = this;
-           if (!(Hm instanceof Am)) return new Am(mm);
-           if (Hm.constructor = Am, mm instanceof Am) return Hm.s = mm.s, Hm.e = mm.e, void(Hm.d = (mm = mm.d) ? mm.slice() : mm);
-           if ("number" === typeof mm) {
-             if (0 * mm !== 0) throw Error(Lm + mm);
-             if (mm > 0) Hm.s = 1;
-             else {
-               if (!(mm < 0)) return Hm.s = 0, Hm.e = 0, void(Hm.d = [0]);
-               mm = -mm, Hm.s = -1
-             }
-             return mm === ~~mm && mm < 1e7 ? (Hm.e = 0, void(Hm.d = [mm])) : tm(Hm, mm.toString())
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

#### 16. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L414-L435` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L315-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L315-L317) · [Before (L414-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L414-L435)

```diff
-           if ("string" !== typeof mm) throw Error(Lm + mm);
-           if (45 === mm.charCodeAt(0) ? (mm = mm.slice(1), Hm.s = -1) : Hm.s = 1, !am.test(mm)) throw Error(Lm + mm);
-           tm(Hm, mm)
-         }
-         if (Am.prototype = Im, Am.ROUND_UP = 0, Am.ROUND_DOWN = 1, Am.ROUND_CEIL = 2, Am.ROUND_FLOOR = 3, Am.ROUND_HALF_UP = 4, Am.ROUND_HALF_DOWN = 5, Am.ROUND_HALF_EVEN = 6, Am.ROUND_HALF_CEIL = 7, Am.ROUND_HALF_FLOOR = 8, Am.clone = mm, Am.config = Am.set = om, void 0 === Hm & … [truncated]
-           for (xm = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Um = 0; Um < xm.length;) Hm.hasOwnProperty(dm = xm[Um++]) || (Hm[dm] = this[dm]);
-         return Am.config(Hm), Am
-       }(Dm), Dm.default = Dm.Decimal = Dm, xm = new Dm(1), void 0 === (dm = function() {
-         return Dm
-       }.call(Hm, Um, Hm, mm)) || (mm.exports = dm)
-     }()
-   },
-   9544: (mm, Hm, Um) => {
-     var dm = Um(9055)(Um(8900), "DataView");
-     mm.exports = dm
-   },
- ... (6 more removed lines; see GitHub link above)
+         }))
+       }))
+     }
```

#### 17. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L438-L443` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L320-L322) · [Before (L438-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L438-L443)

```diff
-       var Hm = -1,
-         Um = null == mm ? 0 : mm.length;
-       for (this.clear(); ++Hm < Um;) {
-         var dm = mm[Hm];
-         this.set(dm[0], dm[1])
-       }
+       return mm.filter((function(mm) {
+         return -1 === em.indexOf(mm.name)
+       }))
```

#### 18. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L455-L457` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L326-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L326-L327) · [Before (L455-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L455-L457)

```diff
-       var Hm = -1,
-         Um = null == mm ? 0 : mm.length;
-       for (this.clear(); ++Hm < Um;) {
+       if (null === mm) return [];
+       for (var xm = [], Qm = 0; Qm < mm.length; Qm++) {
```

#### 19. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L459` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L329) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L459)

```diff
-         this.set(dm[0], dm[1])
+         xm.push(am)
```

#### 20. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L476-L481` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L335-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L335-L337) · [Before (L476-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L476-L481)

```diff
-       var Hm = -1,
-         Um = null == mm ? 0 : mm.length;
-       for (this.clear(); ++Hm < Um;) {
-         var dm = mm[Hm];
-         this.set(dm[0], dm[1])
-       }
+       if ("function" !== typeof mm.webkitGetAsEntry) return Am(mm);
+       var xm = mm.webkitGetAsEntry();
+       return xm && xm.isDirectory ? km(xm) : Am(mm)
```

#### 21. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L499-L501` → after: `L341-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L341-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L341-L343) · [Before (L499-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L499-L501)

```diff
-       var Hm = -1,
-         Um = null == mm ? 0 : mm.length;
-       for (this.__data__ = new dm; ++Hm < Um;) this.add(mm[Hm])
+       return mm.reduce((function(mm, xm) {
+         return cm(cm([], Ym(mm), !1), Ym(Array.isArray(xm) ? Jm(xm) : [xm]), !1)
+       }), [])
```

#### 22. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L514-L550` → after: `L347-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L347-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L347-L350) · [Before (L514-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L514-L550)

```diff
-       var Hm = this.__data__ = new dm(mm);
-       this.size = Hm.size
-     }
-     Lm.prototype.clear = xm, Lm.prototype.delete = Am, Lm.prototype.get = Dm, Lm.prototype.has = Bm, Lm.prototype.set = Pm, mm.exports = Lm
-   },
-   8934: (mm, Hm, Um) => {
-     var dm = Um(8900).Symbol;
-     mm.exports = dm
-   },
-   9426: (mm, Hm, Um) => {
-     var dm = Um(8900).Uint8Array;
-     mm.exports = dm
-   },
-   9567: (mm, Hm, Um) => {
-     var dm = Um(9055)(Um(8900), "WeakMap");
-     mm.exports = dm
- ... (21 more removed lines; see GitHub link above)
+       var xm = mm.getAsFile();
+       if (!xm) return Promise.reject("".concat(mm, " is not a File"));
+       var Qm = ym(xm);
+       return Promise.resolve(Qm)
```

#### 23. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L552-L559` → after: `L352-L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L352-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L352-L358) · [Before (L552-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L552-L559)

```diff
-   },
-   9464: mm => {
-     mm.exports = function(mm, Hm) {
-       for (var Um = -1, dm = null == mm ? 0 : mm.length, xm = 0, Am = []; ++Um < dm;) {
-         var Dm = mm[Um];
-         Hm(Dm, Um, mm) && (Am[xm++] = Dm)
-       }
-       return Am
+ 
+     function Zm(mm) {
+       return nm(this, void 0, void 0, (function() {
+         return gm(this, (function(xm) {
+           return [2, mm.isDirectory ? km(mm) : om(mm)]
+         }))
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L561-L565` → after: `L360-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L360-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L360-L394) · [Before (L561-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L561-L565)

```diff
-   },
-   9778: (mm, Hm, Um) => {
-     var dm = Um(9782);
-     mm.exports = function(mm, Hm) {
-       return !!(null == mm ? 0 : mm.length) && dm(mm, Hm, 0) > -1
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

#### 25. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L567-L572` → after: `L396-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L396-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L396-L409) · [Before (L567-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L567-L572)

```diff
-   },
-   9806: mm => {
-     mm.exports = function(mm, Hm, Um) {
-       for (var dm = -1, xm = null == mm ? 0 : mm.length; ++dm < xm;)
-         if (Um(Hm, mm[dm])) return !0;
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

#### 26. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L574-L592` → after: `L411-L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L411-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L411-L420) · [Before (L574-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L574-L592)

```diff
-   },
-   9473: (mm, Hm, Um) => {
-     var dm = Um(9478),
-       xm = Um(9323),
-       Am = Um(8967),
-       Dm = Um(9484),
-       Bm = Um(9295),
-       Pm = Um(9495),
-       Lm = Object.prototype.hasOwnProperty;
-     mm.exports = function(mm, Hm) {
-       var Um = Am(mm),
-         Fm = !Um && xm(mm),
-         hm = !Um && !Fm && Dm(mm),
-         bm = !Um && !Fm && !hm && Pm(mm),
-         am = Um || Fm || hm || bm,
-         km = am ? dm(mm.length, String) : [],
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

#### 27. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L594-L597` → after: `L422-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L422-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L422-L430) · [Before (L594-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L594-L597)

```diff
-   },
-   9204: mm => {
-     mm.exports = function(mm, Hm) {
-       for (var Um = -1, dm = null == mm ? 0 : mm.length, xm = Array(dm); ++Um < dm;) xm[Um] = Hm(mm[Um], Um, mm);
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

#### 28. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L600-L603` → after: `L433-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L433-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L433-L442) · [Before (L600-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L600-L603)

```diff
-   },
-   9318: mm => {
-     mm.exports = function(mm, Hm) {
-       for (var Um = -1, dm = Hm.length, xm = mm.length; ++Um < dm;) mm[xm + Um] = Hm[Um];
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

#### 29. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L606-L632` → after: `L445-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L445-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L445-L447) · [Before (L606-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L606-L632)

```diff
-   },
-   9408: mm => {
-     mm.exports = function(mm, Hm) {
-       for (var Um = -1, dm = null == mm ? 0 : mm.length; ++Um < dm;)
-         if (Hm(mm[Um], Um, mm)) return !0;
-       return !1
-     }
-   },
-   9875: mm => {
-     mm.exports = function(mm) {
-       return mm.split("")
-     }
-   },
-   9120: (mm, Hm, Um) => {
-     var dm = Um(9124);
-     mm.exports = function(mm, Hm) {
- ... (11 more removed lines; see GitHub link above)
+ 
+     function sm(mm, xm, Qm) {
+       return xm in mm ? Object.defineProperty(mm, xm, {
```

#### 30. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L635` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L452) · [Before (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L635)

```diff
-       }) : mm[Hm] = Um
+       }) : mm[xm] = Qm, mm
```

#### 31. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L637-L649` → after: `L454-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L454-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L454-L478) · [Before (L637-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L637-L649)

```diff
-   },
-   9637: (mm, Hm, Um) => {
-     var dm = Um(9642),
-       xm = Um(9659)(dm);
-     mm.exports = xm
-   },
-   10033: (mm, Hm, Um) => {
-     var dm = Um(9637);
-     mm.exports = function(mm, Hm) {
-       var Um = !0;
-       return dm(mm, (function(mm, dm, xm) {
-         return Um = !!Hm(mm, dm, xm)
-       })), Um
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

#### 32. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L651-L659` → after: `L480-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L480-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L480-L485) · [Before (L651-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L651-L659)

```diff
-   },
-   9940: (mm, Hm, Um) => {
-     var dm = Um(8925);
-     mm.exports = function(mm, Hm, Um) {
-       for (var xm = -1, Am = mm.length; ++xm < Am;) {
-         var Dm = mm[xm],
-           Bm = Hm(Dm);
-         if (null != Bm && (void 0 === Pm ? Bm === Bm && !dm(Bm) : Um(Bm, Pm))) var Pm = Bm,
-           Lm = Dm
+ 
+     function fm(mm, xm) {
+       if (mm) {
+         if ("string" === typeof mm) return hm(mm, xm);
+         var Qm = Object.prototype.toString.call(mm).slice(8, -1);
+         return "Object" === Qm && mm.constructor && (Qm = mm.constructor.name), "Map" === Qm || "Set" === Qm ? Array.from(mm) : "Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm) ? hm(mm, xm) : void 0
```

#### 33. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L663-L19343` → after: `L494-L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L494-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L494-L497) · [Before (L663-L19343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L663-L19343)

```diff
-   },
-   9791: mm => {
-     mm.exports = function(mm, Hm, Um, dm) {
-       for (var xm = mm.length, Am = Um + (dm ? 1 : -1); dm ? Am-- : ++Am < xm;)
-         if (Hm(mm[Am], Am, mm)) return Am;
-       return -1
-     }
-   },
-   9316: (mm, Hm, Um) => {
-     var dm = Um(9318),
-       xm = Um(9320);
-     mm.exports = function mm(Hm, Um, Am, Dm, Bm) {
-       var Pm = -1,
-         Lm = Hm.length;
-       for (Am || (Am = xm), Bm || (Bm = []); ++Pm < Lm;) {
-         var Fm = Hm[Pm];
- ... (18665 more removed lines; see GitHub link above)
+     var Um = "file-invalid-type",
+       Nm = "file-too-large",
+       wm = "file-too-small",
+       Im = "too-many-files",
```

#### 34. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19346-L19347` → after: `L502-L503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L502-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L502-L503) · [Before (L19346-L19347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L19346-L19347)

```diff
-           top: mm.top + window.scrollY - document.documentElement.clientTop,
-           left: mm.left + window.scrollX - document.documentElement.clientLeft
+           code: Um,
+           message: "File type must be ".concat(xm)
```

#### 35. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19438-L19441` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L508-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L508-L509) · [Before (L19438-L19441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L19438-L19441)

```diff
-           xmin: Dm,
-           xmax: Bm,
-           a: hm,
-           b: (dm - hm * Um) / Hm
+           code: Nm,
+           message: "File is larger than ".concat(mm, " ").concat(1 === mm ? "byte" : "bytes")
```

#### 36. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19551-L19552` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L514-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L514-L515) · [Before (L19551-L19552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L19551-L19552)

```diff
-           x: mm + Math.cos(-Bm * dm) * Um,
-           y: Hm + Math.sin(-Bm * dm) * Um
+           code: wm,
+           message: "File is smaller than ".concat(mm, " ").concat(1 === mm ? "byte" : "bytes")
```

#### 37. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19555-L19715` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L518-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L518-L520) · [Before (L19555-L19715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L19555-L19715)

```diff
-       Fm = function(mm, Hm) {
-         var Um = mm.x,
-           dm = mm.y,
-           xm = Hm.cx,
-           Am = Hm.cy,
-           Dm = function(mm, Hm) {
-             var Um = mm.x,
-               dm = mm.y,
-               xm = Hm.x,
-               Am = Hm.y;
-             return Math.sqrt(Math.pow(Um - xm, 2) + Math.pow(dm - Am, 2))
-           }({
-             x: Um,
-             y: dm
-           }, {
-             x: xm,
- ... (145 more removed lines; see GitHub link above)
+       lm = {
+         code: Im,
+         message: "Too many files"
```

#### 38. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19718-L19932` → after: `L523-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L523-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L523-L526) · [Before (L19718-L19932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L19718-L19932)

```diff
-     function tm(mm, Hm) {
-       var Um = [],
-         dm = [];
-       return dm = Array.isArray(Hm) ? Hm.map((function(mm) {
-         return Qm(mm)
-       })) : [Qm(Hm)], Xm(mm).forEach((function(mm) {
-         var Hm = xm()(mm, "type.displayName") || xm()(mm, "type.name"); - 1 !== dm.indexOf(Hm) && Um.push(mm)
-       })), Um
-     }
- 
-     function jm(mm, Hm) {
-       var Um = tm(mm, Hm);
-       return Um && Um[0]
-     }
-     var Zm = function(mm) {
-         if (!mm || !mm.props) return !1;
- ... (199 more removed lines; see GitHub link above)
+     function Mm(mm, xm) {
+       var Qm = "application/x-moz-file" === mm.type || (0, Sm.c)(mm, xm);
+       return [Qm, Qm ? null : Em(xm)]
+     }
```

#### 39. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19935` → after: `L529-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L529-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L529-L536) · [Before (L19935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L19935)

```diff
-       return !0 === Hm ? xm()(mm, Um) : Dm()(Hm) ? xm()(mm, Hm) : mm
+       if (Wm(mm.size))
+         if (Wm(xm) && Wm(Qm)) {
+           if (mm.size > Qm) return [!1, Bm(Qm)];
+           if (mm.size < xm) return [!1, pm(xm)]
+         } else {
+           if (Wm(xm) && mm.size < xm) return [!1, pm(xm)];
+           if (Wm(Qm) && mm.size > Qm) return [!1, Bm(Qm)]
+         } return [!0, null]
```

#### 40. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19951-L19955` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L540) · [Before (L19951-L19955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L19951-L19955)

```diff
-       return Dm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
-         return typeof mm
-       } : function(mm) {
-         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
-       }, Dm(mm)
+       return void 0 !== mm && null !== mm
```

#### 41. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20006-L20036` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L544) · [Before (L20006-L20036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20006-L20036)

```diff
-       if ("object" === typeof mm && null !== mm) {
-         var Hm = mm.$$typeof;
-         switch (Hm) {
-           case dm:
-             switch (mm = mm.type) {
-               case Am:
-               case Bm:
-               case Dm:
-               case bm:
-               case am:
-                 return mm;
-               default:
-                 switch (mm = mm && mm.$$typeof) {
-                   case Fm:
-                   case Lm:
-                   case hm:
- ... (15 more removed lines; see GitHub link above)
+       return "function" === typeof mm.isPropagationStopped ? mm.isPropagationStopped() : "undefined" !== typeof mm.cancelBubble && mm.cancelBubble
```

#### 42. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20038-L20042` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L546) · [Before (L20038-L20042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20038-L20042)

```diff
-   },
-   9227: (mm, Hm, Um) => {
-     mm.exports = Um(9234)
-   },
-   8870: (mm, Hm, Um) => {
+ 
```

#### 43. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20044-L20052` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L548-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L548-L550) · [Before (L20044-L20052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20044-L20052)

```diff
-       var Hm, Um, xm = "";
-       if ("string" == typeof mm || "number" == typeof mm) xm += mm;
-       else if ("object" == typeof mm)
-         if (Array.isArray(mm)) {
-           var Am = mm.length;
-           for (Hm = 0; Hm < Am; Hm++) mm[Hm] && (Um = dm(mm[Hm])) && (xm && (xm += " "), xm += Um)
-         } else
-           for (Um in mm) mm[Um] && (xm && (xm += " "), xm += Um);
-       return xm
+       return mm.dataTransfer ? Array.prototype.some.call(mm.dataTransfer.types, (function(mm) {
+         return "Files" === mm || "application/x-moz-file" === mm
+       })) : !!mm.target && !!mm.target.files
```

#### 44. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20054-L20059` → after: `L552-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L552-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L552-L554) · [Before (L20054-L20059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20054-L20059)

```diff
-     Um.d(Hm, {
-       b: () => xm
-     });
-     const xm = function() {
-       for (var mm, Hm, Um = 0, xm = "", Am = arguments.length; Um < Am; Um++)(mm = arguments[Um]) && (Hm = dm(mm)) && (xm && (xm += " "), xm += Hm);
-       return xm
+ 
+     function zm(mm) {
+       mm.preventDefault()
```

#### 45. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20071-L20094` → after: `L558-L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L558-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L558-L563) · [Before (L20071-L20094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20071-L20094)

```diff
-       var mm, Hm, Um = (0, xm.b)().unknown(void 0),
-         Dm = Um.domain,
-         Bm = Um.range,
-         Pm = 0,
-         Lm = 1,
-         Fm = !1,
-         hm = 0,
-         bm = 0,
-         am = .5;
- 
-       function km() {
-         var Um = Dm().length,
-           dm = Lm < Pm,
-           xm = dm ? Lm : Pm,
-           Am = dm ? Pm : Lm;
-         mm = (Am - xm) / Math.max(1, Um - hm + 2 * bm), Fm && (mm = Math.floor(mm)), xm += (Am - xm - mm * (Um - hm)) * am, Hm = mm * (1 - hm), Fm && (xm = Math.round(xm), Hm = Math.round(Hm));
- ... (8 more removed lines; see GitHub link above)
+       for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+       return function(mm) {
+         for (var Qm = arguments.length, am = new Array(Qm > 1 ? Qm - 1 : 0), Xm = 1; Xm < Qm; Xm++) am[Xm - 1] = arguments[Xm];
+         return xm.some((function(xm) {
+           return !jm(mm) && xm && xm.apply(void 0, [mm].concat(am)), jm(mm)
+         }))
```

#### 46. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20122-L20125` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L568) · [Before (L20122-L20125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20122-L20125)

```diff
-       var Hm = mm.copy;
-       return mm.padding = mm.paddingOuter, delete mm.paddingInner, delete mm.paddingOuter, mm.copy = function() {
-         return Dm(Hm())
-       }, mm
+       return "audio/*" === mm || "video/*" === mm || "image/*" === mm || "text/*" === mm || /\w+\/[-+.\w]+/g.test(mm)
```

#### 47. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20128-L20129` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L571-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L571-L572) · [Before (L20128-L20129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20128-L20129)

```diff
-     function Bm() {
-       return Dm(Am.apply(null, arguments).paddingInner(1))
+     function Rm(mm) {
+       return /^.*\.[\w]+$/.test(mm)
```

#### 48. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20131-L20143` → after: `L574-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L574-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L574-L586) · [Before (L20131-L20143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20131-L20143)

```diff
-   },
-   9921: (mm, Hm, Um) => {
-     function dm(mm, Hm) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(mm);
-           break;
-         default:
-           this.range(Hm).domain(mm)
-       }
-       return this
+     var Hm = ["children"],
+       mx = ["open"],
+       xx = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       Qx = ["refKey", "onChange", "onClick"];
+ 
+     function ax(mm) {
+       return function(mm) {
+         if (Array.isArray(mm)) return nx(mm)
+       }(mm) || function(mm) {
+         if ("undefined" !== typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
+       }(mm) || Ox(mm) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 49. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20147-L20192` → after: `L590-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L590-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L590-L612) · [Before (L20147-L20192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20147-L20192)

```diff
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof mm ? this.interpolator(mm) : this.range(mm);
-           break;
-         default:
-           this.domain(mm), "function" === typeof Hm ? this.interpolator(Hm) : this.range(Hm)
-       }
-       return this
-     }
-     Um.d(Hm, {
-       d: () => xm,
-       g: () => dm
-     })
-   },
- ... (30 more removed lines; see GitHub link above)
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
+             nm || null == Qm.return || Qm.return()
+           } finally {
+ ... (7 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20197-L20202` → after: `L616-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L616-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L616-L620) · [Before (L20197-L20202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20197-L20202)

```diff
-       let {
-         _intern: Um,
-         _key: dm
-       } = mm;
-       const xm = dm(Hm);
-       return Um.has(xm) ? Um.get(xm) : Hm
+       if (mm) {
+         if ("string" === typeof mm) return nx(mm, xm);
+         var Qm = Object.prototype.toString.call(mm).slice(8, -1);
+         return "Object" === Qm && mm.constructor && (Qm = mm.constructor.name), "Map" === Qm || "Set" === Qm ? Array.from(mm) : "Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm) ? nx(mm, xm) : void 0
+       }
```

#### 51. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20206-L20211` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L624-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L624-L626) · [Before (L20206-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20206-L20211)

```diff
-       let {
-         _intern: Um,
-         _key: dm
-       } = mm;
-       const xm = dm(Hm);
-       return Um.has(xm) ? Um.get(xm) : (Um.set(xm, Hm), Hm)
+       (null == xm || xm > mm.length) && (xm = mm.length);
+       for (var Qm = 0, am = new Array(xm); Qm < xm; Qm++) am[Qm] = mm[Qm];
+       return am
```

#### 52. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20215-L20220` → after: `L630-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L630-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L630-L637) · [Before (L20215-L20220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20215-L20220)

```diff
-       let {
-         _intern: Um,
-         _key: dm
-       } = mm;
-       const xm = dm(Hm);
-       return Um.has(xm) && (Hm = Um.get(xm), Um.delete(xm)), Hm
+       var Qm = Object.keys(mm);
+       if (Object.getOwnPropertySymbols) {
+         var am = Object.getOwnPropertySymbols(mm);
+         xm && (am = am.filter((function(xm) {
+           return Object.getOwnPropertyDescriptor(mm, xm).enumerable
+         }))), Qm.push.apply(Qm, am)
+       }
+       return Qm
```

#### 53. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20224-L20241` → after: `L641-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L641-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L641-L647) · [Before (L20224-L20241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20224-L20241)

```diff
-       return null !== mm && "object" === typeof mm ? mm.valueOf() : mm
-     }
-     var Pm = Um(9921);
-     const Lm = Symbol("implicit");
- 
-     function Fm() {
-       var mm = new dm,
-         Hm = [],
-         Um = [],
-         xm = Lm;
- 
-       function Am(dm) {
-         let Am = mm.get(dm);
-         if (void 0 === Am) {
-           if (xm !== Lm) return xm;
-           mm.set(dm, Am = Hm.push(dm) - 1)
- ... (2 more removed lines; see GitHub link above)
+       for (var xm = 1; xm < arguments.length; xm++) {
+         var Qm = null != arguments[xm] ? arguments[xm] : {};
+         xm % 2 ? gx(Object(Qm), !0).forEach((function(xm) {
+           vx(mm, xm, Qm[xm])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : gx(Object(Qm)).forEach((function(xm) {
+           Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
+         }))
```

#### 54. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20243-L20254` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L649) · [Before (L20243-L20254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20243-L20254)

```diff
-       return Am.domain = function(Um) {
-         if (!arguments.length) return Hm.slice();
-         Hm = [], mm = new dm;
-         for (const dm of Um) mm.has(dm) || mm.set(dm, Hm.push(dm) - 1);
-         return Am
-       }, Am.range = function(mm) {
-         return arguments.length ? (Um = Array.from(mm), Am) : Um.slice()
-       }, Am.unknown = function(mm) {
-         return arguments.length ? (xm = mm, Am) : xm
-       }, Am.copy = function() {
-         return Fm(Hm, Um).unknown(xm)
-       }, Pm.g.apply(Am, arguments), Am
+       return mm
```

#### 55. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20263-L20264` → after: `L652-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L652-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L652-L658) · [Before (L20263-L20264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20263-L20264)

```diff
-     function dm(mm) {
-       return "object" === typeof mm && "length" in mm ? mm : Array.from(mm)
+     function vx(mm, xm, Qm) {
+       return xm in mm ? Object.defineProperty(mm, xm, {
+         value: Qm,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : mm[xm] = Qm, mm
```

#### 56. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20266-L20269` → after: `L660-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L660-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L660-L667) · [Before (L20266-L20269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20266-L20269)

```diff
-   },
-   9884: (mm, Hm, Um) => {
-     function dm(mm) {
-       return function() {
+ 
+     function cx(mm, xm) {
+       if (null == mm) return {};
+       var Qm, am, Xm = function(mm, xm) {
+         if (null == mm) return {};
+         var Qm, am, Xm = {},
+           Om = Object.keys(mm);
+         for (am = 0; am < Om.length; am++) Qm = Om[am], xm.indexOf(Qm) >= 0 || (Xm[Qm] = mm[Qm]);
```
