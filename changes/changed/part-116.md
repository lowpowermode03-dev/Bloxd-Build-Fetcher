# Changed — Bundle Modifications Report (Part 116 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `116 / 182` (**259** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 115](part-115.md) · [Part 117 →](part-117.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/364.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/364.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582)

#### 68. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1384-L1389` → after: `L1504-L1511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1504-L1511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1504-L1511) · [Before (L1384-L1389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1384-L1389)

```diff
-       let xh = Qb(hh, bh.length ? bh[0] : {}, hh.doc.length);
-       bh.length && !1 === bh[0].filter && (Bh = !1);
-       for (let kh = 1; kh < bh.length; kh++) {
-         !1 === bh[kh].filter && (Bh = !1);
-         let Vh = !!bh[kh].sequential;
-         xh = Yb(xh, Qb(hh, bh[kh], Vh ? xh.changes.newLength : hh.doc.length), Vh)
+       return () => {
+         let am = [...xm.languageService.getSemanticDiagnostics(Qm), ...xm.languageService.getSyntacticDiagnostics(Qm)];
+         return am = am.filter((mm => !(0, Sm.F)(mm.start) && !(0, Sm.F)(mm.length) && !WQ.has(mm.code))), mm || (am = am.filter((mm => !jQ.has(mm.code)))), am.map((mm => ({
+           from: mm.start,
+           to: mm.start + mm.length,
+           message: "string" === typeof mm.messageText ? mm.messageText : mm.messageText.messageText,
+           severity: qQ.has(mm.code) ? "warning" : "error"
+         })))
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1446-L1635` → after: `L1517-L1529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1517-L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1517-L1529) · [Before (L1446-L1635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1446-L1635)

```diff
-         if (!/\S/.test(bh)) return Ib.Space;
-         if (function(hh) {
-             if (Sb) return Sb.test(hh);
-             for (let bh = 0; bh < hh.length; bh++) {
-               let Bh = hh[bh];
-               if (/\w/.test(Bh) || Bh > "\x80" && (Bh.toUpperCase() != Bh.toLowerCase() || Jb.test(Bh))) return !0
-             }
-             return !1
-           }(bh)) return Ib.Word;
-         for (let Bh = 0; Bh < hh.length; Bh++)
-           if (bh.indexOf(hh[Bh]) > -1) return Ib.Word;
-         return Ib.Other
-       }
-     }
-     class Nb {
-       constructor(hh, bh, Bh, xh, Vh, kh) {
- ... (174 more removed lines; see GitHub link above)
+         const Qm = document.createElement("div");
+         Qm.className = "CodeEditorTooltip";
+         let am = !1;
+         return queueMicrotask((() => {
+           am || (gm.render((0, EQ.jsx)(em.b, {
+             text: mm
+           }), Qm), xm.requestMeasure())
+         })), {
+           dom: Qm,
+           destroy() {
+             am = !0, queueMicrotask((() => {
+               gm.unmountComponentAtNode(Qm)
+             }))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1660-L1669` → after: `L1535-L1554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1535-L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1535-L1554) · [Before (L1660-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1660-L1669)

```diff
-     function sb(hh, bh) {
-       return hh == bh || hh.constructor == bh.constructor && hh.eq(bh)
-     }
-     Fb.prototype.startSide = Fb.prototype.endSide = 0, Fb.prototype.point = !1, Fb.prototype.mapMode = Jh.TrackDel;
-     class qb {
-       constructor(hh, bh, Bh) {
-         this.from = hh, this.to = bh, this.value = Bh
-       }
-       static create(hh, bh, Bh) {
-         return new qb(hh, bh, Bh)
+     function ma(mm, xm, Qm) {
+       return am => {
+         var Xm;
+         if (!xm) return [];
+         const Om = null === (Xm = am.selection.iy[0]) || void 0 === Xm ? void 0 : Xm.head;
+         if (void 0 === Om) return [];
+         const nm = mm.languageService.getSignatureHelpItems(Qm, Om, {});
+         if (!nm || !nm.items.length) return [];
+         const gm = nm.applicableSpan.start - nm.items[0].prefixDisplayParts.map((mm => mm.text)).join("").length,
+           Ym = nm.applicableSpan.start,
+           cm = am.doc.lineAt(Om),
+           Km = cm.from,
+           ym = Math.min(cm.to, Om);
+         let em, Fm;
+         return gm < Km ? (em = Km, Fm = ym) : (em = gm, Fm = Ym), [{
+           pos: em,
+ ... (4 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1674-L1717` → after: `L1559-L1596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1559-L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1559-L1596) · [Before (L1674-L1717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1674-L1717)

```diff
-       return hh.from - bh.from || hh.value.startSide - bh.value.startSide
-     }
-     class cb {
-       constructor(hh, bh, Bh, xh) {
-         this.from = hh, this.to = bh, this.value = Bh, this.maxPoint = xh
-       }
-       get length() {
-         return this.to[this.to.length - 1]
-       }
-       findIndex(hh, bh, Bh) {
-         let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Vh = Bh ? this.to : this.from;
-         for (let kh = xh, Oh = Vh.length;;) {
-           if (kh == Oh) return kh;
-           let xh = kh + Oh >> 1,
-             vh = Vh[xh] - hh || (Bh ? this.value[xh].endSide : this.value[xh].startSide) - bh;
- ... (28 more removed lines; see GitHub link above)
+       return (Qm, am, Xm) => {
+         const Om = mm.languageService.getQuickInfoAtPosition(xm, am);
+         if (!Om) return [];
+         const nm = Om.textSpan.start,
+           gm = Om.textSpan.start + Om.textSpan.length;
+         if (am < nm || am >= gm) return [];
+         if (Om.kind === Vm().ScriptElementKind.memberFunctionElement || Om.kind === Vm().ScriptElementKind.variableElement && "declare" === Om.kindModifiers) {
+           const mm = Om.displayParts.findIndex((mm => "space" === mm.kind)); - 1 !== mm && (Om.displayParts = Om.displayParts.slice(mm));
+           const xm = {
+               prefixDisplayParts: [],
+               parameters: [],
+               suffixDisplayParts: [],
+               documentation: []
+             },
+             Qm = Om.displayParts.findIndex((mm => "punctuation" === mm.kind && "(" === mm.text)); - 1 !== Qm && (xm.prefixDisplayParts = Om.displayParts.slice(0, Qm + 1), Om.displayParts = Om.displayParts.slice(Qm + 1));
+           const am = Om.displayParts.findLastIndex((mm => "punctuation" === mm.kind && ")" === mm.text)); - 1 !== am && (xm.suffixDisplayParts = Om.displayParts.slice(am), Om.displayParts = Om.displayParts.slice(0, am));
+ ... (22 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1719-L1781` → after: `L1598-L1602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1598-L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1598-L1602) · [Before (L1719-L1781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1719-L1781)

```diff
-       }
-     }
-     class Db {
-       constructor(hh, bh, Bh, xh) {
-         this.chunkPos = hh, this.chunk = bh, this.nextLayer = Bh, this.maxPoint = xh
-       }
-       static create(hh, bh, Bh, xh) {
-         return new Db(hh, bh, Bh, xh)
-       }
-       get length() {
-         let hh = this.chunk.length - 1;
-         return hh < 0 ? 0 : Math.max(this.chunkEnd(hh), this.nextLayer.length)
-       }
-       get size() {
-         if (this.isEmpty) return 0;
-         let hh = this.nextLayer.size;
- ... (47 more removed lines; see GitHub link above)
+         const Ym = [];
+         for (const mm of Om.displayParts) Ym.push({
+           str: mm.text,
+           style: {
+             color: lQ.text
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1784-L2003` → after: `L1614-L1619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1614-L1619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1614-L1619) · [Before (L1784-L2003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1784-L2003)

```diff
-         let Vh = this.nextLayer.map(hh);
-         return 0 == bh.length ? Vh : new Db(Bh, bh, Vh || Db.empty, xh)
-       }
-       between(hh, bh, Bh) {
-         if (!this.isEmpty) {
-           for (let xh = 0; xh < this.chunk.length; xh++) {
-             let Vh = this.chunkPos[xh],
-               kh = this.chunk[xh];
-             if (bh >= Vh && hh <= Vh + kh.length && !1 === kh.between(Vh, hh - Vh, bh - Vh, Bh)) return
-           }
-           this.nextLayer.between(hh, bh, Bh)
-         }
-       }
-       iter() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return yb.from([this]).goto(hh)
- ... (204 more removed lines; see GitHub link above)
+         return [{
+           pos: nm,
+           end: gm,
+           above: !0,
+           create: HQ(Ym)
+         }]
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L2007-L2051` → after: `L1649-L1710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1649-L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1649-L1710) · [Before (L2007-L2051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L2007-L2051)

```diff
-     function Pb(hh, bh) {
-       for (let Bh = hh[bh];;) {
-         let xh = 1 + (bh << 1);
-         if (xh >= hh.length) break;
-         let Vh = hh[xh];
-         if (xh + 1 < hh.length && Vh.compare(hh[xh + 1]) >= 0 && (Vh = hh[xh + 1], xh++), Bh.compare(Vh) < 0) break;
-         hh[xh] = Bh, hh[bh] = Vh, bh = xh
-       }
-     }
-     class rb {
-       constructor(hh, bh, Bh) {
-         this.minPoint = Bh, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = yb.from(hh, bh, Bh)
-       }
-       goto(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
-         return this.cursor.goto(hh, bh), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = hh, this.endSide = bh, this.openStart = -1, this.next(), this
- ... (29 more removed lines; see GitHub link above)
+     function Oa(mm) {
+       let {
+         isLobbyCode: xm,
+         code: Qm,
+         onChange: gm,
+         canEditCode: em,
+         setTemporaryMessage: bm,
+         onEscape: Sm,
+         showTooltips: qm,
+         lightMode: zm,
+         collabState: Cm,
+         onRemoteDocChange: Rm,
+         files: Hm,
+         activePath: mx,
+         pluginName: Qx,
+         pluginFile: ax,
+ ... (46 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L2053-L2057` → after: `L1712-L1719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1712-L1719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1712-L1719) · [Before (L2053-L2057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L2053-L2057)

```diff
-             this.removeActive(xh), Bh && Mb(Bh, xh)
-           } else {
-             if (!this.cursor.value) {
-               this.to = this.endSide = 1e9;
-               break
+           }, Om = new Map, nm = [];
+           if (mm) {
+             const mm = null !== xm && void 0 !== xm ? xm : {
+               [Jm.e]: Qm || "\n"
+             };
+             for (const [xm, Qm] of Object.entries(mm)) {
+               const mm = LQ(xm);
+               Om.set(mm, Qm || "\n"), nm.push(mm)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L2059-L2070` → after: `L1721-L1752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1721-L1752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1721-L1752) · [Before (L2059-L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L2059-L2070)

```diff
-             if (this.cursor.from > hh) {
-               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
-               break
-             } {
-               let hh = this.cursor.value;
-               if (hh.point) {
-                 if (!(bh && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
-                   this.point = hh, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = hh.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
-                   break
-                 }
-                 this.cursor.next()
-               } else this.addActive(Bh), this.cursor.next()
+             const Xm = LQ(null !== am && void 0 !== am ? am : Jm.e);
+             Om.has(Xm) ? Om.set(Xm, Qm || "\n") : (Om.set(Xm, Qm || "\n"), nm.push(Xm)), Om.set("/node_modules/@bloxd/index.d.ts", Km.default), nm.push("/node_modules/@bloxd/index.d.ts");
+             for (const xm of Object.values(tm.e)) {
+               Om.set(xm.typesVfsPath, xm.types), nm.push(xm.typesVfsPath);
+               for (const [mm, Qm] of Object.entries(xm.files)) {
+                 const am = `/plugin-preview/${xm.name}/${mm}`;
+                 Om.set(am, Qm || "\n"), nm.push(am)
+               }
+             }
+           } else Om.set(zQ, Qm || "\n"), nm.push(zQ);
+           Om.set("/globals.d.ts", mm ? cm.e : Ym.b), Om.set("/lib.d.ts", ym.c), nm.push("/globals.d.ts", "/lib.d.ts");
+           const gm = Fm.e(Om),
+             em = Fm.g(gm, nm, Vm(), Xm);
+           ex({
+             ey: em,
+             fsMap: Om
+ ... (16 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L2073-L2085` → after: `L1781-L1792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1781-L1792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1781-L1792) · [Before (L2073-L2085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L2073-L2085)

```diff
-         }
-         if (Bh) {
-           this.openStart = 0;
-           for (let bh = Bh.length - 1; bh >= 0 && Bh[bh] < hh; bh--) this.openStart++
-         }
-       }
-       activeForPoint(hh) {
-         if (!this.active.length) return this.active;
-         let bh = [];
-         for (let Bh = this.active.length - 1; Bh >= 0 && !(this.activeRank[Bh] < this.pointRank); Bh--)(this.activeTo[Bh] > hh || this.activeTo[Bh] == hh && this.active[Bh].endSide >= this.point.endSide) && bh.push(this.active[Bh]);
-         return bh.reverse()
-       }
-       openEnd(hh) {
+         }), !0
+       })), () => {
+         ux.current = null, Ax.current = null, nx(null)
+       })), [nx, Qx]);
+       const Nx = xm ? Qx ? null : null !== mx && void 0 !== mx ? mx : Jm.e : Hx.d,
+         wx = gx(ux, Nx);
+       cx(ux, bm), (0, km.d)("FormatCode", (() => {
+         if (!yx || !ux.current || Qx) return;
+         const {
+           ey: mm,
+           fsMap: Qm
+         } = yx, am = mm.getSourceFile(Ux).getFullText();
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L2087` → after: `L1794-L2073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1794-L2073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1794-L2073) · [Before (L2087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L2087)

```diff
-         for (let Bh = this.activeTo.length - 1; Bh >= 0 && this.activeTo[Bh] > hh; Bh--) bh++;
+         if (xm && Hm)
+           for (const [xm, gm] of Object.entries(Hm)) xm !== (null !== mx && void 0 !== mx ? mx : Jm.e) && (Xm += gm.length);
+         const Om = function(mm, xm, Qm, am, Xm) {
+           const Om = mm.languageService.getFormattingEditsForDocument(am, Qa);
+           if (!Om.length) return Tm.b.error("Code is already formatted.");
+           Om.sort(((mm, xm) => xm.span.start - mm.span.start));
+           let nm = mm.getSourceFile(am).getFullText();
+           for (const gm of Om) nm = nm.slice(0, gm.span.start) + gm.qn + nm.slice(gm.span.start + gm.span.length);
+           return nm !== (Qm ? (0, Zm.p)(nm, Xm) : (0, Zm.l)(nm)) ? Tm.b.error("Formatting the code will go beyond the character limit.") : Tm.b.value(nm)
+         }(mm, 0, xm, Ux, Xm);
+         if (Om.isError()) return void bm({
+           message: Om.asError().message,
+           type: "warning"
+         });
+         const nm = Om.getValue();
+         nm && (ux.current.dispatch({
+ ... (264 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L2089-L2145` → after: `L2075-L2093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R2075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L2075-L2093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L2075-L2093) · [Before (L2089-L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L2089-L2145)

```diff
-       }
-     }
- 
-     function Ub(hh, bh, Bh, xh, Vh, kh) {
-       hh.goto(bh), Bh.goto(xh);
-       let Oh = xh + Vh,
-         vh = xh,
-         Zh = xh - bh,
-         Rh = !!kh.boundChange;
-       for (let nh = !1;;) {
-         let bh = hh.to + Zh - Bh.to,
-           xh = bh || hh.endSide - Bh.endSide,
-           Vh = xh < 0 ? hh.to + Zh : Bh.to,
-           oh = Math.min(Vh, Oh);
-         if (hh.point || Bh.point ? (hh.point && Bh.point && sb(hh.point, Bh.point) && Ab(hh.activeForPoint(hh.to), Bh.activeForPoint(Bh.to)) || kh.comparePoint(vh, oh, hh.point, Bh.point), nh = !1) : (nh && kh.boundChange(vh), oh > vh && !Ab(hh.active, Bh.active) && kh.compareRan … [truncated]
-         vh = Vh, xh <= 0 && hh.next(), xh >= 0 && Bh.next()
- ... (41 more removed lines; see GitHub link above)
+       }), [xm, yx, qm, Fx, bx, Ux, mx, Qx, ax, em, Yx, vx, rx, dx, Gx, Kx]);
+       if (!yx || !Cm && !Qx) return (0, EQ.jsx)("div", {
+         className: "CodeEditorContent",
+         children: (0, EQ.jsx)(Pm.c, {})
+       });
+       const Bx = Qx ? `plugin-${Qx}-${null!==ax&&void 0!==ax?ax:"index.ts"}` : Cm ? `collab-${Cm.clientID}` : `local-${xm}`;
+       return (0, EQ.jsx)(Om.s, {
+         value: Qx ? null !== Xx && void 0 !== Xx ? Xx : "" : Qm,
+         onChange: gm,
+         extensions: Ix,
+         className: "CodeEditorContent",
+         theme: zm ? Rx : "dark",
+         editable: em && !Qx,
+         basicSetup: Xa,
+         onCreateEditor: mm => {
+           var xm;
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/365.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/365.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L4)

```diff
-   55311: (hh, bh, Bh) => {
+   55078: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6` → after: `L6-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L6-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L6-L256) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6)

```diff
-       e: () => xh
+       c: () => hx,
+       e: () => ox,
+       f: () => Px,
+       g: () => Ym,
+       k: () => Ux,
+       o: () => cm,
+       p: () => ex
+     });
+     var am = Qm(55085),
+       Xm = Qm(55090),
+       Om = Qm(55103);
+     class nm {
+       constructor(mm, xm, Qm, am) {
+         this.state = mm, this.pos = xm, this.explicit = Qm, this.view = am, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(mm) {
+ ... (235 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6362` → after: `L259-L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L259-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L259-L1275) · [Before (L6362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6362)

```diff
- declare var RegExp: RegExpConstructor;
+     function Zm(mm, xm) {
+       return mm ? xm ? mm + " " + xm : mm : xm
+     }
+ 
+     function km(mm, xm, Qm, am, Om, nm) {
+       let gm, Ym, cm = mm.textDirection == Xm.f.RTL,
+         Km = cm,
+         ym = !1,
+         em = "top",
+         Fm = xm.left - Om.left,
+         bm = Om.right - xm.right,
+         Vm = am.right - am.left,
+         Dm = am.bottom - am.top;
+       if (Km && Fm < Math.min(Vm, bm) ? Km = !1 : !Km && bm < Math.min(Vm, Fm) && (Km = !0), Vm <= (Km ? Fm : bm)) gm = Math.max(Om.top, Math.min(Qm.top, Om.bottom - Dm)) - xm.top, Ym = Math.min(400, Km ? Fm : bm);
+       else {
+         ym = !0, Ym = Math.min(400, (cm ? xm.right : Om.right - xm.left) - 30);
+ ... (1001 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6364` → after: `L1277-L4026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L1277-L4026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L1277-L4026) · [Before (L6364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6364)

```diff
- declare var Error: ErrorConstructor;
+     function Px() {
+       return [kx, ux]
+     }
+     const tx = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";
+ 
+     function Jx(mm) {
+       for (let xm = 0; xm < 16; xm += 2)
+         if (tx.charCodeAt(xm) == mm) return tx.charAt(xm + 1);
+       return (0, am.eb)(mm < 128 ? mm : mm + 1)
+     }
+ 
+     function Ax(mm, xm) {
+       return mm.languageDataAt("closeBrackets", xm)[0] || bx
+     }
+     const Zx = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
+       kx = Xm.g.inputHandler.of(((mm, xm, Qm, Xm) => {
+ ... (2734 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6366-L6369` → after: `L4028-L4737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR4028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L4028-L4737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L4028-L4737) · [Before (L6366-L6369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6366-L6369)

```diff
- /**
-  * An intrinsic object that provides functions to convert JavaScript values to and from the JavaScript Object Notation (JSON) format.
-  */
- declare var JSON: JSON;
+     function Ox(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm,
+         am = !1;
+       return mm.between(xm, Qm, ((mm, Xm) => {
+         mm < Qm && Xm > xm && (am = !0)
+       })), am ? mm.update({
+         filterFrom: xm,
+         filterTo: Qm,
+         filter: (mm, am) => mm >= Qm || am <= xm
+       }) : mm
+     }
+ 
+     function nx(mm, xm, Qm) {
+       var am;
+       let Xm = null;
+       return null === (am = mm.field(Xx, !1)) || void 0 === am || am.between(xm, Qm, ((mm, xm) => {
+ ... (694 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6371` → after: `L4739-L4865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR4739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L4739-L4865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L4739-L4865) · [Before (L6371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6371)

```diff
- declare var Array: ArrayConstructor;
+     function Dm(mm, xm, Qm) {
+       let am, {
+           diagnostics: Xm
+         } = mm.state.field(bm),
+         Om = -1,
+         nm = -1;
+       Xm.between(xm - (Qm < 0 ? 1 : 0), xm + (Qm > 0 ? 1 : 0), ((mm, Xm, gm) => {
+         let {
+           spec: Ym
+         } = gm;
+         if (xm >= mm && xm <= Xm && (mm == Xm || (xm > mm || Qm > 0) && (xm < Xm || Qm < 0))) return am = Ym.diagnostics, Om = mm, nm = Xm, !1
+       }));
+       let gm = mm.state.facet(Am).tooltipFilter;
+       return am && gm && (am = gm(am, mm.state)), am ? {
+         pos: Om,
+         end: nm,
+ ... (111 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6373` → after: `L4867-L5201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR4867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L4867-L5201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L4867-L5201) · [Before (L6373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6373)

```diff
- declare var ArrayBuffer: ArrayBufferConstructor;
+     function Zm(mm, xm) {
+       return mm ? xm ? (Qm, am) => xm(mm(Qm, am), am) : mm : xm
+     }
+ 
+     function km(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       return [Am.of({
+         source: mm,
+         config: xm
+       }), Jm, Nm]
+     }
+ 
+     function om(mm) {
+       let xm = [];
+       if (mm) mm: for (let {
+           name: Qm
+ ... (319 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6375` → after: `L5203-L6281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR5203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L5203-L6281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L5203-L6281) · [Before (L6375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6375)

```diff
- declare var Int8Array: Int8ArrayConstructor;
+     function hm(mm) {
+       return "error" == mm ? 4 : "warning" == mm ? 3 : "info" == mm ? 2 : 1
+     }
+ 
+     function Um(mm) {
+       let xm = "hint",
+         Qm = 1;
+       for (let am of mm) {
+         let mm = hm(am.severity);
+         mm > Qm && (Qm = mm, xm = am.severity)
+       }
+       return xm
+     }
+     am.j;
+     const Nm = [bm, am.g.hx.compute([bm], (mm => {
+       let {
+ ... (1063 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6377` → after: `L6283-L7985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR6283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L6283-L7985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L6283-L7985) · [Before (L6377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6377)

```diff
- declare var Uint8Array: Uint8ArrayConstructor;
+     function om(mm, xm) {
+       for (let Qm in mm) "class" == Qm && xm.class ? xm.class += " " + mm.class : "style" == Qm && xm.style ? xm.style += ";" + mm.style : xm[Qm] = mm[Qm];
+       return xm
+     }
+     const Sm = Object.create(null);
+ 
+     function Tm(mm, xm, Qm) {
+       if (mm == xm) return !0;
+       mm || (mm = Sm), xm || (xm = Sm);
+       let am = Object.keys(mm),
+         Xm = Object.keys(xm);
+       if (am.length - (Qm && am.indexOf(Qm) > -1 ? 1 : 0) != Xm.length - (Qm && Xm.indexOf(Qm) > -1 ? 1 : 0)) return !1;
+       for (let Om of am)
+         if (Om != Qm && (-1 == Xm.indexOf(Om) || mm[Om] !== xm[Om])) return !1;
+       return !0
+     }
+ ... (1687 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6379` → after: `L7987-L10579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR7987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L7987-L10579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L7987-L10579) · [Before (L6379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6379)

```diff
- declare var Int16Array: Int16ArrayConstructor;
+     function hQ(mm) {
+       let xm = eQ.get(mm);
+       return xm && xm.setDOM(mm.cloneNode()), mm
+     }
+     class UQ extends sm {
+       constructor(mm) {
+         super(), this.tag = mm
+       }
+       eq(mm) {
+         return mm.tag == this.tag
+       }
+       toDOM() {
+         return document.createElement(this.tag)
+       }
+       updateDOM(mm) {
+         return mm.nodeName.toLowerCase() == this.tag
+ ... (2577 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6381` → after: `L10581-L12229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR10581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L10581-L12229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L10581-L12229) · [Before (L6381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6381)

```diff
- declare var Uint16Array: Uint16ArrayConstructor;
+     function vX(mm) {
+       let xm = mm.facet(xQ).filter((mm => "function" != typeof mm)),
+         Qm = mm.facet(aQ).filter((mm => "function" != typeof mm));
+       return Qm.length && xm.push(am.C.join(Qm)), xm
+     }
+     class cX {
+       constructor(mm, xm, Qm) {
+         let am = 0,
+           Xm = 0,
+           Om = 0;
+         this.viewports = Qm.map((Qm => {
+           let {
+             from: Xm,
+             to: Om
+           } = Qm, nm = xm.lineAt(Xm, pa.ByPos, mm, 0, 0).top, gm = xm.lineAt(Om, pa.ByPos, mm, 0, 0).bottom;
+           return am += gm - nm, {
+ ... (1633 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6383` → after: `L12231-L12264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR12231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L12231-L12264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L12231-L12264) · [Before (L6383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6383)

```diff
- declare var Int32Array: Int32ArrayConstructor;
+     function CX() {
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [LX.of(mm), HX, xO, QO, px.of(!0)]
+     }
+ 
+     function RX(mm) {
+       return mm.startState.facet(LX) != mm.state.facet(LX)
+     }
+     const HX = zX({
+       above: !0,
+       markers(mm) {
+         let {
+           state: xm
+         } = mm, Qm = xm.facet(LX), Xm = [];
+         for (let Om of xm.selection.iy) {
+           let nm = Om == xm.selection.main;
+ ... (18 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6385` → after: `L12266-L12515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR12266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L12266-L12515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L12266-L12515) · [Before (L6385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6385)

```diff
- declare var Uint32Array: Uint32ArrayConstructor;
+     function mO(mm, xm) {
+       xm.style.animationDuration = mm.facet(LX).cursorBlinkRate + "ms"
+     }
+     const xO = zX({
+         above: !1,
+         markers(mm) {
+           let xm = [],
+             {
+               main: Qm,
+               iy: Xm
+             } = mm.state.selection;
+           for (let am of Xm)
+             if (!am.empty)
+               for (let Qm of MX.forRange(mm, "cm-selectionBackground", am)) xm.push(Qm);
+           if (km.ios && !Qm.empty && mm.state.facet(LX).iosSelectionHandles) {
+             for (let Xm of MX.forRange(mm, "cm-selectionHandle cm-selectionHandle-start", am.m.cursor(Qm.from, 1))) xm.push(Xm);
+ ... (234 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6387` → after: `L12517-L13313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR12517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L12517-L13313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L12517-L13313) · [Before (L6387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6387)

```diff
- declare var Float32Array: Float32ArrayConstructor;
+     function FO() {
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [eO.of(mm), bO || (bO = Cx.fromClass(class {
+         constructor(mm) {
+           this.view = mm, this.hx = fm.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(mm.state.facet(eO)), this.hx = this.decorator.createDeco(mm)
+         }
+         makeDecorator(mm) {
+           return new YO({
+             regexp: mm.specialChars,
+             decoration: (xm, Qm, Xm) => {
+               let {
+                 doc: Om
+               } = Qm.state, nm = (0, am.Q)(xm[0], 0);
+               if (9 == nm) {
+                 let mm = Om.lineAt(Xm),
+                   xm = Qm.state.tabSize,
+ ... (781 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6389` → after: `L13315-L13398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR13315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L13315-L13398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L13315-L13398) · [Before (L6389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6389)

```diff
- declare var Float64Array: Float64ArrayConstructor;
+     function CO(mm, xm) {
+       let Qm = mm.plugin(RO),
+         am = Qm ? Qm.specs.indexOf(xm) : -1;
+       return am > -1 ? Qm.panels[am] : null
+     }
+     const RO = Cx.fromClass(class {
+       constructor(mm) {
+         this.input = mm.state.facet(xn), this.specs = this.input.filter((mm => mm)), this.panels = this.specs.map((xm => xm(mm)));
+         let xm = mm.state.facet(LO);
+         this.top = new HO(mm, !0, xm.topContainer), this.bottom = new HO(mm, !1, xm.bottomContainer), this.top.sync(this.panels.filter((mm => mm.top))), this.bottom.sync(this.panels.filter((mm => !mm.top)));
+         for (let Qm of this.panels) Qm.dom.classList.add("cm-panel"), Qm.mount && Qm.mount()
+       }
+       update(mm) {
+         let xm = mm.state.facet(LO);
+         this.top.container != xm.topContainer && (this.top.sync([]), this.top = new HO(mm.view, !0, xm.topContainer)), this.bottom.container != xm.bottomContainer && (this.bottom.sync([]), this.bottom = new HO(mm.view, !1, xm.bottomContainer)), this.top.syncClasses(), this.bottom … [truncated]
+         let Qm = mm.state.facet(xn);
+ ... (68 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6391-L6395` → after: `L13400-L13505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR13400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L13400-L13505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L13400-L13505) · [Before (L6391-L6395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6391-L6395)

```diff
- /**
-  * Evaluates JavaScript code and executes it.
-  * @param x A String value that contains valid JavaScript code.
-  */
- declare function eval(x: string): any;
+     function Qn(mm, xm) {
+       let Qm, Xm = new Promise((mm => Qm = mm)),
+         Om = mm => function(mm, xm, Qm) {
+           let am = xm.content ? xm.content(mm, (() => nm(null))) : null;
+           if (!am) {
+             if (am = (0, ym.b)("form"), xm.input) {
+               let mm = (0, ym.b)("input", xm.input);
+               /^(text|password|number|email|tel|url)$/.test(mm.type) && mm.classList.add("cm-textfield"), mm.name || (mm.name = "input"), am.appendChild((0, ym.b)("label", (xm.label || "") + ": ", mm))
+             } else am.appendChild(document.createTextNode(xm.label || ""));
+             am.appendChild(document.createTextNode(" ")), am.appendChild((0, ym.b)("button", {
+               class: "cm-button",
+               type: "submit"
+             }, xm.submitLabel || "OK"))
+           }
+           let Xm = "FORM" == am.nodeName ? [am] : am.querySelectorAll("form");
+           for (let gm = 0; gm < Xm.length; gm++) {
+ ... (90 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6397-L6402` → after: `L13507-L13594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR13507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L13507-L13594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L13507-L13594) · [Before (L6397-L6402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6397-L6402)

```diff
- interface ErrorConstructor {
-     /**
-      * Indicates whether the argument provided is a built-in Error instance or not.
-      */
-     isError(error: unknown): error is Error;
- }
+     function en(mm) {
+       let xm = [Fn];
+       return mm && !1 === mm.fixed && xm.push(yn.of(!0)), xm
+     }
+     const Fn = Cx.fromClass(class {
+       constructor(mm) {
+         this.view = mm, this.domAfter = null, this.prevViewport = mm.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.vi … [truncated]
+         for (let xm of this.gutters) "after" == xm.config.side ? this.getDOMAfter().appendChild(xm.dom) : this.dom.appendChild(xm.dom);
+         this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), mm.scrollDOM.insertBefore(this.dom, mm.contentDOM)
+       }
+       getDOMAfter() {
+         return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domA … [truncated]
+       }
+       update(mm) {
+         if (this.updateGutters(mm)) {
+           let xm = this.prevViewport,
+ ... (72 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6404-L6410` → after: `L13596-L17110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR13596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L13596-L17110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L13596-L17110) · [Before (L6404-L6410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6404-L6410)

```diff
- interface Math {
-     /**
-      * Returns the nearest half precision float representation of a number.
-      * @param x A numeric expression.
-      */
-     f16round(x: number): number;
- }`
+     function bn(mm) {
+       return Array.isArray(mm) ? mm : [mm]
+     }
+ 
+     function Vn(mm, xm, Qm) {
+       for (; mm.value && mm.from <= Qm;) mm.from == Qm && xm.push(mm.value), mm.next()
+     }
+     class Dn {
+       constructor(mm, xm, Qm) {
+         this.gutter = mm, this.height = Qm, this.i = 0, this.cursor = am.C.iter(mm.markers, xm.from)
+       }
+       addElement(mm, xm, Qm) {
+         let {
+           gutter: am
+         } = this, Xm = (xm.top - this.height) / mm.scaleY, Om = xm.height / mm.scaleY;
+         if (this.i == am.elements.length) {
+ ... (3499 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6412` → after: `L17112-L17137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR17112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L17112-L17137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L17112-L17137) · [Before (L6412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6412)

```diff
-   55304: (hh, bh, Bh) => {
+   55096: (mm, xm, Qm) => {
+     function am() {
+       var mm = arguments[0];
+       "string" == typeof mm && (mm = document.createElement(mm));
+       var xm = 1,
+         Qm = arguments[1];
+       if (Qm && "object" == typeof Qm && null == Qm.nodeType && !Array.isArray(Qm)) {
+         for (var am in Qm)
+           if (Object.prototype.hasOwnProperty.call(Qm, am)) {
+             var Om = Qm[am];
+             "string" == typeof Om ? mm.setAttribute(am, Om) : null != Om && (mm[am] = Om)
+           } xm++
+       }
+       for (; xm < arguments.length; xm++) Xm(mm, arguments[xm]);
+       return mm
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6414` → after: `L17139-L17144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR17139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L17139-L17144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L17139-L17144) · [Before (L6414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6414)

```diff
-       c: () => xh
+       b: () => am
+     })
+   },
+   55093: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => nm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L6416-L7475` → after: `L17146-L17228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR17146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L17146-L17228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/365.js#L17146-L17228) · [Before (L6416-L7475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/365.js#L6416-L7475)

```diff
-     const xh = String.raw`import type {
- 	GameApi,
- 	Console,
- 	EntityId,
- 	Pos,
- 	LifeformId,
- 	PlayerId,
- 	PlayerDbId,
- 	LifeformBodyPart,
- 	PlayerAttemptDamageOtherPlayerOpts,
- 	HittingSoundOverride,
- 	DamageCause,
- 	ItemName,
- 	EnchantmentAttributes,
- 	EnchantmentPerk,
- 	EnchantmentTier,
- ... (1044 more removed lines; see GitHub link above)
+     const am = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
+       Xm = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
+       Om = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
+     class nm {
+       constructor(mm, xm) {
+         this.rules = [];
+         let {
+           finish: Qm
+         } = xm || {};
+ 
+         function am(mm) {
+           return /^@/.test(mm) ? [mm] : mm.split(/,\s*/)
+         }
+ 
+         function Xm(mm, xm, Om, nm) {
+           let gm = [],
+ ... (67 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/366.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/366.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L9` → after: `L4-L1309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L4-L1309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/366.js#L4-L1309) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/366.js#L4-L9)

```diff
-   55318: (hh, bh, Bh) => {
-     function xh() {
-       return xh = Object.assign ? Object.assign.bind() : function(hh) {
-         for (var bh = 1; bh < arguments.length; bh++) {
-           var Bh = arguments[bh];
-           for (var xh in Bh)({}).hasOwnProperty.call(Bh, xh) && (hh[xh] = Bh[xh])
+   55085: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Px,
+       f: () => fm,
+       ChangeSet: () => hm,
+       j: () => sx,
+       m: () => lm,
+       o: () => Ux,
+       s: () => Wm,
+       u: () => Gm,
+       x: () => Ox,
+       C: () => lx,
+       B: () => Mx,
+       G: () => wx,
+       J: () => Ax,
+       K: () => Hm,
+ ... (1290 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L12` → after: `L1312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/366.js#L1312) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/366.js#L12)

```diff
-       }, xh.apply(null, arguments)
+       }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L14-L18` → after: `L1314-L1439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1314-L1439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/366.js#L1314-L1439) · [Before (L14-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/366.js#L14-L18)

```diff
-     Bh.d(bh, {
-       c: () => Wh,
-       e: () => vh
-     });
-     var Vh = !1;
+     Ax.reconfigure = Ax.define(), Ax.appendConfig = Ax.define();
+     class Zx {
+       constructor(mm, xm, Qm, am, Xm, Om) {
+         this.startState = mm, this.changes = xm, this.selection = Qm, this.effects = am, this.annotations = Xm, this.scrollIntoView = Om, this._doc = null, this._state = null, Qm && Mm(Qm, xm.newLength), Xm.some((mm => mm.type == Zx.time)) || (this.annotations = Xm.concat(Zx.time … [truncated]
+       }
+       static create(mm, xm, Qm, am, Xm, Om) {
+         return new Zx(mm, xm, Qm, am, Xm, Om)
+       }
+       get newDoc() {
+         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
+       }
+       get newSelection() {
+         return this.selection || this.startState.selection.map(this.changes)
+       }
+       get state() {
+         return this._state || this.startState.applyTransaction(this), this._state
+ ... (110 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L20` → after: `L1441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/366.js#L1441) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/366.js#L20)

```diff
-       Vh = "undefined" !== typeof localStorage
+       fx = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L22-L87` → after: `L1443-L1457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1443-L1457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/366.js#L1443-L1457) · [Before (L22-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/366.js#L22-L87)

```diff
-     var kh = "undefined" !== typeof process,
-       Oh = Vh && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || kh && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(hh) {
-         return ""
-       };
- 
-     function vh(hh, bh, Bh, Vh, kh) {
-       void 0 === Vh && (Vh = {});
-       var Oh = xh({}, nh(Bh), Vh),
- ... (50 more removed lines; see GitHub link above)
+ 
+     function hx(mm) {
+       return xm => {
+         if (!/\S/.test(xm)) return sx.Space;
+         if (function(mm) {
+             if (fx) return fx.test(mm);
+             for (let xm = 0; xm < mm.length; xm++) {
+               let Qm = mm[xm];
+               if (/\w/.test(Qm) || Qm > "\x80" && (Qm.toUpperCase() != Qm.toLowerCase() || Gx.test(Qm))) return !0
+             }
+             return !1
+           }(xm)) return sx.Word;
+         for (let Qm = 0; Qm < mm.length; Qm++)
+           if (xm.indexOf(mm[Qm]) > -1) return sx.Word;
+         return sx.Other
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L89-L114` → after: `L1459-L1613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1459-L1613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/366.js#L1459-L1613) · [Before (L89-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/366.js#L89-L114)

```diff
-       return {
-         name: "vfs",
-         sys: hh,
-         languageService: Wh,
-         getSourceFile: function(hh) {
-           var bh;
-           return null == (bh = Wh.getProgram()) ? void 0 : bh.getSourceFile(hh)
-         },
-         createFile: function(hh, bh) {
-           Rh(Bh.createSourceFile(hh, bh, Oh.target, !1))
-         },
-         updateFile: function(hh, bh, xh) {
-           var Vh = Wh.getProgram().getSourceFile(hh);
-           if (!Vh) throw new Error("Did not find a source file for " + hh);
-           var kh = Vh.text,
-             Oh = null != xh ? xh : Bh.createTextSpan(0, kh.length),
- ... (10 more removed lines; see GitHub link above)
+     }
+     class Ux {
+       constructor(mm, xm, Qm, am, Xm, Om) {
+         this.config = mm, this.doc = xm, this.selection = Qm, this.values = am, this.status = mm.statusTemplate.slice(), this.computeSlot = Xm, Om && (Om._state = this);
+         for (let nm = 0; nm < this.config.dynamicSlots.length; nm++) cx(this, nm << 1);
+         this.computeSlot = null
+       }
+       field(mm) {
+         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Qm = this.config.address[mm.id];
+         if (null != Qm) return cx(this, Qm), Kx(this, Qm);
+         if (xm) throw new RangeError("Field is not present in this state")
+       }
+       update() {
+         for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+         return Tx(this, xm, !0)
+ ... (139 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L119-L120` → after: `L1624-L1657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1624-L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/366.js#L1624-L1657) · [Before (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/366.js#L119-L120)

```diff
-     function Zh(hh) {
-       throw new Error("Method '" + hh + "' is not implemented.")
+     function Nx(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         am = {};
+       for (let Xm of mm)
+         for (let mm of Object.keys(Xm)) {
+           let xm = Xm[mm],
+             Om = am[mm];
+           if (void 0 === Om) am[mm] = xm;
+           else if (Om === xm || void 0 === xm);
+           else {
+             if (!Object.hasOwnProperty.call(Qm, mm)) throw new Error("Config merge conflict for field " + mm);
+             am[mm] = Qm[mm](Om, xm)
+           }
+         }
+       for (let Xm in xm) void 0 === am[Xm] && (am[Xm] = xm[Xm]);
+       return am
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L124-L128` → after: `L1661-L1669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1661-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/366.js#L1661-L1669) · [Before (L124-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/366.js#L124-L128)

```diff
-       return function() {
-         for (var Bh = arguments.length, xh = new Array(Bh), Vh = 0; Vh < Bh; Vh++) xh[Vh] = arguments[Vh];
-         var kh = bh.apply(void 0, xh),
-           vh = "string" === typeof kh ? kh.slice(0, 80) + "..." : kh;
-         return Oh.apply(void 0, ["> " + hh].concat(xh)), Oh("< " + vh), kh
+       return mm == xm || mm.constructor == xm.constructor && mm.eq(xm)
+     }
+     wx.prototype.startSide = wx.prototype.endSide = 0, wx.prototype.point = !1, wx.prototype.mapMode = Gm.TrackDel;
+     class Ex {
+       constructor(mm, xm, Qm) {
+         this.from = mm, this.to = xm, this.value = Qm
+       }
+       static create(mm, xm, Qm) {
+         return new Ex(mm, xm, Qm)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L150-L195` → after: `L1673-L1846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1673-L1846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/366.js#L1673-L1846) · [Before (L150-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/366.js#L150-L195)

```diff
-     function Wh(hh) {
-       return {
-         args: [],
-         createDirectory: function() {
-           return Zh("createDirectory")
-         },
-         directoryExists: Rh("directoryExists", (function(bh) {
-           return Array.from(hh.keys()).some((function(hh) {
-             return hh.startsWith(bh)
-           }))
-         })),
-         exit: function() {
-           return Zh("exit")
-         },
-         fileExists: Rh("fileExists", (function(bh) {
-           return hh.has(bh) || hh.has(oh(bh))
- ... (30 more removed lines; see GitHub link above)
+     function Bx(mm, xm) {
+       return mm.from - xm.from || mm.value.startSide - xm.value.startSide
+     }
+     class px {
+       constructor(mm, xm, Qm, am) {
+         this.from = mm, this.to = xm, this.value = Qm, this.maxPoint = am
+       }
+       get length() {
+         return this.to[this.to.length - 1]
+       }
+       findIndex(mm, xm, Qm) {
+         let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           Xm = Qm ? this.to : this.from;
+         for (let Om = am, nm = Xm.length;;) {
+           if (Om == nm) return Om;
+           let am = Om + nm >> 1,
+ ... (158 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L201-L218` → after: `L1904-L1954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1904-L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/366.js#L1904-L1954) · [Before (L201-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/366.js#L201-L218)

```diff
-       var Vh = new Map;
-       return {
-         compilerHost: xh({}, hh, {
-           getCanonicalFileName: function(hh) {
-             return hh
-           },
-           getDefaultLibFileName: function() {
-             return "/" + Bh.getDefaultLibFileName(bh)
-           },
-           getNewLine: function() {
-             return hh.newLine
-           },
-           getSourceFile: function(xh, kh) {
-             var Oh, vh;
-             return Vh.get(xh) || (vh = Bh.createSourceFile(xh, hh.readFile(xh), null != (Oh = null != kh ? kh : bh.target) ? Oh : nh(Bh).target, !1), Vh.set(vh.fileName, vh), vh)
-           },
- ... (2 more removed lines; see GitHub link above)
+       let am = new Map;
+       for (let Om of mm)
+         for (let mm = 0; mm < Om.chunk.length; mm++) Om.chunk[mm].maxPoint <= 0 && am.set(Om.chunk[mm], Om.chunkPos[mm]);
+       let Xm = new Set;
+       for (let Om of xm)
+         for (let mm = 0; mm < Om.chunk.length; mm++) {
+           let xm = am.get(Om.chunk[mm]);
+           null == xm || (Qm ? Qm.mapPos(xm) : xm) != Om.chunkPos[mm] || (null === Qm || void 0 === Qm ? void 0 : Qm.touchesRange(xm, xm + Om.chunk[mm].length)) || Xm.add(Om.chunk[mm])
+         }
+       return Xm
+     }
+     class Wx {
+       constructor(mm, xm, Qm) {
+         let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.layer = mm, this.skip = xm, this.minPoint = Qm, this.rank = am
+       }
+ ... (35 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/367.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/367.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L4-L22973` → after: `L4-L6291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L4-L6291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/367.js#L4-L6291) · [Before (L4-L22973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/367.js#L4-L22973)

```diff
-   55328: (hh, bh, Bh) => {
-     var xh = "/index.js",
-       Vh = {};
-     (hh => {
-       var bh = Object.defineProperty,
-         Vh = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (hh, Bh) => {
-           for (var xh in Bh) bh(hh, xh, {
-             get: Bh[xh],
-             enumerable: !0
-           })
-         }),
-         kh = {};
-       Vh(kh, {
-         ANONYMOUS: () => r9,
-         AccessFlags: () => Ok,
-         AssertionLevel: () => mB,
- ... (22954 more removed lines; see GitHub link above)
+   55154: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am
+     });
+     const am = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+ ... (6272 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L22975-L22977` → after: `L6293-L6298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R6293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L6293-L6298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/367.js#L6293-L6298) · [Before (L22975-L22977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/367.js#L22975-L22977)

```diff
-       function hg(hh) {
-         return 321 === hh.kind
-       }
+ /**
+  * Make all properties in T required
+  */
+ type Required<T> = {
+     [P in keyof T]-?: T[P];
+ };
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L22979-L22981` → after: `L6300-L6305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R6300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L6300-L6305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/367.js#L6300-L6305) · [Before (L22979-L22981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/367.js#L22979-L22981)

```diff
-       function bg(hh) {
-         return 323 === hh.kind
-       }
+ /**
+  * Make all properties in T readonly
+  */
+ type Readonly<T> = {
+     readonly [P in keyof T]: T[P];
+ };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L22983-L22985` → after: `L6307-L6312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R6307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L6307-L6312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/367.js#L6307-L6312) · [Before (L22983-L22985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/367.js#L22983-L22985)

```diff
-       function Bg(hh) {
-         return 324 === hh.kind
-       }
+ /**
+  * From T, pick a set of properties whose keys are in the union K
+  */
+ type Pick<T, K extends keyof T> = {
+     [P in K]: T[P];
+ };
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L22987-L22989` → after: `L6314-L6319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R6314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L6314-L6319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/367.js#L6314-L6319) · [Before (L22987-L22989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/367.js#L22987-L22989)

```diff
-       function xg(hh) {
-         return 329 === hh.kind
-       }
+ /**
+  * Construct a type with a set of properties K of type T
+  */
+ type Record<K extends keyof any, T> = {
+     [P in K]: T;
+ };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L22991-L22993` → after: `L6321-L6324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R6321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L6321-L6324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/367.js#L6321-L6324) · [Before (L22991-L22993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/367.js#L22991-L22993)

```diff
-       function Vg(hh) {
-         return 331 === hh.kind
-       }
+ /**
+  * Exclude from T those types that are assignable to U
+  */
+ type Exclude<T, U> = T extends U ? never : T;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L22995-L22997` → after: `L6326-L6329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R6326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L6326-L6329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/367.js#L6326-L6329) · [Before (L22995-L22997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/367.js#L22995-L22997)

```diff
-       function kg(hh) {
-         return 333 === hh.kind
-       }
+ /**
+  * Extract from T those types that are assignable to U
+  */
+ type Extract<T, U> = T extends U ? T : never;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L22999-L125586` → after: `L6331-L7475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R6331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L6331-L7475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/367.js#L6331-L7475) · [Before (L22999-L125586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/367.js#L22999-L125586)

```diff
-       function Og(hh) {
-         return 339 === hh.kind
-       }
- 
-       function vg(hh) {
-         return 334 === hh.kind
-       }
- 
-       function Zg(hh) {
-         return 335 === hh.kind
-       }
- 
-       function Rg(hh) {
-         return 336 === hh.kind
-       }
- 
- ... (102572 more removed lines; see GitHub link above)
+ /**
+  * Construct a type with the properties of T except for those in type K.
+  */
+ type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;
+ 
+ type ArrayBufferLike = ArrayBufferTypes[keyof ArrayBufferTypes];
+ 
+ declare var NaN: number;
+ 
+ declare var Infinity: number;
+ 
+ /**
+  * Provides functionality common to all JavaScript objects.
+  */
+ declare var Object: ObjectConstructor;
+ 
+ ... (1129 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/368.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/368.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/368.js#L4-L13) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/368.js#L4)

```diff
-   55632: (hh, bh, Bh) => {
+   55161: (mm, xm, Qm) => {
+     function am() {
+       return am = Object.assign ? Object.assign.bind() : function(mm) {
+         for (var xm = 1; xm < arguments.length; xm++) {
+           var Qm = arguments[xm];
+           for (var am in Qm)({}).hasOwnProperty.call(Qm, am) && (mm[am] = Qm[am])
+         }
+         return mm
+       }, am.apply(null, arguments)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/368.js#L15-L16) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/368.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => Rh
+       e: () => em,
+       g: () => gm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L8-L11` → after: `L18-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L18-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/368.js#L18-L117) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/368.js#L8-L11)

```diff
-     var xh = Bh(4860),
-       Vh = Bh(42986),
-       kh = Bh(55328),
-       Oh = Bh.n(kh);
+     var Xm = !1;
+     try {
+       Xm = "undefined" !== typeof localStorage
+     } catch (bm) {}
+     var Om = "undefined" !== typeof process,
+       nm = Xm && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Om && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(mm) {
+         return ""
+       };
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L14-L22` → after: `L120-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L120-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/368.js#L120-L197) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/368.js#L14-L22)

```diff
-       return Oh().isImportDeclaration(hh) && Oh().isStringLiteral(hh.moduleSpecifier) && function(hh) {
-         const bh = hh.importClause;
-         if (!bh) return !0;
-         if (bh.isTypeOnly) return !1;
-         const Bh = bh.namedBindings;
-         return !(Bh && !Oh().isNamespaceImport(Bh)) || !!bh.name || Bh.elements.some((hh => !hh.isTypeOnly))
-       }(hh) || Oh().isExportDeclaration(hh) && hh.moduleSpecifier && Oh().isStringLiteral(hh.moduleSpecifier) && function(hh) {
-         return !hh.isTypeOnly && (!hh.exportClause || !Oh().isNamedExports(hh.exportClause) || 0 === hh.exportClause.elements.length || hh.exportClause.elements.some((hh => !hh.isTypeOnly)))
-       }(hh) ? hh.moduleSpecifier.text : Oh().isImportEqualsDeclaration(hh) && !hh.isTypeOnly && Oh().isExternalModuleReference(hh.moduleReference) && hh.moduleReference.expression && Oh().isStringLiteral(hh.moduleReference.expression) ? hh.moduleReference.expression.text : Oh().i … [truncated]
+       throw new Error("Method '" + mm + "' is not implemented.")
+     }
+ 
+     function cm(mm, xm) {
+       return function() {
+         for (var Qm = arguments.length, am = new Array(Qm), Xm = 0; Xm < Qm; Xm++) am[Xm] = arguments[Xm];
+         var Om = xm.apply(void 0, am),
+           gm = "string" === typeof Om ? Om.slice(0, 80) + "..." : Om;
+         return nm.apply(void 0, ["> " + mm].concat(am)), nm("< " + gm), Om
+       }
+     }
+     var Km = function(mm) {
+         return am({}, mm.getDefaultCompilerOptions(), {
+           jsx: mm.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+ ... (62 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L26-L79` → after: `L201-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L201-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/368.js#L201-L231) · [Before (L26-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/368.js#L26-L79)

```diff
-       if (!bh.startsWith("./") && !bh.startsWith("../")) return;
-       const Vh = ((hh.includes("/") ? hh.slice(0, hh.lastIndexOf("/") + 1) : "") + bh).split("/"),
-         kh = [];
-       for (const xh of Vh)
-         if ("" !== xh && "." !== xh)
-           if (".." !== xh) kh.push(xh);
-           else {
-             if (0 === kh.length) return;
-             kh.pop()
-           } const Oh = kh.join("/");
-       for (const vh of [Oh, `${Oh}.ts`, `${Oh}.js`])
-         if (vh in Bh && !(0, xh.p)(vh)) return vh
-     }
- 
-     function Rh(hh) {
-       const bh = new Set,
- ... (38 more removed lines; see GitHub link above)
+       var Xm = new Map;
+       return {
+         compilerHost: am({}, mm, {
+           getCanonicalFileName: function(mm) {
+             return mm
+           },
+           getDefaultLibFileName: function() {
+             return "/" + Qm.getDefaultLibFileName(xm)
+           },
+           getNewLine: function() {
+             return mm.newLine
+           },
+           getSourceFile: function(am, Om) {
+             var nm, gm;
+             return Xm.get(am) || (gm = Qm.createSourceFile(am, mm.readFile(am), null != (nm = null != Om ? Om : xm.target) ? nm : Km(Qm).target, !1), Xm.set(gm.fileName, gm), gm)
+           },
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/369.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/369.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L4-L33` → after: `L4-L113816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L4-L113816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/369.js#L4-L113816) · [Before (L4-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/369.js#L4-L33)

```diff
-   55393: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       default: () => Qh
-     });
-     var xh = Bh(52),
-       Vh = Bh(8318),
-       kh = Bh(2240),
-       Oh = Bh(1326),
-       vh = Bh.n(Oh),
-       Zh = Bh(1924),
-       Rh = Bh(5993),
-       nh = Bh(1467),
-       oh = Bh(8299),
-       Wh = Bh(8343),
-       Th = Bh(8310),
-       Hh = Bh(8314),
- ... (14 more removed lines; see GitHub link above)
+   55175: (mm, xm, Qm) => {
+     var am = "/index.js",
+       Xm = {};
+     (mm => {
+       var xm = Object.defineProperty,
+         Xm = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (mm, Qm) => {
+           for (var am in Qm) xm(mm, am, {
+             get: Qm[am],
+             enumerable: !0
+           })
+         }),
+         Om = {};
+       Xm(Om, {
+         ANONYMOUS: () => q7,
+         AccessFlags: () => gO,
+         AssertionLevel: () => tQ,
+ ... (113797 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L36-L96` → after: `L113819-L122568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R113819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L113819-L122568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/369.js#L113819-L122568) · [Before (L36-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/369.js#L36-L96)

```diff
-       let Bh = "";
-       const xh = [],
-         Vh = "-" !== bh[0].marker ? "ol" : "ul";
-       for (const {
-           indent: kh,
-           content: Oh
-         }
-         of bh) {
-         for (; xh.length > 0 && kh < xh[xh.length - 1];) Bh += `</${Vh}></li>`, xh.pop();
-         (0 === xh.length || kh > xh[xh.length - 1]) && (xh.length > 0 && (Bh = Bh.replace(/<\/li>$/, "")), Bh += `<${Vh} class="DocsList">`, xh.push(kh)), Bh += `<li class="DocsListItem">${Oh}</li>`
-       }
-       for (; xh.length > 0;) Bh += `</${Vh}>`, xh.pop(), xh.length > 0 && (Bh += "</li>");
-       return Bh
-     }
-     oh.b.registerLanguage("javascript", Th.d), oh.b.registerLanguage("typescript", Hh.b);
- 
- ... (45 more removed lines; see GitHub link above)
+ 
+       function iDm(mm, xm, Qm, am) {
+         const Xm = ua.checkDefined(WDm.SmartIndenter.getContainingList(am, Qm)),
+           Om = GF(Xm, am);
+         ua.assert(-1 !== Om), 1 !== Xm.length ? (ua.assert(!xm.has(am), "Deleting a node twice"), xm.add(am), mm.deleteRange(Qm, {
+           pos: fDm(Qm, am),
+           end: Om === Xm.length - 1 ? TDm(Qm, am, {}) : hDm(Qm, am, Xm[Om - 1], Xm[Om + 1])
+         })) : MDm(mm, Qm, am)
+       }(mm => {
+         function xm(mm, xm, Qm) {
+           if (Qm.parent.name) {
+             const am = ua.checkDefined(A9(xm, Qm.pos - 1));
+             mm.deleteRange(xm, {
+               pos: am.getStart(xm),
+               end: Qm.end
+             })
+ ... (8734 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L98-L113` → after: `L122570-L124395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R122570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L122570-L124395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/369.js#L122570-L124395) · [Before (L98-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/369.js#L98-L113)

```diff
-       },
-       Qh = (0, xh.memo)((function(hh) {
-         var bh, Bh, Oh, Th, Hh, Qh, Lh;
-         let {
-           popOutDocs: ph,
-           hideDocs: dh,
-           tutorialEnabled: Ih
-         } = hh;
-         const [Jh, Sh] = (0, xh.useState)(Vh.b[0].id), ah = (0, xh.useRef)(null), Nh = (0, xh.useRef)(null), [gh, Fh] = (0, xh.useState)(""), [sh, qh] = (0, xh.useState)(0), [zh, ch] = (0, xh.useState)(null), [Dh, jh] = (0, xh.useState)(!1), [eh, Gh] = (0, xh.useState)(160), yh = … [truncated]
-         (0, xh.useEffect)((() => {
-           Mh && gh.length > 0 && (Fh(""), Ah((hh => hh + 1)))
-         }), [Mh, gh]);
-         const Eh = gh.length > 0,
-           uh = (0, xh.useMemo)((() => function(hh) {
-             if (!hh) return [];
-             const bh = hh.toLowerCase(),
+         return 1 === gm.size ? Jx(gm.values()) : gm;
+ 
+         function bm(mm, xm) {
+           const Qm = Om(mm, xm);
+           if (!Qm || !nm) return Qm;
+           for (const am of Qm) nm(am, (xm => {
+             const Qm = cm.getOriginalLocationEnsuringConfiguredProject(mm, xm);
+             if (!Qm) return;
+             const am = cm.getScriptInfo(Qm.fileName);
+             for (const mm of am.containingProjects) mm.isOrphan() || gm.has(mm) || Ym.enqueue({
+               project: mm,
+               location: Qm
+             });
+             const Xm = cm.getSymlinkedProjects(am);
+             Xm && Xm.forEach(((mm, xm) => {
+               for (const am of mm) am.isOrphan() || gm.has(am) || Ym.enqueue({
+ ... (1810 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L115-L130` → after: `L124397-L124420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R124397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L124397-L124420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/369.js#L124397-L124420) · [Before (L115-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/369.js#L115-L130)

```diff
-             for (const xh of Vh.b) {
-               const hh = xh.content.toLowerCase();
-               let Vh = 0,
-                 kh = -1,
-                 Oh = 0,
-                 vh = hh.indexOf(bh, Oh);
-               for (; - 1 !== vh;) - 1 === kh && (kh = vh), Vh++, Oh = vh + bh.length, vh = hh.indexOf(bh, Oh);
-               if (0 === Vh) continue;
-               const Zh = Math.max(0, kh - 40),
-                 Rh = Math.min(xh.content.length, kh + bh.length + 40),
-                 nh = (Zh > 0 ? "..." : "") + xh.content.slice(Zh, Rh).replace(/\n/g, " ") + (Rh < xh.content.length ? "..." : "");
-               Bh.push({
-                 doc: xh,
-                 matchCount: Vh,
-                 snippet: nh
-               })
+             return this.projectService.loadAncestorProjectTree(), this.projectService.forEachEnabledProject((mm => {
+               const xm = mm.getLanguageService().getEditsForFileRename(Qm, am, Xm, Om),
+                 Ym = [];
+               for (const Qm of xm) nm.has(Qm.fileName) || (gm.push(Qm), Ym.push(Qm.fileName));
+               for (const Qm of Ym) nm.add(Qm)
+             })), xm ? gm.map((mm => this.mapTextChangeToCodeEdit(mm))) : gm
+           }
+           getCodeFixes(mm, xm) {
+             const {
+               file: Qm,
+               project: am
+             } = this.getFileAndProject(mm), Xm = am.getScriptInfoForNormalizedPath(Qm), {
+               startPosition: Om,
+               endPosition: nm
+             } = this.getStartAndEndPosition(mm, Xm);
+             let gm;
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L132-L151` → after: `L124422-L124532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R124422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L124422-L124532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/369.js#L124422-L124532) · [Before (L132-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/369.js#L132-L151)

```diff
-             return Bh.sort(((hh, bh) => bh.matchCount - hh.matchCount)), Bh
-           }(gh)), [gh]),
-           hb = Eh ? null !== (bh = null !== (Bh = null === (Oh = uh.find((hh => hh.doc.id === Jh))) || void 0 === Oh ? void 0 : Oh.doc) && void 0 !== Bh ? Bh : null === (Th = uh[0]) || void 0 === Th ? void 0 : Th.doc) && void 0 !== bh ? bh : null : null !== (Hh = Vh.b.find((hh => … [truncated]
-           {
-             t: bb
-           } = (0, nh.D)(),
-           Bb = bb("codeEditor:copySnippet"),
-           xb = (0, xh.useMemo)((() => hb ? function(hh, bh, Bh, xh) {
-             let Vh = bh;
-             Vh = Vh.replace(/\r\n/g, "\n");
-             const kh = [];
-             Vh = Vh.replace(/```(\w*)\n([\s\S]*?)```/g, ((hh, bh, xh) => {
-               const Vh = kh.length;
-               let Oh = fh(xh);
-               try {
-                 Oh = oh.b.highlight(xh.trimEnd(), {
- ... (4 more removed lines; see GitHub link above)
+             return xm ? gm.map((mm => this.mapCodeFixAction(mm))) : gm
+           }
+           getCombinedCodeFix(mm, xm) {
+             let {
+               scope: Qm,
+               fixId: am
+             } = mm;
+             ua.assert("file" === Qm.type);
+             const {
+               file: Xm,
+               project: Om
+             } = this.getFileAndProject(Qm.args), nm = Om.getLanguageService().getCombinedCodeFix({
+               type: "file",
+               fileName: Xm
+             }, am, this.getFormatOptions(Xm), this.getPreferences(Xm));
+             return xm ? {
+ ... (95 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L153-L163` → after: `L124534-L124763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R124534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L124534-L124763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/369.js#L124534-L124763) · [Before (L153-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/369.js#L153-L163)

```diff
-               return kh.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${bh}"><code>${Oh}</code></pre>${Kh(Bh,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${Vh}\0`
-             })), Vh = Vh.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((bh, xh, Vh) => {
-               const Oh = kh.length,
-                 vh = 2 === xh.length ? Vh.replace(/^ (.*) $/, "$1") : Vh;
-               let Zh = fh(vh);
-               try {
-                 "apiReference" !== hh && "callbacks" !== hh || (Zh = oh.b.highlight(vh.trimEnd().replaceAll("\\|", "|"), {
-                   language: "typescript"
-                 }).value)
-               } catch (Rh) {
-                 console.warn("Could not highlight documentation snippet", Rh)
+             }(mm)
+           }
+           convertTextChangeToCodeEdit(mm, xm) {
+             return {
+               start: xm.positionToLineOffset(mm.span.start),
+               end: xm.positionToLineOffset(mm.span.start + mm.span.length),
+               qn: mm.qn ? mm.qn : ""
+             }
+           }
+           getBraceMatching(mm, xm) {
+             const {
+               file: Qm,
+               languageService: am
+             } = this.getFileAndLanguageServiceForSyntacticOperation(mm), Xm = this.projectService.getScriptInfoForNormalizedPath(Qm), Om = this.gJ(mm, Xm), nm = am.getBraceMatchingAtPosition(Qm, Om);
+             return nm ? xm ? nm.map((mm => HAm(mm, Xm))) : nm : void 0
+           }
+ ... (214 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L165-L171` → after: `L124765-L124783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R124765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L124765-L124783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/369.js#L124765-L124783) · [Before (L165-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/369.js#L165-L171)

```diff
-               return kh.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Zh}</code>${Kh(Bh,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Oh}\0`
-             })), Vh = fh(Vh), Vh = Vh.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), Vh = Vh.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), Vh = Vh.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), Vh = Vh.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'),  … [truncated]
-             for (let Oh = 0; Oh < kh.length; Oh++) Vh = Vh.replace(`\0PLACEHOLDER_${Oh}\0`, kh[Oh]);
-             if (xh) {
-               const hh = fh(xh).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
-                 bh = new RegExp(hh, "gi");
-               Vh = Vh.replace(/([^<>]+)(?=<|$)/g, (hh => hh.replace(bh, (hh => `<mark class="DocsHighlight">${hh}</mark>`))))
+               null == (Xm = QX) || Xm.instant(QX.Phase.Session, "response", {
+                 seq: Km.seq,
+                 command: Km.command,
+                 success: !!Om
+               }), Om ? this.doOutput(Om, Km.command, Km.seq, !0, gm) : nm && this.doOutput(void 0, Km.command, Km.seq, !1, gm, "No content available.")
+             } catch (Fm) {
+               if (null == (Om = QX) || Om.popAll(), Fm instanceof UX) return null == (nm = QX) || nm.instant(QX.Phase.Session, "commandCanceled", {
+                 seq: null == Km ? void 0 : Km.seq,
+                 command: null == Km ? void 0 : Km.command
+               }), void this.doOutput({
+                 canceled: !0
+               }, Km.command, Km.seq, !0, this.performanceData);
+               this.logErrorWorker(Fm, this.toStringMessage(mm), ym), null == (gm = QX) || gm.instant(QX.Phase.Session, "commandError", {
+                 seq: null == Km ? void 0 : Km.seq,
+                 command: null == Km ? void 0 : Km.command,
+                 message: Fm.message
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L174-L226` → after: `L124792-L125357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R124792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L124792-L125357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/369.js#L124792-L125357) · [Before (L174-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/369.js#L174-L226)

```diff
-           }(hb.id, hb.content, Bb, Eh ? gh : void 0) : ""), [hb, Bb, Eh, gh]);
-         (0, xh.useEffect)((() => {
-           const hh = Nh.current;
-           if (!hh) return;
-           const bh = hh => {
-             var bh, Bh, xh, Vh, kh;
-             const Oh = null === (bh = (Bh = hh.target).closest) || void 0 === bh ? void 0 : bh.call(Bh, ".DocsCopyButton");
-             if (!Oh) return;
-             hh.preventDefault(), hh.stopPropagation();
-             const vh = null !== (xh = null === (Vh = Oh.parentElement) || void 0 === Vh || null === (kh = Vh.querySelector("code")) || void 0 === kh ? void 0 : kh.textContent) && void 0 !== xh ? xh : "";
-             (0, Rh.j)(vh.trimEnd()).then((() => {
-               Oh.classList.add("Copied"), setTimeout((() => {
-                 Oh.classList.remove("Copied")
-               }), 1500)
-             })).catch((hh => {
-               console.warn("Could not copy documentation code", hh)
- ... (37 more removed lines; see GitHub link above)
+           }
+           getFormatOptions(mm) {
+             return this.projectService.getFormatCodeOptions(mm)
+           }
+           getPreferences(mm) {
+             return this.projectService.getPreferences(mm)
+           }
+           getHostFormatOptions() {
+             return this.projectService.getHostFormatCodeOptions()
+           }
+           getHostPreferences() {
+             return this.projectService.getHostPreferences()
+           }
+         };
+ 
+       function RAm(mm) {
+ ... (550 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L228-L234` → after: `L125359-L125384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R125359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L125359-L125384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/369.js#L125359-L125384) · [Before (L228-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/369.js#L228-L234)

```diff
-             const Bh = Array.from((null === (bh = Nh.current) || void 0 === bh ? void 0 : bh.querySelectorAll(".DocsH2, .DocsH3")) || []).find((bh => {
-               var Bh;
-               return null === (Bh = bh.textContent) || void 0 === Bh ? void 0 : Bh.includes(hh)
-             }));
-             Bh && Bh.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
+             return F2.validatePackageName(mm) === F2.NameValidationResult.Ok && (this.requestedRegistry || (this.requestedRegistry = !0, this.installer.send({
+               kind: "typesRegistry"
+             })), !!(null == (xm = this.typesRegistryCache) ? void 0 : xm.has(mm)))
+           }
+           installPackage(mm) {
+             this.packageInstallId++;
+             const xm = {
+                 kind: "installPackage",
+                 ...mm,
+                 id: this.packageInstallId
+               },
+               Qm = new Promise(((mm, xm) => {
+                 (this.packageInstalledPromise ?? (this.packageInstalledPromise = new Map)).set(this.packageInstallId, {
+                   resolve: mm,
+                   reject: xm
+                 })
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L236-L237` → after: `L125386-L125391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R125386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L125386-L125391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/369.js#L125386-L125391) · [Before (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/369.js#L236-L237)

```diff
-           }), [Nh]),
-           Rb = (0, xh.useCallback)((hh => {
+           }
+           enqueueInstallTypingsRequest(mm, xm, Qm) {
+             const am = Jtm(mm, xm, Qm);
+             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling throttled operation:${s2(am)}`), this.activeRequestCount < this.maxActiveRequestCount ? this.scheduleRequest(am) : (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Deferring request for: ${am … [truncated]
+           }
+           handleMessage(mm) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L239-L412` → after: `L125393-L125429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R125393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L125393-L125429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/369.js#L125393-L125429) · [Before (L239-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/369.js#L239-L412)

```diff
-             const xh = null !== (bh = null === (Bh = ah.current) || void 0 === Bh ? void 0 : Bh.clientWidth) && void 0 !== bh ? bh : window.innerWidth,
-               Vh = Math.max(120, xh - 200);
-             return Math.min(Math.max(hh, 120), Vh)
-           }), []),
-           nb = (0, xh.useCallback)((() => {
-             var hh;
-             yh.current && (yh.current = !1, null === (hh = ah.current) || void 0 === hh || hh.classList.remove("DocsSidebarResizing"))
-           }), []),
-           ob = (0, xh.useCallback)((hh => {
-             var bh;
-             hh.preventDefault(), yh.current = !0, null === (bh = ah.current) || void 0 === bh || bh.classList.add("DocsSidebarResizing")
-           }), []);
-         (0, xh.useEffect)((() => {
-           const hh = ah.current,
-             bh = hh => {
-               if (!yh.current || !ah.current) return;
- ... (158 more removed lines; see GitHub link above)
+             switch (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Received response:${s2(mm)}`), mm.kind) {
+               case t2:
+                 this.typesRegistryCache = new Map(Object.entries(mm.typesRegistry));
+                 break;
+               case P2: {
+                 const am = null == (xm = this.packageInstalledPromise) ? void 0 : xm.get(mm.id);
+                 ua.assertIsDefined(am, "Should find the promise for package install"), null == (Qm = this.packageInstalledPromise) || Qm.delete(mm.id), mm.success ? am.resolve({
+                   successMessage: mm.message
+                 }) : am.reject(mm.message), this.projectService.updateTypingsForProject(mm), this.event(mm, "setTypings");
+                 break
+               }
+               case Z2: {
+                 const xm = {
+                     message: mm.message
+                   },
+                   Qm = "typesInstallerInitializationFailed";
+ ... (21 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L414-L420` → after: `L125431-L125451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R125431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L125431-L125451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/369.js#L125431-L125451) · [Before (L414-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/369.js#L414-L420)

```diff
-                     children: "\u25bc"
-                   })]
-                 }), (0, th.jsx)("div", {
-                   className: "DocsContent",
-                   ref: Nh,
-                   dangerouslySetInnerHTML: {
-                     __html: xb
+                     Qm = "telemetry";
+                   this.event(xm, Qm)
+                 }
+                 const xm = {
+                     eventId: mm.eventId,
+                     packages: mm.packagesToInstall,
+                     success: mm.installSuccess
+                   },
+                   Qm = "endInstallTypes";
+                 this.event(xm, Qm);
+                 break
+               }
+               case u2:
+                 this.projectService.updateTypingsForProject(mm);
+                 break;
+               case D2:
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L422-L427` → after: `L125453-L125586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R125453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L125453-L125586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/369.js#L125453-L125586) · [Before (L422-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/369.js#L422-L427)

```diff
-                 })]
-               })]
-             })]
-           })
-         })
-       }))
+                   this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Skipping defunct request for: ${mm.projectName}`)
+                 }
+                 this.projectService.updateTypingsForProject(mm), this.event(mm, "setTypings");
+                 break;
+               case k2:
+                 this.projectService.watchTypingLocations(mm)
+             }
+           }
+           scheduleRequest(xm) {
+             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling request for: ${xm.projectName}`), this.activeRequestCount++, this.host.setTimeout((() => {
+               this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Sending request:${s2(xm)}`), this.installer.send(xm)
+             }), mm.requestDelayMillis, `${xm.projectName}::${xm.kind}`)
+           }
+         };
+       FZm.requestDelayMillis = 100;
+       var bZm = FZm,
+ ... (118 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/370.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/370.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87)

#### 1. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/370.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/370.js#L4-L6)

```diff
-   55607: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       handleLobbyPromoMessage: () => Kh
+   55477: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       collectImportedWorldCodePluginNames: () => cm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L8-L24` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/370.js#L8-L11) · [Before (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/370.js#L8-L24)

```diff
-     var xh = Bh(1736),
-       Vh = Bh(42960),
-       kh = Bh(933),
-       Oh = Bh(2748),
-       vh = Bh(2639),
-       Zh = Bh(1710),
-       Rh = Bh(1757),
-       nh = Bh(4009),
-       oh = Bh(790);
-     let Wh = null;
- 
-     function Th() {
-       var hh;
-       null === (hh = Wh) || void 0 === hh || hh(), Wh = null
-     }
-     const Hh = 6e5,
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(5061),
+       Xm = Qm(42942),
+       Om = Qm(55175),
+       nm = Qm.n(Om);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L27-L37` → after: `L14-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L14-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/370.js#L14-L23) · [Before (L27-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/370.js#L27-L37)

```diff
-       if (null === (0, Vh.i)(hh)) return;
-       const bh = function() {
-         Th();
-         let hh = !1,
-           bh = null;
-         const {
-           websocketUrl: Bh,
-           lobbyName: xh
-         } = vh.gameBridge.latest("connectedGame"), Vh = vh.gameBridge.subscribe("connectedGame", (hh => {
-           hh.websocketUrl === Bh && hh.lobbyName === xh || kh()
-         }));
+       return nm().isImportDeclaration(mm) && nm().isStringLiteral(mm.moduleSpecifier) && function(mm) {
+         const xm = mm.importClause;
+         if (!xm) return !0;
+         if (xm.isTypeOnly) return !1;
+         const Qm = xm.namedBindings;
+         return !(Qm && !nm().isNamespaceImport(Qm)) || !!xm.name || Qm.elements.some((mm => !mm.isTypeOnly))
+       }(mm) || nm().isExportDeclaration(mm) && mm.moduleSpecifier && nm().isStringLiteral(mm.moduleSpecifier) && function(mm) {
+         return !mm.isTypeOnly && (!mm.exportClause || !nm().isNamedExports(mm.exportClause) || 0 === mm.exportClause.elements.length || mm.exportClause.elements.some((mm => !mm.isTypeOnly)))
+       }(mm) ? mm.moduleSpecifier.text : nm().isImportEqualsDeclaration(mm) && !mm.isTypeOnly && nm().isExternalModuleReference(mm.moduleReference) && mm.moduleReference.expression && nm().isStringLiteral(mm.moduleReference.expression) ? mm.moduleReference.expression.text : nm().i … [truncated]
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L39-L64` → after: `L25-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L25-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/370.js#L25-L37) · [Before (L39-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/370.js#L39-L64)

```diff
-         function kh() {
-           var Bh;
-           hh = !0, null === (Bh = bh) || void 0 === Bh || Bh(), Vh()
-         }
-         return Wh = kh, () => {
-           if (hh) return;
-           (0, oh.h)("lobby_promo_v1"), (0, nh.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
-           const Bh = performance.now();
-           bh = (0, Rh.u)((hh => {
-             let {
-               fps: bh,
-               startMs: xh
-             } = hh;
-             xh >= Bh && (kh(), (0, nh.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", bh.toFixed(1)))
-           }))
-         }
- ... (10 more removed lines; see GitHub link above)
+     function Ym(mm, xm, Qm) {
+       if (!xm.startsWith("./") && !xm.startsWith("../")) return;
+       const Xm = ((mm.includes("/") ? mm.slice(0, mm.lastIndexOf("/") + 1) : "") + xm).split("/"),
+         Om = [];
+       for (const am of Xm)
+         if ("" !== am && "." !== am)
+           if (".." !== am) Om.push(am);
+           else {
+             if (0 === Om.length) return;
+             Om.pop()
+           } const nm = Om.join("/");
+       for (const gm of [nm, `${nm}.ts`, `${nm}.js`])
+         if (gm in Qm && !(0, am.m)(gm)) return gm
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L68-L86` → after: `L40-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L40-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/370.js#L40-L63) · [Before (L68-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/370.js#L68-L86)

```diff
-     function Kh(hh, bh) {
-       hh === Vh.d ? fh(bh) : hh === Vh.e ? function(hh) {
-         const bh = (0, Vh.i)(hh);
-         null !== bh && (Xh = !0, Bh.e(268).then((() => Bh(66791))).then((hh => {
-           let {
-             openLobbyPromoPopup: Bh
-           } = hh;
-           Bh(bh.pack)
-         })).catch((hh => {
-           console.error("Lobby promo popup failed to load", hh)
-         })))
-       }(bh) : hh === Vh.b && (Th(), Xh && Bh.e(268).then((() => Bh(66791))).then((hh => {
-         let {
-           closeLobbyPromoPopup: bh
-         } = hh;
-         bh()
- ... (3 more removed lines; see GitHub link above)
+     function cm(mm) {
+       const xm = new Set,
+         Qm = (0, Xm.d)(mm);
+       if (!Qm) return [];
+       const am = [Qm],
+         Om = new Set;
+       for (; am.length > 0;) {
+         const Qm = am.pop();
+         if (!Qm || Om.has(Qm)) continue;
+         Om.add(Qm);
+         const cm = nm().createSourceFile(Qm, mm[Qm], nm().ScriptTarget.Latest, !1),
+           Km = cm => {
+             const ym = gm(cm),
+               em = ym ? (0, Xm.r)(ym) : null;
+             if (em) xm.add(em);
+             else if (ym) {
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L88` → after: `L65-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L65-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/370.js#L65-L79) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/370.js#L88)

```diff
-   }
+   },
+   55213: mm => {
+     function xm(mm) {
+       var xm = new Error("Cannot find module '" + mm + "'");
+       throw xm.code = "MODULE_NOT_FOUND", xm
+     }
+     xm.keys = () => [], xm.resolve = xm, xm.id = 55213, mm.exports = xm
+   },
+   55205: () => {},
+   55184: () => {},
+   55215: () => {},
+   55198: () => {},
+   55193: () => {},
+   55177: () => {},
+   55211: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/371.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/371.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/371.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/371.js#L4)

```diff
-   55612: (hh, bh, Bh) => {
+   55233: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/371.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/371.js#L6)

```diff
-       openSeasonPassRewardsCreditedPopup: () => Oh
+       default: () => Sm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L8-L10` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L8-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/371.js#L8-L20) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/371.js#L8-L10)

```diff
-     var xh = Bh(1804),
-       Vh = Bh(1806),
-       kh = Bh(1364);
+     var am = Qm(54),
+       Xm = Qm(8462),
+       Om = Qm(2307),
+       nm = Qm(1349),
+       gm = Qm.n(nm),
+       Ym = Qm(1934),
+       cm = Qm(5129),
+       Km = Qm(1469),
+       ym = Qm(8440),
+       em = Qm(8487),
+       Fm = Qm(8450),
+       bm = Qm(8453),
+       Vm = Qm(1375);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L13-L31` → after: `L23-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L23-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/371.js#L23-L189) · [Before (L13-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/371.js#L13-L31)

```diff
-       xh.NotificationProvider.showCustomPopup({
-         body: bh => (0, kh.jsx)(Vh.l, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: bh
-           },
-           children: (0, kh.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: hh.map((hh => {
-               let {
-                 name: bh,
-                 amount: Bh
-               } = hh;
- ... (3 more removed lines; see GitHub link above)
+       return mm.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+     }
+ 
+     function um(mm) {
+       const xm = [];
+       for (const Om of mm.split("\n")) {
+         const mm = Om.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
+         mm && xm.push({
+           indent: mm[1].replace(/\t/g, "  ").length,
+           marker: mm[2],
+           content: mm[3]
+         })
+       }
+       let Qm = "";
+       const am = [],
+         Xm = "-" !== xm[0].marker ? "ol" : "ul";
+ ... (151 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L34-L37` → after: `L213-L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L213-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/371.js#L213-L427) · [Before (L34-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/371.js#L34-L37)

```diff
-         }),
-         unlockPointerKey: "seasonPassRewardsCredited"
-       })
-     }
+         }), [Bm, Xx]);
+         const gx = (0, am.useCallback)((mm => {
+             if (!Um.current) return;
+             const xm = Um.current.querySelectorAll(".DocsHighlight");
+             if (0 === xm.length) return;
+             const Qm = (Im + mm + xm.length) % xm.length;
+             Em(Qm), pm(Qm)
+           }), [Im]),
+           Yx = (0, am.useCallback)((mm => {
+             var xm;
+             const Qm = null === (xm = om[mm]) || void 0 === xm ? void 0 : xm.tabStep;
+             Qm && Qm === zm && (0, km.f)(Qm), mm !== Gm ? (Mm(!0), fm(mm), Em(0), Um.current && (Um.current.scrollTop = 0), Hm && pm(0)) : Mm(!lm)
+           }), [Hm, Gm, lm, zm]),
+           vx = (0, am.useCallback)((mm => {
+             var xm;
+             const Qm = Array.from((null === (xm = Um.current) || void 0 === xm ? void 0 : xm.querySelectorAll(".DocsH2, .DocsH3")) || []).find((xm => {
+ ... (199 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/372.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/372.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659)

#### 1. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/372.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/372.js#L4-L6)

```diff
-   55638: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       ensureLocalBloxdTypes: () => Xh
+   55457: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       handleLobbyPromoMessage: () => Pm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L8-L17` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/372.js#L8-L24) · [Before (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/372.js#L8-L17)

```diff
-     var xh = Bh(8351),
-       Vh = Bh(55311),
-       kh = Bh(55304),
-       Oh = Bh(42974),
-       vh = Bh(42986),
-       Zh = Bh(42993);
-     const Rh = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var am = Qm(1567),
+       Xm = Qm(42914),
+       Om = Qm(941),
+       nm = Qm(2798),
+       gm = Qm(2695),
+       Ym = Qm(1700),
+       cm = Qm(1753),
+       Km = Qm(5653),
+       ym = Qm(798);
+     let em = null;
+ 
+     function Fm() {
+       var mm;
+       null === (mm = em) || void 0 === mm || mm(), em = null
+     }
+     const bm = 6e5,
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L20` → after: `L27-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L27-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/372.js#L27-L64) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/372.js#L20)

```diff
-       return hh.replace(/^\//, "")
+       if (null === (0, Xm.i)(mm)) return;
+       const xm = function() {
+         Fm();
+         let mm = !1,
+           xm = null;
+         const {
+           websocketUrl: Qm,
+           lobbyName: am
+         } = gm.gameBridge.latest("connectedGame"), Xm = gm.gameBridge.subscribe("connectedGame", (mm => {
+           mm.websocketUrl === Qm && mm.lobbyName === am || Om()
+         }));
+ 
+         function Om() {
+           var Qm;
+           mm = !0, null === (Qm = xm) || void 0 === Qm || Qm(), Xm()
+         }
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L23-L107` → after: `L68-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L68-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/372.js#L68-L86) · [Before (L23-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/372.js#L23-L107)

```diff
-     function oh(hh) {
-       return nh((0, vh.s)(hh.name, "")).replace(/\/$/, "")
-     }
- 
-     function Wh(hh) {
-       return hh.typesVfsPath.slice(hh.typesVfsPath.lastIndexOf("/") + 1)
-     }
- 
-     function Th(hh) {
-       return JSON.stringify({
-         name: hh.specifier,
-         types: Wh(hh)
-       }, null, "\t") + "\n"
-     }
-     async function Hh(hh) {
-       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
- ... (69 more removed lines; see GitHub link above)
+     function Pm(mm, xm) {
+       mm === Xm.d ? Dm(xm) : mm === Xm.g ? function(mm) {
+         const xm = (0, Xm.i)(mm);
+         null !== xm && (um = !0, Qm.e(270).then((() => Qm(66542))).then((mm => {
+           let {
+             openLobbyPromoPopup: Qm
+           } = mm;
+           Qm(xm.pack)
+         })).catch((mm => {
+           console.error("Lobby promo popup failed to load", mm)
+         })))
+       }(xm) : mm === Xm.c && (Fm(), um && Qm.e(270).then((() => Qm(66542))).then((mm => {
+         let {
+           closeLobbyPromoPopup: xm
+         } = mm;
+         xm()
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/373.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/373.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35)

#### 1. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/373.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/373.js#L4-L6)

```diff
-   55657: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Rh
+   55466: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       openSeasonPassRewardsCreditedPopup: () => nm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L8-L156` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/373.js#L8-L10) · [Before (L8-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/373.js#L8-L156)

```diff
-     var xh = Bh(43880),
-       Vh = Bh(43896),
-       kh = Bh(43872),
-       Oh = Bh(43882),
-       vh = Bh(43951);
-     class Zh {
-       constructor(hh, bh, Bh, xh) {
-         this.name = hh, this.worldAxisForNormal = bh, this.worldAxisForFileX = Bh, this.worldAxisForFileY = xh
-       }
-     }
-     class Rh {
-       static _NearestPow2Floor(hh) {
-         return hh <= 1 ? 1 : 1 << Math.floor(Math.log2(hh))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(hh) {
-         if (!hh.isCube) return null;
- ... (133 more removed lines; see GitHub link above)
+     var am = Qm(1805),
+       Xm = Qm(1807),
+       Om = Qm(1375);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L159` → after: `L13-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L13-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/373.js#L13-L36) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/373.js#L159)

```diff
-       return hh.charCodeAt(0) + (hh.charCodeAt(1) << 8) + (hh.charCodeAt(2) << 16) + (hh.charCodeAt(3) << 24)
+       am.NotificationProvider.showCustomPopup({
+         body: xm => (0, Om.jsx)(Xm.j, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: xm
+           },
+           children: (0, Om.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: mm.map((mm => {
+               let {
+                 name: xm,
+                 amount: Qm
+               } = mm;
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/374.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/374.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936)

#### 1. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/374.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/374.js#L2)

```diff
- export const ids = [373, 374];
+ export const ids = [374];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/374.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/374.js#L4-L6)

```diff
-   55664: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       _DDSTextureLoader: () => kh
+   55482: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       ensureLocalBloxdTypes: () => um
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L8-L12` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L8-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/374.js#L8-L42) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/374.js#L8-L12)

```diff
-     var xh = Bh(43872),
-       Vh = Bh(55654);
-     class kh {
-       constructor() {
-         this.supportCascades = !0
+     var am = Qm(8491),
+       Xm = Qm(55154),
+       Om = Qm(55150),
+       nm = Qm(42927),
+       gm = Qm(42942),
+       Ym = Qm(42955);
+     const cm = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function Km(mm) {
+       return mm.replace(/^\//, "")
+     }
+ 
+     function ym(mm) {
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L14-L32` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L44-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/374.js#L44-L59) · [Before (L14-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/374.js#L14-L32)

```diff
-       loadCubeData(hh, bh, Bh, kh) {
-         const Oh = bh.NK();
-         let vh, Zh = !1,
-           Rh = 1e3;
-         if (Array.isArray(hh))
-           for (let xh = 0; xh < hh.length; xh++) {
-             const Bh = hh[xh];
-             vh = Vh.DDSTools.GetDDSInfo(Bh), bh.width = vh.width, bh.height = vh.height, Zh = (vh.isRGB || vh.isLuminance || vh.mipmapCount > 1) && bh.generateMipMaps, Oh._unpackFlipY(vh.isCompressed), Vh.DDSTools.UploadDDSLevels(Oh, bh, Bh, vh, Zh, 6, -1, xh), vh.isFourCC || 1 ! … [truncated]
-           } else {
-             const kh = hh;
-             vh = Vh.DDSTools.GetDDSInfo(kh), bh.width = vh.width, bh.height = vh.height, Bh && (vh.sphericalPolynomial = new xh.d), Zh = (vh.isRGB || vh.isLuminance || vh.mipmapCount > 1) && bh.generateMipMaps, Oh._unpackFlipY(vh.isCompressed), Vh.DDSTools.UploadDDSLevels(Oh, bh, … [truncated]
-           }
-         Oh._setCubeMapTextureParams(bh, Zh, Rh), bh.isReady = !0, bh.onLoadedObservable.notifyObservers(bh), bh.onLoadedObservable.clear(), kh && kh({
-           isDDS: !0,
-           width: bh.width,
-           info: vh,
- ... (3 more removed lines; see GitHub link above)
+       return Qm
+     }
+     async function Vm(mm, xm, Qm) {
+       const am = ym(xm),
+         Xm = await (0, Ym.j)(mm, am);
+       if (!Xm) return;
+       const Om = new Set([em(xm), "package.json"]);
+       if (Qm)
+         for (const Ym of Object.keys(xm.files)) Om.add(Ym);
+       const nm = await bm(Xm),
+         gm = new Set;
+       for (const ym of nm) {
+         if (Om.has(ym)) continue;
+         await (0, Ym.w)(mm, `${am}/${ym}`);
+         const xm = ym.split("/");
+         for (let mm = 1; mm < xm.length; mm++) gm.add(xm.slice(0, mm).join("/"))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L34-L39` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L61-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/374.js#L61-L66) · [Before (L34-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/374.js#L34-L39)

```diff
-       loadData(hh, bh, Bh) {
-         const xh = Vh.DDSTools.GetDDSInfo(hh),
-           kh = (xh.isRGB || xh.isLuminance || xh.mipmapCount > 1) && bh.generateMipMaps && Math.max(xh.width, xh.height) >> xh.mipmapCount - 1 === 1;
-         Bh(xh.width, xh.height, kh, xh.isFourCC, (() => {
-           Vh.DDSTools.UploadDDSLevels(bh.NK(), bh, hh, xh, kh, 1)
-         }))
+       const cm = [...gm].sort(((mm, xm) => xm.split("/").length - mm.split("/").length));
+       for (const ym of cm) try {
+         await (0, Ym.w)(mm, `${am}/${ym}`)
+       } catch (Km) {
+         if (Km instanceof DOMException && "InvalidModificationError" === Km.name) continue;
+         throw Km
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L198` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L71-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/374.js#L71-L94) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/374.js#L198)

```diff
-       return hh.charCodeAt(0) + (hh.charCodeAt(1) << 8) + (hh.charCodeAt(2) << 16) + (hh.charCodeAt(3) << 24)
+       const xm = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const am of Object.values(nm.e)) xm[am.specifier] = [`.${am.typesVfsPath}`];
+       const Qm = [];
+       for (const am of mm)
+         for (const mm of Object.keys(am.files)) Qm.push(Km((0, gm.t)(am.name, mm)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+           noEmit: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L200-L466` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L96-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/374.js#L96-L107) · [Before (L200-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/374.js#L200-L466)

```diff
-     const nh = Rh("DXT1"),
-       oh = Rh("DXT3"),
-       Wh = Rh("DXT5"),
-       Th = Rh("DX10");
-     class Hh {
-       static GetDDSInfo(hh) {
-         const bh = new Int32Array(hh.buffer, hh.byteOffset, 31),
-           Bh = new Int32Array(hh.buffer, hh.byteOffset, 35);
-         let xh = 1;
-         bh[2] & vh && (xh = Math.max(1, bh[7]));
-         const Vh = bh[21],
-           kh = Vh === Th ? Bh[32] : 0;
-         let Oh = 0;
-         switch (Vh) {
-           case 113:
-             Oh = 2;
- ... (251 more removed lines; see GitHub link above)
+     async function um(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const Qm = new Set(xm.map((mm => mm.name))),
+         em = Object.values(nm.e).flatMap((xm => {
+           const am = Km(xm.typesVfsPath),
+             Xm = `${ym(xm)}/package.json`;
+           return [...Qm.has(xm.name) ? Object.entries(xm.files).map((Qm => {
+             let [am, Xm] = Qm;
+             return (0, Ym.C)(mm, Km((0, gm.t)(xm.name, am)), Xm)
+           })) : [], (0, Ym.C)(mm, am, xm.types), (0, Ym.C)(mm, Xm, Fm(xm))]
+         }));
+       await Promise.all([(0, Ym.C)(mm, "node_modules/@bloxd/index.d.ts", am.default), (0, Ym.C)(mm, "node_modules/@bloxd/globals.d.ts", Om.e), (0, Ym.C)(mm, "node_modules/@bloxd/lib.d.ts", Xm.c), (0, Ym.C)(mm, "node_modules/@bloxd/package.json", cm), (0, Ym.C)(mm, "tsconfig.json" … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/375.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/375.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L4-L1668` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/375.js#L4) · [Before (L4-L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/375.js#L4-L1668)

```diff
-   55687: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       _ENVTextureLoader: () => uh
-     });
-     var xh = Bh(43839),
-       Vh = Bh(43880),
-       kh = Bh(43896),
-       Oh = Bh(43872),
-       vh = Bh(43736),
-       Zh = Bh(43910),
-       Rh = (Bh(43992), Bh(43917)),
-       nh = Bh(44017),
-       oh = Bh(43744),
-       Wh = Bh(43755),
-       Th = Bh(43923),
-       Hh = Bh(43936),
- ... (1649 more removed lines; see GitHub link above)
+   55502: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L1673-L1865` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/375.js#L8-L12) · [Before (L1673-L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/375.js#L1673-L1865)

```diff
-     var xh = Bh(44036),
-       Vh = Bh(44113),
-       kh = Bh(43744),
-       Oh = Bh(43755),
-       vh = Bh(44163);
-     const Zh = {
-       positions: [1, 1, -1, 1, -1, -1, 1, -1],
-       indices: [0, 1, 2, 0, 2, 3]
-     };
-     class Rh {
-       constructor(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zh;
-         this._fullscreenViewport = new Vh.b(0, 0, 1, 1);
-         const Bh = bh.positions ?? Zh.positions,
-           kh = bh.indices ?? Zh.indices;
-         this.engine = hh, this._vertexBuffers = {
- ... (177 more removed lines; see GitHub link above)
+     var am = Qm(43874),
+       Xm = Qm(43891),
+       Om = Qm(43868),
+       nm = Qm(43881),
+       gm = Qm(43950);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L1877` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/375.js#L24) · [Before (L1877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/375.js#L1877)

```diff
-         hh.KBh()?.NK().flushFramebuffer();
+         mm.Vxm()?.mD().flushFramebuffer();
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L1920` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/375.js#L67) · [Before (L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/375.js#L1920)

```diff
-         const Vh = hh instanceof Float32Array ? hh : Float32Array.from(hh),
+         const Xm = mm instanceof Float32Array ? mm : Float32Array.from(mm),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L1959` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/375.js#L106) · [Before (L1959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/375.js#L1959)

```diff
-         const xh = new kh.c;
+         const am = new Om.e;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L1979` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/375.js#L126) · [Before (L1979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/375.js#L1979)

```diff
-               isNaN(Xh) && (Xh = 0), isNaN(Kh) && (Kh = 0), isNaN(mh) && (mh = 0), 0 === hh.type && (Xh /= 255, Kh /= 255, mh /= 255), hh.gammaSpace && (Xh = Math.pow((0, Vh.c)(Xh), Oh.l), Kh = Math.pow((0, Vh.c)(Kh), Oh.l), mh = Math.pow((0, Vh.c)(mh), Oh.l));
+               isNaN(um) && (um = 0), isNaN(Pm) && (Pm = 0), isNaN(tm) && (tm = 0), 0 === mm.type && (um /= 255, Pm /= 255, tm /= 255), mm.gammaSpace && (um = Math.pow((0, Xm.c)(um), nm.h), Pm = Math.pow((0, Xm.c)(Pm), nm.h), tm = Math.pow((0, Xm.c)(tm), nm.h));
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L1988` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/375.js#L135) · [Before (L1988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/375.js#L1988)

```diff
-               const lh = new vh.d(Xh, Kh, mh);
+               const Am = new gm.e(um, Pm, tm);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L1995` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/375.js#L142) · [Before (L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/375.js#L1995)

```diff
-         return xh.scaleInPlace(Th), xh.convertIncidentRadianceToIrradiance(), xh.convertIrradianceToLambertianRadiance(), kh.d.FromHarmonics(xh)
+         return am.scaleInPlace(Fm), am.convertIncidentRadianceToIrradiance(), am.convertIrradianceToLambertianRadiance(), Om.h.FromHarmonics(am)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L1998` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/375.js#L145) · [Before (L1998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/375.js#L1998)

```diff
-     Rh._FileFaces = [new Zh("right", new xh.l(1, 0, 0), new xh.l(0, 0, -1), new xh.l(0, -1, 0)), new Zh("left", new xh.l(-1, 0, 0), new xh.l(0, 0, 1), new xh.l(0, -1, 0)), new Zh("up", new xh.l(0, 1, 0), new xh.l(1, 0, 0), new xh.l(0, 0, 1)), new Zh("down", new xh.l(0, -1, 0), ne … [truncated]
+     cm._FileFaces = [new Ym("right", new am.n(1, 0, 0), new am.n(0, 0, -1), new am.n(0, -1, 0)), new Ym("left", new am.n(-1, 0, 0), new am.n(0, 0, 1), new am.n(0, -1, 0)), new Ym("up", new am.n(0, 1, 0), new am.n(1, 0, 0), new am.n(0, 0, 1)), new Ym("down", new am.n(0, -1, 0), ne … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L2000-L2008` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L147-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/375.js#L147-L149) · [Before (L2000-L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/375.js#L2000-L2008)

```diff
-   55698: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       Dispose: () => Kh,
-       DumpData: () => Xh,
-       DumpDataAsync: () => fh,
-       DumpFramebuffer: () => th,
-       DumpTools: () => mh,
-       EncodeImageAsync: () => Hh,
-       RegisterDumpTools: () => lh
+   55500: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       DDSTools: () => bm
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L2010-L2048` → after: `L151-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L151-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/375.js#L151-L190) · [Before (L2010-L2048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/375.js#L2010-L2048)

```diff
-     var xh = Bh(43917),
-       Vh = Bh(55695),
-       kh = Bh(43999),
-       Oh = Bh(43896),
-       vh = Bh(43747),
-       Zh = Bh(43759),
-       Rh = Bh(43972),
-       nh = Bh(43923);
-     let oh = null;
-     async function Wh() {
-       return oh || (oh = async function() {
-         const hh = vh.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
-         hh instanceof OffscreenCanvas && Zh.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
-         const {
-           ThinEngine: bh
-         } = await Promise.resolve().then((() => Bh(43751)));
- ... (23 more removed lines; see GitHub link above)
+     var am = Qm(43891),
+       Xm = Qm(43756),
+       Om = Qm(55502),
+       nm = Qm(43987);
+     const gm = 131072,
+       Ym = 131072;
+ 
+     function cm(mm) {
+       return mm.charCodeAt(0) + (mm.charCodeAt(1) << 8) + (mm.charCodeAt(2) << 16) + (mm.charCodeAt(3) << 24)
+     }
+     const Km = cm("DXT1"),
+       ym = cm("DXT3"),
+       em = cm("DXT5"),
+       Fm = cm("DX10");
+     class bm {
+       static GetDDSInfo(mm) {
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L2050-L2054` → after: `L192-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L192-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/375.js#L192-L211) · [Before (L2050-L2054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/375.js#L2050-L2054)

```diff
-           canvas: hh,
-           dumpEngine: {
-             engine: xh,
-             renderer: kh,
-             wrapper: Rh
+           width: xm[4],
+           height: xm[3],
+           mipmapCount: am,
+           isFourCC: 4 === (4 & xm[20]),
+           isRGB: 64 === (64 & xm[20]),
+           isLuminance: (xm[20] & Ym) === Ym,
+           isCube: 512 === (512 & xm[28]),
+           isCompressed: Xm === Km || Xm === ym || Xm === em,
+           dxgiFormat: Om,
+           textureType: nm
+         }
+       }
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(mm, xm, Qm, am, Xm, Om) {
+         const gm = new Float32Array(am),
+           Ym = new Uint16Array(Xm, Qm);
+         let cm = 0;
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L2057-L2072` → after: `L227-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L227-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/375.js#L227-L239) · [Before (L2057-L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/375.js#L2057-L2072)

```diff
-       }()), await oh
-     }
-     let Th = (() => {
-       var hh;
-       let bh, Bh = [];
-       return hh = class {
-         static async EncodeImageAsync(hh, bh, Bh, xh, Vh, Oh) {
-           const vh = await Wh(),
-             Zh = vh.dumpEngine;
-           Zh.engine.setSize(bh, Bh, !0);
-           const Rh = Zh.engine.createRawTexture(hh, bh, Bh, 5, !1, !Vh, 1);
-           return Zh.renderer.setViewport(), Zh.renderer.applyEffectWrapper(Zh.wrapper), Zh.wrapper.effect._bindTexture("textureSampler", Rh), Zh.renderer.draw(), Rh.dispose(), await new Promise(((hh, bh) => {
-             kh.h.ToBlob(vh.canvas, (Bh => {
-               Bh ? hh(Bh) : bh(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
-             }), xh, Oh)
-           }))
+         return new Uint16Array(Xm, Qm, am)
+       }
+       static _GetFloatRGBAArrayBuffer(mm, xm, Qm, am, Xm, Om) {
+         if (bm.StoreLODInAlphaChannel) {
+           const nm = new Float32Array(am),
+             gm = new Float32Array(Xm, Qm);
+           let Ym = 0;
+           for (let Qm = 0; Qm < xm; Qm++)
+             for (let xm = 0; xm < mm; xm++) {
+               const am = 4 * (xm + Qm * mm);
+               nm[Ym] = gm[am], nm[Ym + 1] = gm[am + 1], nm[Ym + 2] = gm[am + 2], nm[Ym + 3] = Om, Ym += 4
+             }
+           return nm
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L2074-L2113` → after: `L241-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L241-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/375.js#L241-L359) · [Before (L2074-L2113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/375.js#L2074-L2113)

```diff
-       }, (() => {
-         const Vh = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         bh = [nh.c], (0, xh.h)(hh, null, bh, {
-           kind: "method",
-           name: "EncodeImageAsync",
-           static: !0,
-           private: !1,
-           access: {
-             has: hh => "EncodeImageAsync" in hh,
-             get: hh => hh.EncodeImageAsync
-           },
-           metadata: Vh
-         }, null, Bh), Vh && Object.defineProperty(hh, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
- ... (24 more removed lines; see GitHub link above)
+         return new Float32Array(Xm, Qm, am)
+       }
+       static _GetFloatAsHalfFloatRGBAArrayBuffer(mm, xm, Qm, am, Xm, Om) {
+         const gm = new Uint16Array(am),
+           Ym = new Float32Array(Xm, Qm);
+         let cm = 0;
+         for (let Km = 0; Km < xm; Km++)
+           for (let xm = 0; xm < mm; xm++) gm[cm] = (0, nm.h)(Ym[cm]), gm[cm + 1] = (0, nm.h)(Ym[cm + 1]), gm[cm + 2] = (0, nm.h)(Ym[cm + 2]), bm.StoreLODInAlphaChannel ? gm[cm + 3] = (0, nm.h)(Om) : gm[cm + 3] = (0, nm.h)(Ym[cm + 3]), cm += 4;
+         return gm
+       }
+       static _GetFloatAsUIntRGBAArrayBuffer(mm, xm, Qm, Xm, Om, nm) {
+         const gm = new Uint8Array(Xm),
+           Ym = new Float32Array(Om, Qm);
+         let cm = 0;
+         for (let Km = 0; Km < xm; Km++)
+           for (let xm = 0; xm < mm; xm++) {
+ ... (103 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L2115` → after: `L361-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L361-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/375.js#L361-L426) · [Before (L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/375.js#L2115)

```diff
-         Bh = hh
+         var hm;
+         const Um = bm._ExtractLongWordOrder(tm[23]),
+           Nm = bm._ExtractLongWordOrder(tm[24]),
+           wm = bm._ExtractLongWordOrder(tm[25]),
+           Im = bm._ExtractLongWordOrder(tm[26]);
+         fm && (dm = mm._getRGBABufferInternalSizedFormat(am.textureType)), Sm = 1, tm[2] & gm && !1 !== nm && (Sm = Math.max(1, tm[7]));
+         const Em = Vm || 0,
+           Bm = mm.getCaps();
+         for (let Xm = Em; Xm < Ym; Xm++) {
+           for (Am = tm[4], Zm = tm[3], Tm = 0; Tm < Sm; ++Tm) {
+             if (-1 === cm || cm === Tm) {
+               const Om = -1 === cm ? Tm : 0;
+               if (!am.isCompressed && am.isFourCC) {
+                 xm.format = 5, rm = Am * Zm * 4;
+                 let am = null;
+                 if (mm._badOS || mm._badDesktopOS || !Bm.textureHalfFloat && !Bm.textureFloat) 128 === Gm ? (am = bm._GetFloatAsUIntRGBAArrayBuffer(Am, Zm, Qm.byteOffset + km, rm, Qm.buffer, Om), um && 0 == Om && um.push(bm._GetFloatRGBAArrayBuffer(Am, Zm, Qm.byteOffset + km, rm, … [truncated]
+ ... (50 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/376.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/376.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/376.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/376.js#L2)

```diff
- export const ids = [376];
+ export const ids = [375, 376];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/376.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/376.js#L4)

```diff
-   55660: (hh, bh, Bh) => {
+   55514: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/376.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/376.js#L6)

```diff
-       _IESTextureLoader: () => vh
+       _DDSTextureLoader: () => Om
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L8` → after: `L8-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L8-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/376.js#L8-L195) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/376.js#L8)

```diff
-     var xh = Bh(43896);
+     var am = Qm(43868),
+       Xm = Qm(55500);
+     class Om {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(mm, xm, Qm, Om) {
+         const nm = xm.mD();
+         let gm, Ym = !1,
+           cm = 1e3;
+         if (Array.isArray(mm))
+           for (let am = 0; am < mm.length; am++) {
+             const Qm = mm[am];
+             gm = Xm.DDSTools.GetDDSInfo(Qm), xm.width = gm.width, xm.height = gm.height, Ym = (gm.isRGB || gm.isLuminance || gm.mipmapCount > 1) && xm.generateMipMaps, nm._unpackFlipY(gm.isCompressed), Xm.DDSTools.UploadDDSLevels(nm, xm, Qm, gm, Ym, 6, -1, am), gm.isFourCC || 1 ! … [truncated]
+           } else {
+             const Om = mm;
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L11` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/376.js#L198) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/376.js#L11)

```diff
-       return hh.split(" ").filter((hh => "" !== hh)).map((hh => parseFloat(hh)))
+       return mm.charCodeAt(0) + (mm.charCodeAt(1) << 8) + (mm.charCodeAt(2) << 16) + (mm.charCodeAt(3) << 24)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L13-L17` → after: `L200-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L200-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/376.js#L200-L465) · [Before (L13-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/376.js#L13-L17)

```diff
- 
-     function kh(hh, bh, Bh) {
-       for (; Bh.length !== bh;) {
-         const bh = Vh(hh.lines[hh.index++]);
-         Bh.push(...bh)
+     const Km = cm("DXT1"),
+       ym = cm("DXT3"),
+       em = cm("DXT5"),
+       Fm = cm("DX10");
+     class bm {
+       static GetDDSInfo(mm) {
+         const xm = new Int32Array(mm.buffer, mm.byteOffset, 31),
+           Qm = new Int32Array(mm.buffer, mm.byteOffset, 35);
+         let am = 1;
+         xm[2] & gm && (am = Math.max(1, xm[7]));
+         const Xm = xm[21],
+           Om = Xm === Fm ? Qm[32] : 0;
+         let nm = 0;
+         switch (Xm) {
+           case 113:
+             nm = 2;
+ ... (250 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L20-L101` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/376.js#L468) · [Before (L20-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/376.js#L20-L101)

```diff
- 
-     function Oh(hh, bh, Bh) {
-       let Vh = 0,
-         kh = 0,
-         Oh = 0,
-         vh = 0,
-         Zh = 0,
-         Rh = 0;
-       for (let xh = 0; xh < hh.numberOfHorizontalAngles - 1; xh++)
-         if (Bh < hh.horizontalAngles[xh + 1] || xh === hh.numberOfHorizontalAngles - 2) {
-           kh = xh, Oh = hh.horizontalAngles[xh], vh = hh.horizontalAngles[xh + 1];
-           break
-         } for (let xh = 0; xh < hh.numberOfVerticalAngles - 1; xh++)
-         if (bh < hh.verticalAngles[xh + 1] || xh === hh.numberOfVerticalAngles - 2) {
-           Vh = xh, Zh = hh.verticalAngles[xh], Rh = hh.verticalAngles[xh + 1];
-           break
- ... (66 more removed lines; see GitHub link above)
+     bm.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/377.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/377.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L4)

```diff
-   55671: (hh, bh, Bh) => {
+   55532: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L6)

```diff
-       _BasisTextureLoader: () => Kh
+       _ENVTextureLoader: () => mx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L8-L11` → after: `L8-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L8-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L8-L553) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L8-L11)

```diff
-     var xh, Vh = Bh(43999),
-       kh = Bh(43759),
-       Oh = Bh(55679),
-       vh = Bh(43736);
+     var am = Qm(43837),
+       Xm = Qm(43874),
+       Om = Qm(43891),
+       nm = Qm(43868),
+       gm = Qm(43734),
+       Ym = Qm(43912),
+       cm = (Qm(43994), Qm(43914)),
+       Km = Qm(44014),
+       ym = Qm(43736),
+       em = Qm(43753),
+       Fm = Qm(43921),
+       bm = Qm(43934),
+       Vm = Qm(43903),
+       Dm = Qm(43796),
+       um = Qm(55535);
+     let Pm = (() => {
+ ... (530 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L14-L43` → after: `L556-L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L556-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L556-L759) · [Before (L14-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L14-L43)

```diff
-       const hh = 0,
-         bh = 1,
-         Bh = 2,
-         xh = 3,
-         Vh = 6,
-         kh = 8,
-         Oh = 9,
-         vh = 10,
-         Zh = 14;
-       let Rh = null;
- 
-       function nh(hh, bh, Bh, xh, Vh) {
-         const kh = hh.getImageTranscodedSizeInBytes(bh, Bh, xh);
-         let Oh = new Uint8Array(kh);
-         if (!hh.transcodeImage(Oh, bh, Bh, xh, 1, 0)) return null;
-         if (Vh) {
- ... (14 more removed lines; see GitHub link above)
+       tm || (tm = !0, Dm.d.prototype.setTextureFromPostProcess = function(mm, xm, Qm) {
+         let am = null;
+         xm && (xm._forcedOutputTexture ? am = xm._forcedOutputTexture : xm._textures.data[xm._currentRenderTextureInd] && (am = xm._textures.data[xm._currentRenderTextureInd])), this._bindTexture(mm, am?.texture ?? null, Qm)
+       }, Dm.d.prototype.setTextureFromPostProcessOutput = function(mm, xm, Qm) {
+         this._bindTexture(mm, xm?._outputTexture?.texture ?? null, Qm)
+       }, em.b.prototype.setTextureFromPostProcess = function(mm, xm) {
+         this._engine.setTextureFromPostProcess(this._samplers[mm], xm, mm)
+       }, em.b.prototype.setTextureFromPostProcessOutput = function(mm, xm) {
+         this._engine.setTextureFromPostProcessOutput(this._samplers[mm], xm, mm)
+       }, (0, Vm.g)("BABYLON.PostProcess", Pm))
+     }
+     var Am = Qm(43756),
+       Zm = Qm(55524),
+       km = Qm(44039),
+       om = Qm(44022),
+       Sm = Qm(44053),
+ ... (188 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L45-L46` → after: `L761-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L761-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L761-L782) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L45-L46)

```diff
-             return kh
-           }(Oh, 0, hh.getImageWidth(bh, Bh) + 3 & -4, hh.getImageHeight(bh, Bh) + 3 & -4)
+             } else if (!xm.isReady(!0)) {
+               Qm = !1;
+               continue
+             }
+             let am = xm._edgesRenderer,
+               Xm = xm.hasThinInstances;
+             if (xm.isAnInstance) {
+               const mm = xm.sourceMesh;
+               mm.edgesShareWithInstances && mm._edgesRenderer?.isEnabled && (am = mm._edgesRenderer, Xm = !0)
+             } else xm.hasInstances && xm.edgesShareWithInstances && (Xm = !0);
+             !this.customRenderFunction && this.renderOpaqueMeshes && am?.isEnabled && (am.isReady(Xm) || (Qm = !1))
+           }
+           if (this.renderParticles && mm.particlesEnabled) {
+             const xm = this.particleSystemList || mm.particleSystems;
+             for (const mm of xm) mm.isReady() || (Qm = !1)
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L48` → after: `L784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L784) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L48)

```diff
-         return Oh
+         return this._engine.currentRenderPassId = xm, Qm
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L50-L85` → after: `L786-L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L786-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L786-L820) · [Before (L50-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L50-L85)

```diff
-       onmessage = oh => {
-         if ("init" === oh.data.action) {
-           if (oh.data.url) try {
-             importScripts(oh.data.url)
-           } catch (Wh) {
-             postMessage({
-               action: "error",
-               error: Wh
-             })
-           }
-           Rh || (Rh = BASIS({
-             wasmBinary: oh.data.wasmBinary
-           })), null !== Rh && Rh.then((hh => {
-             BASIS = hh, hh.initializeBasis(), postMessage({
-               action: "init"
-             })
- ... (20 more removed lines; see GitHub link above)
+       _prepareRenderingManager() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Qm = this._scene;
+         let am, Xm, Om = null;
+         const nm = this.renderList ? this.renderList : Qm.frameGraph ? Qm.meshes : Qm.getActiveMeshes().data,
+           gm = this.renderList || Qm.frameGraph ? nm.length : Qm.getActiveMeshes().length;
+         if (this.getCustomRenderList && (Om = this.getCustomRenderList(mm, nm, gm)), Om) am = Om.length, Xm = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !xm && !this._engine.isWebGPU) return nm;
+           this._defaultRenderListPrepared = !0, Om = nm, am = gm, Xm = !this.renderList || this.forceLayerMaskCheck
+         }
+         const Ym = Qm.activeCamera,
+           cm = this.cameraForLOD ?? Ym,
+           Km = Qm.getBoundingBoxRenderer?.();
+         if (Qm._activeMeshesFrozen && this._isFrozen) {
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L87-L91` → after: `L822-L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L822-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L822-L824) · [Before (L87-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L87-L91)

```diff
-                 xh.push(bh)
-               }
-               return {
-                 hasAlpha: bh,
-                 images: xh
+               } else if (!am.isReady(0 === this.refreshRate)) {
+                 this.resetRefreshCounter();
+                 continue
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L93-L114` → after: `L826-L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L826-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L826-L838) · [Before (L93-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L93-L114)

```diff
-             }(Th);
-           let th = oh.data.ignoreSupportedFormats ? null : function(Rh, nh) {
-               let oh = null;
-               Rh.supportedCompressionFormats && (oh = Rh.supportedCompressionFormats.astc ? vh : Rh.supportedCompressionFormats.bc7 ? Vh : Rh.supportedCompressionFormats.s3tc ? nh.hasAlpha ? xh : Bh : Rh.supportedCompressionFormats.pvrtc ? nh.hasAlpha ? Oh : kh : Rh.supportedComp … [truncated]
-               return oh
-             }(oh.data.config, Hh),
-             fh = !1;
-           null === th && (fh = !0, th = Hh.hasAlpha ? xh : Bh);
-           let Xh = !0;
-           Th.startTranscoding() || (Xh = !1);
-           const Kh = [];
-           for (let hh = 0; hh < Hh.images.length && Xh; hh++) {
-             const bh = Hh.images[hh];
-             if (void 0 === Rh.loadSingleImage || Rh.loadSingleImage === hh) {
-               let Bh = bh.levels.length;
-               !1 === Rh.loadMipmapLevels && (Bh = 1);
- ... (6 more removed lines; see GitHub link above)
+               let Om, nm;
+               if (cm) {
+                 const mm = am._internalAbstractMeshDataInfo._currentLOD.get(cm);
+                 mm && mm[1] === xm ? Om = mm[0] : (Om = Qm.customLODSelector ? Qm.customLODSelector(am, cm) : am.getLOD(cm), mm ? (mm[0] = Om, mm[1] = xm) : am._internalAbstractMeshDataInfo._currentLOD.set(cm, [Om, xm]))
+               } else Om = am;
+               if (!Om) continue;
+               if (Om !== am && 0 !== Om.billboardMode && Om.computeWorldMatrix(), Om._preActivateForIntermediateRendering(mm), nm = !(!Xm || !Ym) && 0 === (am.layerMask & Ym.layerMask), am.isEnabled() && am.isVisible && am.uxm && !nm) {
+                 if (this._activeMeshes.push(am), Om._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Om !== am && Om._activate(mm, !0), this.enableBoundingBoxRendering && Km && Km._preActiveMesh(am), am._activate(mm, !0) && am.uxm.length) {
+                   am.isAnInstance ? am._internalAbstractMeshDataInfo._actAsRegularMesh && (Om = am) : Om._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Om._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Qm._prepareSkeleton(Om);
+                   for (let mm = 0; mm < Om.uxm.length; mm++) {
+                     const xm = Om.uxm[mm];
+                     this.enableBoundingBoxRendering && Km && Km._evaluateSubMesh(am, xm), this._renderingManager.dispatch(xm, Om)
+                   }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L116` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L840) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L116)

```diff
-                 Bh.transcodedPixels = Vh, Kh.push(Bh.transcodedPixels.buffer)
+                 am._postActivate()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L133-L180` → after: `L862-L1240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L862-L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L862-L1240) · [Before (L133-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L133-L180)

```diff
-     }! function(hh) {
-       hh[hh.cTFETC1 = 0] = "cTFETC1", hh[hh.cTFETC2 = 1] = "cTFETC2", hh[hh.cTFBC1 = 2] = "cTFBC1", hh[hh.cTFBC3 = 3] = "cTFBC3", hh[hh.cTFBC4 = 4] = "cTFBC4", hh[hh.cTFBC5 = 5] = "cTFBC5", hh[hh.cTFBC7 = 6] = "cTFBC7", hh[hh.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", hh[hh.cTFPVR … [truncated]
-     }(xh || (xh = {}));
-     const Rh = {
-       JSModuleURL: `${Vh.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
-       WasmModuleURL: `${Vh.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
-     };
-     let nh = null,
-       oh = null,
-       Wh = 0;
-     const Th = async () => (nh || (nh = new Promise(((hh, bh) => {
-       oh ? hh(oh) : Vh.h.LoadFileAsync(Vh.h.GetBabylonScriptURL(Rh.WasmModuleURL)).then((Bh => {
-         if ("function" !== typeof URL) return bh("Basis transcoder requires an environment with a URL constructor");
-         const xh = URL.createObjectURL(new Blob([`(${Zh})()`], {
-           type: "application/javascript"
-         }));
- ... (32 more removed lines; see GitHub link above)
+       get renderingManager() {
+         return this._renderingManager
+       }
+       setRenderingOrder(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(mm, xm, Qm, am)
+       }
+       setRenderingAutoClearDepthStencil(mm, xm) {
+         let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           am = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(mm, xm, Qm, am), this._renderingManager._useSceneAutoClearSetup = !1
+       }
+       clone() {
+         const mm = new sm(this.name, this._scene, this.options);
+ ... (363 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L183-L191` → after: `L1507-L1579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R1507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L1507-L1579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L1507-L1579) · [Before (L183-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L183-L191)

```diff
-     }, th = (hh, bh) => {
-       let Bh = bh._gl?.TEXTURE_2D;
-       hh.isCube && (Bh = bh._gl?.TEXTURE_CUBE_MAP), bh._bindTextureDirectly(Bh, hh, !0)
-     }, fh = (hh, bh) => {
-       const Bh = hh.NK();
-       for (let Vh = 0; Vh < bh.fileInfo.images.length; Vh++) {
-         const Zh = bh.fileInfo.images[Vh].levels[0];
-         if (hh._invertVScale = hh.invertY, -1 === bh.format || bh.format === xh.cTFRGB565)
-           if (hh.type = 10, hh.format = 4, !Bh._features.basisNeedsPOT || Math.log2(Zh.width) % 1 === 0 && Math.log2(Zh.height) % 1 === 0) hh._invertVScale = !hh.invertY, hh.width = Zh.width + 3 & -4, hh.height = Zh.height + 3 & -4, hh.samplingMode = 2, th(hh, Bh), Bh._uploadData … [truncated]
+     }
+     async function qm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Em;
+       const am = mm.mD();
+       mm.format = 5, mm.type = 0, mm.generateMipMaps = !0, mm._cachedAnisotropicFilteringLevel = null, am.updateTextureSamplingMode(3, mm), await Lm(mm, xm, !0, Qm), mm.isReady = !0
+     }
+     async function zm(mm, xm, Qm) {
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Em,
+         Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const Om = mm.mD(),
+         nm = new gm.c(Om, 5),
+         cm = new Ym.d(Om, nm);
+       mm._irradianceTexture = cm, cm._dominantDirection = Xm, nm.isCube = !0, nm.format = 5, nm.type = 0, nm.generateMipMaps = !0, nm._cachedAnisotropicFilteringLevel = null, nm.generateMipMaps = !0, nm.width = Qm, nm.height = Qm, Om.updateTextureSamplingMode(3, nm), await Lm(nm, … [truncated]
+     }
+     async function Lm(mm, xm, Xm) {
+       let nm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Em;
+ ... (57 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L193-L195` → after: `L1581-L1589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R1581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L1581-L1589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L1581-L1589) · [Before (L193-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L193-L195)

```diff
-             const bh = new vh.c(Bh, 2);
-             hh._invertVScale = hh.invertY, bh.type = 10, bh.format = 4, bh.width = Zh.width + 3 & -4, bh.height = Zh.height + 3 & -4, th(bh, Bh), Bh._uploadDataToTextureDirectly(bh, new Uint16Array(Zh.transcodedPixels.buffer), Vh, 0, 4, !0), Bh._rescaleTexture(bh, hh, Bh.scenes[0 … [truncated]
-               Bh._releaseTexture(bh), th(hh, Bh)
+             const xm = new Image;
+             xm.src = Ym, cm = new Promise(((Xm, Om) => {
+               xm.onload = () => {
+                 jm(xm, Km, ym, Fm, Ym, am, Qm, em, Vm, bm, mm).then((() => Xm())).catch((mm => {
+                   Om(mm)
+                 }))
+               }, xm.onerror = mm => {
+                 Om(mm)
+               }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L198-L206` → after: `L1592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R1592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L1592) · [Before (L198-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L198-L206)

```diff
-         else {
-           hh.width = Zh.width, hh.height = Zh.height, hh.generateMipMaps = bh.fileInfo.images[Vh].levels.length > 1;
-           const xh = Xh.GetInternalFormatFromBasisFormat(bh.format, Bh);
-           hh.format = xh, th(hh, Bh);
-           const vh = bh.fileInfo.images[Vh].levels;
-           for (let bh = 0; bh < vh.length; bh++) {
-             const kh = vh[bh];
-             Bh._uploadCompressedDataToTextureDirectly(hh, xh, kh.width, kh.height, kh.transcodedPixels, Vh, bh)
-           }!Bh._features.basisNeedsPOT || Math.log2(hh.width) % 1 === 0 && Math.log2(hh.height) % 1 === 0 || (kh.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with  … [truncated]
+           tm.push(cm)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L208-L212` → after: `L1594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R1594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L1594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L1594) · [Before (L208-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L208-L212)

```diff
-       }
-     }, Xh = {
-       JSModuleURL: Rh.JSModuleURL,
-       WasmModuleURL: Rh.WasmModuleURL,
-       GetInternalFormatFromBasisFormat: (hh, bh) => {
+       if (await Promise.all(tm), xm.length < cm) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L214-L225` → after: `L1596-L1600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L1596-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L1596-L1600) · [Before (L214-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L214-L225)

```diff
-         switch (hh) {
-           case xh.cTFETC1:
-             Bh = 36196;
-             break;
-           case xh.cTFBC1:
-             Bh = 33776;
-             break;
-           case xh.cTFBC4:
-             Bh = 33779;
-             break;
-           case xh.cTFASTC_4x4:
-             Bh = 37808;
+         const am = Math.pow(2, cm - 1 - xm.length),
+           Xm = am * am * 4;
+         switch (mm.type) {
+           case 0:
+             Qm = new Uint8Array(Xm);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L227-L228` → after: `L1602-L1603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R1602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L1602-L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L1602-L1603) · [Before (L227-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L227-L228)

```diff
-           case xh.cTFETC2:
-             Bh = 37496;
+           case 2:
+             Qm = new Uint16Array(Xm);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L230-L231` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R1605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L1605-L1606) · [Before (L230-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L230-L231)

```diff
-           case xh.cTFBC7:
-             Bh = 36492
+           case 1:
+             Qm = new Float32Array(Xm)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L233-L238` → after: `L1608-L1625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R1608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L1608-L1625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L1608-L1625) · [Before (L233-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L233-L238)

```diff
-         if (void 0 === Bh) throw "The chosen Basis transcoder format is not currently supported";
-         return Bh
-       },
-       TranscodeAsync: Hh,
-       LoadTextureFromTranscodeResult: fh
-     };
+         for (let Om = xm.length; Om < cm; Om++)
+           for (let xm = 0; xm < 6; xm++) Km._uploadArrayBufferViewToTexture(bm?.texture || mm, Qm, xm, Om)
+       }
+       if (bm) {
+         const xm = mm._irradianceTexture;
+         mm._irradianceTexture = null, Km._releaseTexture(mm), bm._swapAndDie(mm), mm._irradianceTexture = xm
+       }
+       Fm && Fm.dispose(), em && (mm._lodTextureHigh && mm._lodTextureHigh._texture && (mm._lodTextureHigh._texture.isReady = !0), mm._lodTextureMid && mm._lodTextureMid._texture && (mm._lodTextureMid._texture.isReady = !0), mm._lodTextureLow && mm._lodTextureLow._texture && (mm._ … [truncated]
+     }
+ 
+     function Cm(mm, xm) {
+       const Qm = (xm = lm(xm)).irradiance;
+       if (!Qm) return;
+       const am = new nm.h;
+       Xm.n.FromArrayToRef(Qm.x, 0, am.x), Xm.n.FromArrayToRef(Qm.y, 0, am.y), Xm.n.FromArrayToRef(Qm.z, 0, am.z), Xm.n.FromArrayToRef(Qm.xx, 0, am.xx), Xm.n.FromArrayToRef(Qm.yy, 0, am.yy), Xm.n.FromArrayToRef(Qm.zz, 0, am.zz), Xm.n.FromArrayToRef(Qm.yz, 0, am.yz), Xm.n.FromArray … [truncated]
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L245-L253` → after: `L1632-L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R1632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L1632-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L1632-L1898) · [Before (L245-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L245-L253)

```diff
-         const Oh = bh.NK().getCaps(),
-           vh = {
-             supportedCompressionFormats: {
-               etc1: !!Oh.etc1,
-               s3tc: !!Oh.s3tc,
-               pvrtc: !!Oh.pvrtc,
-               etc2: !!Oh.etc2,
-               astc: !!Oh.astc,
-               bc7: !!Oh.bptc
+         const Om = pm(mm);
+         if (Om) {
+           xm.width = Om.width, xm.height = Om.width;
+           try {
+             Hm || (Hm = !0, Ym.d.prototype._sphericalPolynomialTargetSize = 0, Ym.d.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(Ym.d.prototype, "sphericalPolynomial", {
+               get: function() {
+                 if (this._texture) {
+                   if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+                   if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Rm.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolyno … [truncated]
+                     this._texture._sphericalPolynomial = mm, this._texture._sphericalPolynomialComputed = !0
+                   }))), null
+                 }
+                 return null
+               },
+ ... (251 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L255-L260` → after: `L1900-L1913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R1900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L1900-L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L1900-L1913) · [Before (L255-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L255-L260)

```diff
-           };
-         Hh(hh, vh).then((hh => {
-           const Bh = hh.fileInfo.images[0].levels.length > 1 && bh.generateMipMaps;
-           fh(bh, hh), bh.NK()._setCubeMapTextureParams(bh, Bh), bh.isReady = !0, bh.onLoadedObservable.notifyObservers(bh), bh.onLoadedObservable.clear(), xh && xh()
-         })).catch((hh => {
-           Vh.h.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), bh.isReady = !0, kh && kh(hh)
+             const em = {
+               size: ym,
+               right: Om,
+               left: Xm,
+               up: nm,
+               down: Ym,
+               front: cm,
+               back: Km,
+               format: 5,
+               type: Xm instanceof Float32Array ? 1 : 0,
+               gammaSpace: bm
+             };
+             mm(this.ConvertCubeMapToSphericalPolynomial(em))
+           }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L263-L264` → after: `L1916-L1952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R1916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L1916-L1952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L1916-L1952) · [Before (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L263-L264)

```diff
-       loadData(hh, bh, Bh) {
-         const xh = bh.NK().getCaps(),
+       static _AreaElement(mm, xm) {
+         return Math.atan2(mm * xm, Math.sqrt(mm * mm + xm * xm + 1))
+       }
+       static _DownsampleFace(mm, xm, Qm, am) {
+         const Xm = mm instanceof Float32Array ? mm : Float32Array.from(mm),
+           Om = Qm * Qm * am,
+           nm = new Float32Array(Om),
+           gm = xm / Qm,
+           Ym = 1 / (gm * gm);
+         for (let Km = 0; Km < Qm; Km++) {
+           const mm = Math.floor(Km * gm),
+             Om = Math.floor((Km + 1) * gm);
+           for (let cm = 0; cm < Qm; cm++) {
+             const ym = Math.floor(cm * gm),
+               em = Math.floor((cm + 1) * gm),
+               Fm = (Km * Qm + cm) * am;
+ ... (21 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L266-L272` → after: `L1954-L1989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R1954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L1954-L1989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L1954-L1989) · [Before (L266-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L266-L272)

```diff
-             supportedCompressionFormats: {
-               etc1: !!xh.etc1,
-               s3tc: !!xh.s3tc,
-               pvrtc: !!xh.pvrtc,
-               etc2: !!xh.etc2,
-               astc: !!xh.astc,
-               bc7: !!xh.bptc
+             ...mm,
+             ...Xm,
+             size: Qm
+           }
+         }
+         const am = new Om.e;
+         let Ym = 0;
+         const cm = 2 / mm.size,
+           Km = cm,
+           ym = .5 * cm,
+           em = ym - 1;
+         for (let Om = 0; Om < 6; Om++) {
+           const xm = this._FileFaces[Om],
+             Qm = mm[xm.name];
+           let Fm = em;
+           const bm = 5 === mm.format ? 4 : 3;
+ ... (20 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L274-L279` → after: `L1991-L2071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R1991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L1991-L2071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L1991-L2071) · [Before (L274-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L274-L279)

```diff
-           };
-         Hh(hh, kh).then((hh => {
-           const xh = hh.fileInfo.images[0].levels[0],
-             Vh = hh.fileInfo.images[0].levels.length > 1 && bh.generateMipMaps;
-           Bh(xh.width, xh.height, Vh, -1 !== hh.format, (() => {
-             fh(bh, hh)
+             Fm += Km
+           }
+         }
+         const Fm = 6 * (4 * Math.PI) / 6 / Ym;
+         return am.scaleInPlace(Fm), am.convertIncidentRadianceToIrradiance(), am.convertIrradianceToLambertianRadiance(), Om.h.FromHarmonics(am)
+       }
+     }
+     cm._FileFaces = [new Ym("right", new am.n(1, 0, 0), new am.n(0, 0, -1), new am.n(0, -1, 0)), new Ym("left", new am.n(-1, 0, 0), new am.n(0, 0, 1), new am.n(0, -1, 0)), new Ym("up", new am.n(0, 1, 0), new am.n(1, 0, 0), new am.n(0, 0, 1)), new Ym("down", new am.n(0, -1, 0), ne … [truncated]
+   },
+   55541: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       Dispose: () => Pm,
+       DumpData: () => um,
+       DumpDataAsync: () => Dm,
+       DumpFramebuffer: () => Vm,
+       DumpTools: () => tm,
+ ... (65 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L281-L283` → after: `L2073-L2115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R2073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L2073-L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/377.js#L2073-L2115) · [Before (L281-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/377.js#L281-L283)

```diff
-         })).catch((hh => {
-           Vh.h.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Vh.h.Warn(`Failed to transcode Basis file: ${hh}`), Bh(0, 0, !1, !1, (() => {}), !0)
-         }))
+         }
+       }, (() => {
+         const Xm = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         xm = [Km.f], (0, am.i)(mm, null, xm, {
+           kind: "method",
+           name: "EncodeImageAsync",
+           static: !0,
+           private: !1,
+           access: {
+             has: mm => "EncodeImageAsync" in mm,
+             get: mm => mm.EncodeImageAsync
+           },
+           metadata: Xm
+         }, null, Qm), Xm && Object.defineProperty(mm, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/378.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/378.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/378.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/378.js#L4-L6)

```diff
-   55679: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => mh
+   55511: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       _IESTextureLoader: () => gm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L8-L18` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/378.js#L8) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/378.js#L8-L18)

```diff
-     var xh = Bh(43917),
-       Vh = Bh(43923),
-       kh = Bh(43744),
-       Oh = Bh(43880),
-       vh = Bh(43910),
-       Zh = Bh(43903),
-       Rh = Bh(43788),
-       nh = Bh(43799),
-       oh = Bh(44012),
-       Wh = Bh(44086),
-       Th = Bh(43972);
+     var am = Qm(43891);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L20-L44` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/378.js#L10-L11) · [Before (L20-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/378.js#L20-L44)

```diff
-     function Hh(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const xh = bh.width,
-         Vh = bh.height;
-       if (hh instanceof Float32Array) {
-         let bh = hh.byteLength / hh.BYTES_PER_ELEMENT;
-         const Bh = new Uint8Array(bh);
-         for (; --bh >= 0;) {
-           let xh = hh[bh];
-           xh < 0 ? xh = 0 : xh > 1 && (xh = 1), Bh[bh] = 255 * xh
-         }
-         hh = Bh
-       }
-       const kh = document.createElement("canvas");
-       kh.width = xh, kh.height = Vh;
-       const Oh = kh.getContext("2d");
- ... (9 more removed lines; see GitHub link above)
+     function Xm(mm) {
+       return mm.split(" ").filter((mm => "" !== mm)).map((mm => parseFloat(mm)))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L47-L53` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L14-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/378.js#L14-L18) · [Before (L47-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/378.js#L47-L53)

```diff
-     function th(hh) {
-       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const xh = hh.getInternalTexture();
-       if (!xh) return null;
-       const Vh = hh._readPixelsSync(bh, Bh);
-       return Vh ? Hh(Vh, hh.getSize(), xh.invertY) : null
+     function Om(mm, xm, Qm) {
+       for (; Qm.length !== xm;) {
+         const xm = Xm(mm.lines[mm.index++]);
+         Qm.push(...xm)
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L55-L61` → after: `L20-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L20-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/378.js#L20-L44) · [Before (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/378.js#L55-L61)

```diff
-     async function fh(hh) {
-       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const xh = hh.getInternalTexture();
-       if (!xh) return null;
-       const Vh = await hh.readPixels(bh, Bh);
-       return Vh ? Hh(Vh, hh.getSize(), xh.invertY) : null
+ 
+     function nm(mm, xm, Qm) {
+       let Xm = 0,
+         Om = 0,
+         nm = 0,
+         gm = 0,
+         Ym = 0,
+         cm = 0;
+       for (let am = 0; am < mm.numberOfHorizontalAngles - 1; am++)
+         if (Qm < mm.horizontalAngles[am + 1] || am === mm.numberOfHorizontalAngles - 2) {
+           Om = am, nm = mm.horizontalAngles[am], gm = mm.horizontalAngles[am + 1];
+           break
+         } for (let am = 0; am < mm.numberOfVerticalAngles - 1; am++)
+         if (xm < mm.verticalAngles[am + 1] || am === mm.numberOfVerticalAngles - 2) {
+           Xm = am, Ym = mm.verticalAngles[am], cm = mm.verticalAngles[am + 1];
+           break
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L63-L134` → after: `L46-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L46-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/378.js#L46-L57) · [Before (L63-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/378.js#L63-L134)

```diff
-     var Xh = Bh(44246),
-       Kh = Bh(43936);
-     let mh = (() => {
-       var hh;
-       let bh, Bh, Hh, mh, wh, lh, Ch, ih, Yh, Qh, Lh, ph, dh, Ih = vh.c,
-         Jh = [],
-         Sh = [],
-         ah = [],
-         Nh = [],
-         gh = [],
-         Fh = [],
-         sh = [],
-         qh = [],
-         zh = [],
-         ch = [],
-         Dh = [],
- ... (56 more removed lines; see GitHub link above)
+     class gm {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(mm, xm, Qm) {
+         const am = function(mm) {
+           const xm = {
+               lines: new TextDecoder("utf-8").decode(mm).split("\n"),
+               index: 0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L136-L140` → after: `L59-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L59-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/378.js#L59-L65) · [Before (L136-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/378.js#L136-L140)

```diff
-             Lh = (bh, Bh) => {
-               this._loadingError = !0, this._errorObject = {
-                 message: bh,
-                 exception: Bh
-               }, oh && oh(bh, Bh), hh.OnTextureLoadErrorObservable.notifyObservers(this)
+             Qm = {
+               version: xm.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L142-L158` → after: `L67-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L67-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/378.js#L67-L88) · [Before (L142-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/378.js#L142-L158)

```diff
-           if (!this.url && !lh) return this._delayedOnLoad = Qh, void(this._delayedOnError = Lh);
-           if (this._texture = lh ?? this._getFromCache(this.url, vh, Zh, this._invertY, wh, this.isCube), this._texture)
-             if (this._texture.isReady) nh.d.SetImmediate((() => Qh()));
-             else {
-               const hh = this._texture.onLoadedObservable.add(Qh);
-               this._texture.onErrorObservable.add((bh => {
-                 Lh(bh.message, bh.exception), this._texture?.onLoadedObservable.remove(hh)
-               }))
-             }
-           else if (ih && ih.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = Qh, this._delayedOnError = Lh;
-           else {
-             try {
-               this._texture = Yh.createTexture(this.url, vh, this._invertY, ih, Zh, Qh, Lh, this._buffer, void 0, this._format, this._forcedExtension, th, fh, Kh, wh)
-             } catch (ph) {
-               throw Lh("error loading", ph), ph
-             }
- ... (1 more removed lines; see GitHub link above)
+           for (xm.index = 1; xm.lines.length > 0 && !xm.lines[xm.index].includes("TILT=");) xm.index++;
+           xm.lines[xm.index].includes("INCLUDE"), xm.index++;
+           const am = Xm(xm.lines[xm.index++]);
+           Qm.numberOfLights = am[0], Qm.lumensPerLamp = am[1], Qm.numberOfVerticalAngles = am[3], Qm.numberOfHorizontalAngles = am[4], Qm.photometricType = am[5], Qm.unitsType = am[6], Qm.width = am[7], Qm.length = am[8], Qm.height = am[9], xm.index++;
+           for (let Xm = 0; Xm < Qm.numberOfHorizontalAngles; Xm++) Qm.candelaValues[Xm] = [];
+           Om(xm, Qm.numberOfVerticalAngles, Qm.verticalAngles), Om(xm, Qm.numberOfHorizontalAngles, Qm.horizontalAngles);
+           for (let Xm = 0; Xm < Qm.numberOfHorizontalAngles; Xm++) Om(xm, Qm.numberOfVerticalAngles, Qm.candelaValues[Xm]);
+           let gm = -1;
+           for (let Xm = 0; Xm < Qm.numberOfHorizontalAngles; Xm++)
+             for (let mm = 0; mm < Qm.numberOfVerticalAngles; mm++) gm = Math.max(gm, Qm.candelaValues[Xm][mm]);
+           if (gm > 0)
+             for (let Xm = 0; Xm < Qm.numberOfHorizontalAngles; Xm++)
+               for (let mm = 0; mm < Qm.numberOfVerticalAngles; mm++) Qm.candelaValues[Xm][mm] /= gm;
+           const Ym = 180,
+             cm = 360,
+             Km = new Float32Array(64800),
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L160-L195` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L90-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/378.js#L90-L93) · [Before (L160-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/378.js#L160-L195)

```diff
-         }
-         updateURL(hh) {
-           let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-             Bh = arguments.length > 2 ? arguments[2] : void 0,
-             xh = arguments.length > 3 ? arguments[3] : void 0;
-           this.url && (this.releaseInternalTexture(), this.KBh().markAllMaterialsAsDirty(1, (hh => hh.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = hh), this.url = hh, this._buffer = bh, this._forcedExtension = xh, this.delayLoadState = 4;
-           const Vh = this._delayedOnLoad;
-           this._delayedOnLoad = () => {
-             Vh ? Vh() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Bh && Bh()
-           }, this.delayLoad()
-         }
-         delayLoad() {
-           if (4 !== this.delayLoadState) return;
-           const hh = this.KBh();
-           if (!hh) return;
-           let bh = this.url;
- ... (20 more removed lines; see GitHub link above)
+           return {
+             width: 180,
+             height: 1,
+             data: Km
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L197-L534` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L95-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/378.js#L95-L101) · [Before (L197-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/378.js#L197-L534)

```diff
-           this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Oh.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Oh.d.Zero());
-           const Bh = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
-           switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode … [truncated]
-             case hh.PLANAR_MODE:
-               Oh.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = thi … [truncated]
-               break;
-             case hh.PROJECTION_MODE: {
-               Oh.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
-               const hh = bh.getProjectionMatrix();
-               this._cachedReflectionProjectionMatrixId = hh.updateFlag, hh.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
-               break
-             }
-             default:
-               Oh.d.IdentityToRef(this._cachedReflectionTextureMatrix)
-           }
-           return Bh && bh.markAllMaterialsAsDirty(1, (hh => hh.hasTexture(this))), this._cachedReflectionTextureMatrix
- ... (322 more removed lines; see GitHub link above)
+         }(new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength));
+         Qm(am.width, am.height, !!xm.useMipMaps, !1, (() => {
+           const mm = xm.mD();
+           xm.type = 1, xm.format = 6, xm._gammaSpace = !1, mm._uploadDataToTextureDirectly(xm, am.data)
+         }))
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/379.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/379.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21)

#### 1. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/379.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/379.js#L4)

```diff
-   55703: (hh, bh, Bh) => {
+   55522: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/379.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/379.js#L6)

```diff
-       _HDRTextureLoader: () => nh
+       _BasisTextureLoader: () => Pm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L8-L44` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L8-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/379.js#L8-L34) · [Before (L8-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/379.js#L8-L44)

```diff
-     var xh = Bh(43880);
-     class Vh {
-       static ConvertPanoramaToCubemap(hh, bh, Bh, xh) {
-         let Vh, kh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Oh = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!hh) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (hh.length != bh * Bh * 3) {
-           if (hh.length != bh * Bh * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           Vh = 4
-         } else Vh = 3;
-         return {
-           front: this.CreateCubemapTexture(xh, this.FACE_FRONT, hh, bh, Bh, kh, Oh, Vh),
-           back: this.CreateCubemapTexture(xh, this.FACE_BACK, hh, bh, Bh, kh, Oh, Vh),
-           left: this.CreateCubemapTexture(xh, this.FACE_LEFT, hh, bh, Bh, kh, Oh, Vh),
-           right: this.CreateCubemapTexture(xh, this.FACE_RIGHT, hh, bh, Bh, kh, Oh, Vh),
-           up: this.CreateCubemapTexture(xh, this.FACE_UP, hh, bh, Bh, kh, Oh, Vh),
- ... (21 more removed lines; see GitHub link above)
+     var am, Xm = Qm(44001),
+       Om = Qm(43756),
+       nm = Qm(55524),
+       gm = Qm(43734);
+ 
+     function Ym() {
+       const mm = 0,
+         xm = 1,
+         Qm = 2,
+         am = 3,
+         Xm = 6,
+         Om = 8,
+         nm = 9,
+         gm = 10,
+         Ym = 14;
+       let cm = null;
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L47-L52` → after: `L37-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L37-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/379.js#L37-L58) · [Before (L47-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/379.js#L47-L52)

```diff
-                 const nh = Zh.subtract(kh).scale(fh).add(kh);
-                 nh.normalize();
-                 const oh = this.CalcProjectionSpherical(nh, Bh, xh, Vh, vh, Oh);
-                 Rh[Xh * hh * 3 + 3 * bh + 0] += oh.r * Wh, Rh[Xh * hh * 3 + 3 * bh + 1] += oh.g * Wh, Rh[Xh * hh * 3 + 3 * bh + 2] += oh.b * Wh, kh = kh.add(Th), Zh = Zh.add(Hh)
-               }
-             fh += th * oh
+                 const gm = xm + 8 * (Ym * nm + am);
+                 Xm[0] = mm[gm] | mm[gm + 1] << 8, Xm[1] = mm[gm + 2] | mm[gm + 3] << 8, Xm[2] = (2 * (31 & Xm[0]) + 1 * (31 & Xm[1])) / 3 | (2 * (2016 & Xm[0]) + 1 * (2016 & Xm[1])) / 3 & 2016 | (2 * (63488 & Xm[0]) + 1 * (63488 & Xm[1])) / 3 & 63488, Xm[3] = (2 * (31 & Xm[1]) +  … [truncated]
+                 for (let xm = 0; xm < 4; xm++) {
+                   const nm = mm[gm + 4 + xm];
+                   let cm = (4 * Ym + xm) * Qm + 4 * am;
+                   Om[cm++] = Xm[3 & nm], Om[cm++] = Xm[nm >> 2 & 3], Om[cm++] = Xm[nm >> 4 & 3], Om[cm] = Xm[nm >> 6 & 3]
+                 }
+               }
+             return Om
+           }(nm, 0, mm.getImageWidth(xm, Qm) + 3 & -4, mm.getImageHeight(xm, Qm) + 3 & -4)
+         }
+         return nm
+       }
+       onmessage = ym => {
+         if ("init" === ym.data.action) {
+           if (ym.data.url) try {
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L55-L152` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L235-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/379.js#L235-L238) · [Before (L55-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/379.js#L55-L152)

```diff
-       }
-       static CalcProjectionSpherical(hh, bh, Bh, xh, Vh, kh) {
-         let Oh = Math.atan2(hh.z, hh.x);
-         const vh = Math.acos(hh.y);
-         for (; Oh < -Math.PI;) Oh += 2 * Math.PI;
-         for (; Oh > Math.PI;) Oh -= 2 * Math.PI;
-         let Zh = Oh / Math.PI;
-         const Rh = vh / Math.PI;
-         Zh = .5 * Zh + .5;
-         let nh = Math.round(Zh * Bh);
-         nh < 0 ? nh = 0 : nh >= Bh && (nh = Bh - 1);
-         let oh = Math.round(Rh * xh);
-         oh < 0 ? oh = 0 : oh >= xh && (oh = xh - 1);
-         const Wh = kh ? xh - oh - 1 : oh;
-         return {
-           r: bh[Wh * Bh * Vh + nh * Vh + 0],
- ... (82 more removed lines; see GitHub link above)
+       },
+       TranscodeAsync: bm,
+       LoadTextureFromTranscodeResult: Dm
+     };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L157-L158` → after: `L243-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L243-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/379.js#L243-L261) · [Before (L157-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/379.js#L157-L158)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
+       loadCubeData(mm, xm, Qm, am, Om) {
+         if (Array.isArray(mm)) return;
+         const nm = xm.mD().getCaps(),
+           gm = {
+             supportedCompressionFormats: {
+               etc1: !!nm.etc1,
+               s3tc: !!nm.s3tc,
+               pvrtc: !!nm.pvrtc,
+               etc2: !!nm.etc2,
+               astc: !!nm.astc,
+               bc7: !!nm.bptc
+             }
+           };
+         bm(mm, gm).then((mm => {
+           const Qm = mm.fileInfo.images[0].levels.length > 1 && xm.generateMipMaps;
+           Dm(xm, mm), xm.mD()._setCubeMapTextureParams(xm, Qm), xm.isReady = !0, xm.onLoadedObservable.notifyObservers(xm), xm.onLoadedObservable.clear(), am && am()
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L161-L169` → after: `L264-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L264-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/379.js#L264-L282) · [Before (L161-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/379.js#L161-L169)

```diff
-         const xh = new Uint8Array(hh.buffer, hh.byteOffset, hh.byteLength),
-           Vh = vh(xh),
-           kh = Zh(xh, Vh),
-           Oh = Vh.width * Vh.height,
-           Rh = new Float32Array(4 * Oh);
-         for (let vh = 0; vh < Oh; vh += 1) Rh[4 * vh] = kh[3 * vh], Rh[4 * vh + 1] = kh[3 * vh + 1], Rh[4 * vh + 2] = kh[3 * vh + 2], Rh[4 * vh + 3] = 1;
-         Bh(Vh.width, Vh.height, bh.generateMipMaps, !1, (() => {
-           const hh = bh.NK();
-           bh.type = 1, bh.format = 5, bh._gammaSpace = !1, hh._uploadDataToTextureDirectly(bh, Rh)
+         const am = xm.mD().getCaps(),
+           Om = {
+             supportedCompressionFormats: {
+               etc1: !!am.etc1,
+               s3tc: !!am.s3tc,
+               pvrtc: !!am.pvrtc,
+               etc2: !!am.etc2,
+               astc: !!am.astc,
+               bc7: !!am.bptc
+             }
+           };
+         bm(mm, Om).then((mm => {
+           const am = mm.fileInfo.images[0].levels[0],
+             Xm = mm.fileInfo.images[0].levels.length > 1 && xm.generateMipMaps;
+           Qm(am.width, am.height, Xm, -1 !== mm.format, (() => {
+             Dm(xm, mm)
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/380.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/380.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/380.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/380.js#L4-L6)

```diff
-   55706: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       _KTXTextureLoader: () => th
+   55524: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => tm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L8-L111` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/380.js#L8-L18) · [Before (L8-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/380.js#L8-L111)

```diff
-     var xh = Bh(43759);
-     class Vh {
-       constructor(hh, bh) {
-         if (this.data = hh, this.isInvalid = !1, !Vh.IsValid(hh)) return this.isInvalid = !0, void xh.c.Error("texture missing KTX identifier");
-         const Bh = Uint32Array.BYTES_PER_ELEMENT,
-           kh = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Bh),
-           Oh = 67305985 === kh.getUint32(0, !0);
-         return this.glType = kh.getUint32(1 * Bh, Oh), this.glTypeSize = kh.getUint32(2 * Bh, Oh), this.glFormat = kh.getUint32(3 * Bh, Oh), this.glInternalFormat = kh.getUint32(4 * Bh, Oh), this.glBaseInternalFormat = kh.getUint32(5 * Bh, Oh), this.pixelWidth = kh.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(hh, bh) {
-         switch (this.loadType) {
-           case Vh.COMPRESSED_2D:
-             this._upload2DCompressedLevels(hh, bh);
-           case Vh.TEX_2D:
-           case Vh.COMPRESSED_3D:
-           case Vh.TEX_3D:
- ... (88 more removed lines; see GitHub link above)
+     var am = Qm(43914),
+       Xm = Qm(43921),
+       Om = Qm(43736),
+       nm = Qm(43874),
+       gm = Qm(43912),
+       Ym = Qm(43903),
+       cm = Qm(43785),
+       Km = Qm(43791),
+       ym = Qm(44011),
+       em = Qm(44094),
+       Fm = Qm(43977);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L114-L115` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L21-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/380.js#L21-L44) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/380.js#L114-L115)

```diff
-       const Bh = bh?.jsDecoderModule || KTX2DECODER;
-       hh && (hh.wasmBaseUrl && (Bh.Transcoder.WasmBaseUrl = hh.wasmBaseUrl), hh.wasmUASTCToASTC && (Bh.LiteTranscoder_UASTC_ASTC.WasmModuleURL = hh.wasmUASTCToASTC), hh.wasmUASTCToBC7 && (Bh.LiteTranscoder_UASTC_BC7.WasmModuleURL = hh.wasmUASTCToBC7), hh.wasmUASTCToRGBA_UNORM &&  … [truncated]
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const am = xm.width,
+         Xm = xm.height;
+       if (mm instanceof Float32Array) {
+         let xm = mm.byteLength / mm.BYTES_PER_ELEMENT;
+         const Qm = new Uint8Array(xm);
+         for (; --xm >= 0;) {
+           let am = mm[xm];
+           am < 0 ? am = 0 : am > 1 && (am = 1), Qm[xm] = 255 * am
+         }
+         mm = Qm
+       }
+       const Om = document.createElement("canvas");
+       Om.width = am, Om.height = Xm;
+       const nm = Om.getContext("2d");
+       if (!nm) return null;
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L119-L130` → after: `L48-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L48-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/380.js#L48-L158) · [Before (L119-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/380.js#L119-L130)

```diff
-       let bh;
-       "undefined" === typeof hh && "undefined" !== typeof KTX2DECODER && (hh = KTX2DECODER), onmessage = Bh => {
-         if (Bh.data) switch (Bh.data.action) {
-           case "init": {
-             const xh = Bh.data.urls;
-             xh && (xh.jsDecoderModule && "undefined" === typeof hh && (importScripts(xh.jsDecoderModule), hh = KTX2DECODER), oh(xh)), Bh.data.wasmBinaries && oh(void 0, {
-               ...Bh.data.wasmBinaries,
-               jsDecoderModule: hh
-             }), bh = new hh.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const am = mm.getInternalTexture();
+       if (!am) return null;
+       const Xm = mm._readPixelsSync(xm, Qm);
+       return Xm ? bm(Xm, mm.getSize(), am.invertY) : null
+     }
+     async function Dm(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const am = mm.getInternalTexture();
+       if (!am) return null;
+       const Xm = await mm.readPixels(xm, Qm);
+       return Xm ? bm(Xm, mm.getSize(), am.invertY) : null
+     }
+     var um = Qm(44243),
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L155-L214` → after: `L161-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L161-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/380.js#L161-L169) · [Before (L155-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/380.js#L155-L214)

```diff
-       }
-     }! function(hh) {
-       hh[hh.ETC1S = 0] = "ETC1S", hh[hh.UASTC4x4 = 1] = "UASTC4x4", hh[hh.RGBA32 = 2] = "RGBA32"
-     }(vh || (vh = {})),
-     function(hh) {
-       hh[hh.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", hh[hh.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", hh[hh.BC7_RGBA = 1] = "BC7_RGBA", hh[hh.BC3_RGBA = 2] = "BC3_RGBA", hh[hh.BC1_RGB = 3] = "BC1_RGB", hh[hh.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", hh[hh.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
-     }(Zh || (Zh = {})),
-     function(hh) {
-       hh[hh.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", hh[hh.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", hh[hh.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", hh[hh.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
-     }(Rh || (Rh = {}));
-     class Th {
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
-       }
-       static _Initialize(hh) {
-         if (Th._WorkerPoolPromise || Th._DecoderModulePromise) return;
- ... (44 more removed lines; see GitHub link above)
+         updateURL(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+             Qm = arguments.length > 2 ? arguments[2] : void 0,
+             am = arguments.length > 3 ? arguments[3] : void 0;
+           this.url && (this.releaseInternalTexture(), this.Vxm().markAllMaterialsAsDirty(1, (mm => mm.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = mm), this.url = mm, this._buffer = xm, this._forcedExtension = am, this.delayLoadState = 4;
+           const Xm = this._delayedOnLoad;
+           this._delayedOnLoad = () => {
+             Xm ? Xm() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Qm && Qm()
+           }, this.delayLoad()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L216-L229` → after: `L171-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L171-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/380.js#L171-L227) · [Before (L216-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/380.js#L216-L229)

```diff
-       }
-       async _uploadAsync(hh, bh, Bh) {
-         const xh = await this._decodeAsync(hh, Bh);
-         this._createTexture(xh, bh, Bh)
-       }
-       async _decodeAsync(hh, bh) {
-         const Bh = this._engine.getCaps(),
-           xh = {
-             astc: !!Bh.astc,
-             bptc: !!Bh.bptc,
-             s3tc: !!Bh.s3tc,
-             pvrtc: !!Bh.pvrtc,
-             etc2: !!Bh.etc2,
-             etc1: !!Bh.etc1
+         delayLoad() {
+           if (4 !== this.delayLoadState) return;
+           const mm = this.Vxm();
+           if (!mm) return;
+           let xm = this.url;
+           !xm && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (xm = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(xm, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayed … [truncated]
+         }
+         _prepareRowForTextureGeneration(mm, xm, Qm, am) {
+           mm *= this._cachedUScale, xm *= this._cachedVScale, mm -= this.uRotationCenter * this._cachedUScale, xm -= this.vRotationCenter * this._cachedVScale, Qm -= this.wRotationCenter, nm.n.TransformCoordinatesFromFloatsToRef(mm, xm, Qm, this._rowGenerationMatrix, am), am.x += … [truncated]
+         }
+         getTextureMatrix() {
+           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+           if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * mm === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && thi … [truncated]
+           this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * mm, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this. … [truncated]
+           const xm = this.Vxm();
+           if (!xm) return this._cachedTextureMatrix;
+ ... (41 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L231-L255` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/380.js#L229) · [Before (L231-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/380.js#L231-L255)

```diff
-         if (Th._WorkerPoolPromise) {
-           const Bh = await Th._WorkerPoolPromise;
-           return await new Promise(((Vh, kh) => {
-             Bh.push(((Bh, Oh) => {
-               const vh = hh => {
-                   Bh.removeEventListener("error", vh), Bh.removeEventListener("message", Zh), kh(hh), Oh()
-                 },
-                 Zh = hh => {
-                   "decoded" === hh.data.action && (Bh.removeEventListener("error", vh), Bh.removeEventListener("message", Zh), hh.data.success ? Vh(hh.data.decodedData) : kh({
-                     message: hh.data.kv
-                   }), Oh())
-                 };
-               Bh.addEventListener("error", vh), Bh.addEventListener("message", Zh), Bh.postMessage({
-                 action: "setDefaultDecoderOptions",
-                 options: Th.DefaultDecoderOptions._getKTX2DecoderOptions()
-               });
- ... (9 more removed lines; see GitHub link above)
+           return Pm.d.Clone((() => new mm(this._texture ? this._texture.url : null, this.Vxm(), xm)), this)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L257-L267` → after: `L231-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L231-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/380.js#L231-L242) · [Before (L257-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/380.js#L257-L267)

```diff
-         if (Th._DecoderModulePromise) {
-           const xh = await Th._DecoderModulePromise;
-           return Th.DefaultDecoderOptions.isDirty && (Th._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Th.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Vh, kh) => {
-             xh.decode(hh, Bh, bh).then((hh => {
-               Vh(hh)
-             })).catch((hh => {
-               kh({
-                 message: hh
-               })
-             }))
-           }))
+         serialize() {
+           const xm = this.name;
+           mm.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
+           const Qm = super.serialize(mm._SerializeInternalTextureUniqueId);
+           if (!Qm) return null;
+           if (mm.SerializeBuffers || mm.ForceSerializeBuffers)
+             if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Qm.base64String = this._buffer, Qm.name = Qm.name.replace("data:", "");
+             else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
+             const mm = this.mimeType || "image/png";
+             Qm.base64String = `data:${mm};base64,${(0,Fm.g)(this._buffer)}`
+           } else(mm.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Qm.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Vm(this) : Dm(this));
+           return Qm.invertY = this._invertY, Qm.samplingMode = this.samplingMode, Qm._creationFlags = this._creationFlags, Qm._useSRGBBuffer = this._useSRGBBuffer, mm._SerializeInternalTextureUniqueId && (Qm.internalTextureUniqueId = this._texture?.uniqueId), Qm.internalTextureLa … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L269-L286` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L244-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/380.js#L244-L245) · [Before (L269-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/380.js#L269-L286)

```diff
-         throw new Error("KTX2 decoder module is not available")
-       }
-       _createTexture(hh, bh, Bh) {
-         if ((hh.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
-         this._engine._bindTextureDirectly(3553, bh), Bh && (Bh.transcodedFormat = hh.transcodedFormat, Bh.isInGammaSpace = hh.isInGammaSpace, Bh.hasAlpha = hh.hasAlpha, Bh.transcoderName = hh.transcoderName);
-         let xh = !0;
-         switch (hh.transcodedFormat) {
-           case 32856:
-             bh.type = 0, bh.format = 5;
-             break;
-           case 33321:
-             bh.type = 0, bh.format = 6;
-             break;
-           case 33323:
-             bh.type = 0, bh.format = 7;
-             break;
- ... (2 more removed lines; see GitHub link above)
+         getClassName() {
+           return "Texture"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L288-L292` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/380.js#L247-L248) · [Before (L288-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/380.js#L288-L292)

```diff
-         if (bh._gammaSpace = hh.isInGammaSpace, bh.generateMipMaps = hh.mipmaps.length > 1, bh.width = hh.mipmaps[0].width, bh.height = hh.mipmaps[0].height, hh.errors) throw new Error("KTX2 container - could not transcode the data. " + hh.errors);
-         for (let Vh = 0; Vh < hh.mipmaps.length; ++Vh) {
-           const Bh = hh.mipmaps[Vh];
-           if (!Bh || !Bh.data) throw new Error("KTX2 container - could not transcode one of the image");
-           xh ? (bh.width = Bh.width, bh.height = Bh.height, this._engine._uploadDataToTextureDirectly(bh, Bh.data, 0, Vh, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(bh, hh.transcodedFormat, Bh.width, Bh.height, Bh.data, 0, Vh)
+         dispose() {
+           super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L294-L299` → after: `L250-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L250-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/380.js#L250-L335) · [Before (L294-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/380.js#L294-L299)

```diff
-         bh._extension = ".ktx2", bh.isReady = !0, this._engine._bindTextureDirectly(3553, null)
-       }
-       static IsValid(hh) {
-         if (hh.byteLength >= 12) {
-           const bh = new Uint8Array(hh.buffer, hh.byteOffset, 12);
-           if (171 === bh[0] && 75 === bh[1] && 84 === bh[2] && 88 === bh[3] && 32 === bh[4] && 50 === bh[5] && 48 === bh[6] && 187 === bh[7] && 13 === bh[8] && 10 === bh[9] && 26 === bh[10] && 10 === bh[11]) return !0
+         static Parse(xm, Qm, am) {
+           if (xm.customType) {
+             const mm = ym.c.Instantiate(xm.customType).Parse(xm, Qm, am);
+             return xm.samplingMode && mm.updateSamplingMode && mm._samplingMode && mm._samplingMode !== xm.samplingMode && mm.updateSamplingMode(xm.samplingMode), mm
+           }
+           if (xm.isCube && !xm.isRenderTarget) return mm._CubeTextureParser(xm, Qm, am);
+           const Xm = void 0 !== xm.internalTextureUniqueId;
+           if (!xm.name && !xm.isRenderTarget && !Xm) return null;
+           let Om;
+           if (Xm) {
+             const mm = Qm.mD().getLoadedTexturesCache();
+             for (const Qm of mm)
+               if (Qm.uniqueId === xm.internalTextureUniqueId) {
+                 Om = Qm;
+                 break
+               }
+ ... (70 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L301-L416` → after: `L337-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L337-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/380.js#L337-L374) · [Before (L301-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/380.js#L301-L416)

```diff
-         return !1
-       }
-     }
- 
-     function Hh(hh) {
-       switch (hh) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
- ... (100 more removed lines; see GitHub link above)
+         static CreateFromBase64String(xm, Qm, am, Xm, Om) {
+           let nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mm.TRILINEAR_SAMPLINGMODE;
+           return new mm("data:" + Qm, am, Xm, Om, nm, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, xm, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0,  … [truncated]
+         }
+         static LoadFromDataString(xm, Qm, am) {
+           let Xm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+             Om = arguments.length > 4 ? arguments[4] : void 0,
+             nm = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+             gm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : mm.TRILINEAR_SAMPLINGMODE,
+             Ym = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+             cm = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+             Km = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
+             ym = arguments.length > 10 ? arguments[10] : void 0,
+             em = arguments.length > 11 ? arguments[11] : void 0;
+           return "data:" !== xm.substring(0, 5) && (xm = "data:" + xm), new mm(xm, am, Om, nm, gm, Ym, cm, Qm, Xm, Km, void 0, void 0, ym, em)
+         }
+ ... (22 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L418-L452` → after: `L376-L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L376-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/380.js#L376-L534) · [Before (L418-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/380.js#L418-L452)

```diff
-           }
-         }), this._ktx2DecoderOptions = hh, hh
-       }
-     };
-     class th {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(hh, bh, Bh, xh) {
-         if (Array.isArray(hh)) return;
-         bh._invertVScale = !bh.invertY;
-         const kh = bh.NK(),
-           Oh = new Vh(hh, 6),
-           vh = Hh(Oh.glInternalFormat);
-         null !== vh ? (bh.format = vh, bh._useSRGBBuffer = kh._getUseSRGBBuffer(!0, !bh.generateMipMaps), bh._gammaSpace = !0) : bh.format = Oh.glInternalFormat;
-         const Zh = Oh.numberOfMipmapLevels > 1 && bh.generateMipMaps;
- ... (19 more removed lines; see GitHub link above)
+           },
+           metadata: Om
+         }, fm, hm), (0, am.i)(null, null, Qm, {
+           kind: "field",
+           name: "uOffset",
+           static: !1,
+           private: !1,
+           access: {
+             has: mm => "uOffset" in mm,
+             get: mm => mm.uOffset,
+             set: (mm, xm) => {
+               mm.uOffset = xm
+             }
+           },
+           metadata: Om
+         }, Um, Nm), (0, am.i)(null, null, bm, {
+ ... (143 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/381.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/381.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/381.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/381.js#L4)

```diff
-   55712: (hh, bh, Bh) => {
+   55550: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/381.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/381.js#L6)

```diff
-       _TGATextureLoader: () => vh
+       _HDRTextureLoader: () => Km
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L8` → after: `L8-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L8-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/381.js#L8-L87) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/381.js#L8)

```diff
-     var xh = Bh(43759);
+     var am = Qm(43874);
+     class Xm {
+       static ConvertPanoramaToCubemap(mm, xm, Qm, am) {
+         let Xm, Om = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           nm = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!mm) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (mm.length != xm * Qm * 3) {
+           if (mm.length != xm * Qm * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           Xm = 4
+         } else Xm = 3;
+         return {
+           front: this.CreateCubemapTexture(am, this.FACE_FRONT, mm, xm, Qm, Om, nm, Xm),
+           back: this.CreateCubemapTexture(am, this.FACE_BACK, mm, xm, Qm, Om, nm, Xm),
+           left: this.CreateCubemapTexture(am, this.FACE_LEFT, mm, xm, Qm, Om, nm, Xm),
+           right: this.CreateCubemapTexture(am, this.FACE_RIGHT, mm, xm, Qm, Om, nm, Xm),
+           up: this.CreateCubemapTexture(am, this.FACE_UP, mm, xm, Qm, Om, nm, Xm),
+ ... (64 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L11-L23` → after: `L90-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L90-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/381.js#L90-L108) · [Before (L11-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/381.js#L11-L23)

```diff
-       let bh = 0;
-       return {
-         id_length: hh[bh++],
-         colormap_type: hh[bh++],
-         image_type: hh[bh++],
-         colormap_index: hh[bh++] | hh[bh++] << 8,
-         colormap_length: hh[bh++] | hh[bh++] << 8,
-         colormap_size: hh[bh++],
-         origin: [hh[bh++] | hh[bh++] << 8, hh[bh++] | hh[bh++] << 8],
-         width: hh[bh++] | hh[bh++] << 8,
-         height: hh[bh++] | hh[bh++] << 8,
-         pixel_size: hh[bh++],
-         flags: hh[17]
+       let xm = nm(mm, 0);
+       if ("#" != xm[0] || "?" != xm[1]) throw "Bad HDR Format.";
+       let Qm = !1,
+         am = !1,
+         Xm = 0;
+       do {
+         Xm += xm.length + 1, xm = nm(mm, Xm), "FORMAT=32-bit_rle_rgbe" == xm ? am = !0 : 0 == xm.length && (Qm = !0)
+       } while (!Qm);
+       if (!am) throw "HDR Bad header format, unsupported FORMAT";
+       Xm += xm.length + 1, xm = nm(mm, Xm);
+       const Om = /^-Y (.*) \+X (.*)$/g.exec(xm);
+       if (!Om || Om.length < 3) throw "HDR Bad header format, no size";
+       const gm = parseInt(Om[2]),
+         Ym = parseInt(Om[1]);
+       if (gm < 8 || gm > 32767) throw "HDR Bad header format, unsupported size";
+       return Xm += xm.length + 1, {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L28-L49` → after: `L113-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L113-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/381.js#L113-L148) · [Before (L28-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/381.js#L28-L49)

```diff
-       if (bh.length < 19) return void xh.c.Error("Unable to load TGA file - Not enough data to contain header");
-       let Bh = 18;
-       const kh = Vh(bh);
-       if (kh.id_length + Bh > bh.length) return void xh.c.Error("Unable to load TGA file - Not enough data");
-       Bh += kh.id_length;
-       let vh, Zh = !1,
-         Rh = !1,
-         nh = !1;
-       switch (kh.image_type) {
-         case 9:
-           Zh = !0;
-         case 1:
-           Rh = !0;
-           break;
-         case 10:
-           Zh = !0;
- ... (6 more removed lines; see GitHub link above)
+       return function(mm, xm) {
+         let Qm = xm.height;
+         const am = xm.width;
+         let Xm, nm, gm, Ym, Km, ym, em, Fm, bm = xm.dataPosition;
+         const Vm = new ArrayBuffer(4 * am),
+           Dm = new Uint8Array(Vm),
+           um = new ArrayBuffer(xm.width * xm.height * 4 * 3),
+           Pm = new Float32Array(um);
+         for (; Qm > 0;) {
+           if (Xm = mm[bm++], nm = mm[bm++], gm = mm[bm++], Ym = mm[bm++], 2 != Xm || 2 != nm || 128 & gm || xm.width < 8 || xm.width > 32767) return cm(mm, xm);
+           if ((gm << 8 | Ym) != am) throw "HDR Bad header format, wrong scan line width";
+           for (ym = 0, Fm = 0; Fm < 4; Fm++)
+             for (em = (Fm + 1) * am; ym < em;)
+               if (Xm = mm[bm++], nm = mm[bm++], Xm > 128) {
+                 if (Km = Xm - 128, 0 == Km || Km > em - ym) throw "HDR Bad Format, bad scanline data (run)";
+                 for (; Km-- > 0;) Dm[ym++] = nm
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L51-L85` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/381.js#L150) · [Before (L51-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/381.js#L51-L85)

```diff
-       const oh = kh.pixel_size >> 3,
-         Wh = kh.width * kh.height * oh;
-       let Th, Hh, th, fh, Xh, Kh, mh;
-       if (Rh && (Th = bh.subarray(Bh, Bh += kh.colormap_length * (kh.colormap_size >> 3))), Zh) {
-         let hh, xh, Vh;
-         vh = new Uint8Array(Wh);
-         let kh = 0;
-         const Oh = new Uint8Array(oh);
-         for (; Bh < Wh && kh < Wh;)
-           if (hh = bh[Bh++], xh = 1 + (127 & hh), 128 & hh) {
-             for (Vh = 0; Vh < oh; ++Vh) Oh[Vh] = bh[Bh++];
-             for (Vh = 0; Vh < xh; ++Vh) vh.set(Oh, kh + Vh * oh);
-             kh += oh * xh
-           } else {
-             for (xh *= oh, Vh = 0; Vh < xh; ++Vh) vh[kh + Vh] = bh[Bh++];
-             kh += xh
- ... (19 more removed lines; see GitHub link above)
+       return em
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L87-L157` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/381.js#L152) · [Before (L87-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/381.js#L87-L157)

```diff
-     const Oh = {
-       GetTGAHeader: Vh,
-       UploadContent: kh,
-       _getImageData8bits: function(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
-         const Rh = Bh,
-           nh = bh,
-           oh = hh.width,
-           Wh = hh.height;
-         let Th, Hh, th, fh = 0;
-         const Xh = new Uint8Array(oh * Wh * 4);
-         for (th = xh; th !== kh; th += Vh)
-           for (Hh = Oh; Hh !== Zh; Hh += vh, fh++) Th = Rh[fh], Xh[4 * (Hh + oh * th) + 3] = 255, Xh[4 * (Hh + oh * th) + 2] = nh[3 * Th + 0], Xh[4 * (Hh + oh * th) + 1] = nh[3 * Th + 1], Xh[4 * (Hh + oh * th) + 0] = nh[3 * Th + 2];
-         return Xh
-       },
-       _getImageData16bits: function(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
-         const Rh = Bh,
- ... (55 more removed lines; see GitHub link above)
+     Xm.FACE_LEFT = [new am.n(-1, -1, -1), new am.n(1, -1, -1), new am.n(-1, 1, -1), new am.n(1, 1, -1)], Xm.FACE_RIGHT = [new am.n(1, -1, 1), new am.n(-1, -1, 1), new am.n(1, 1, 1), new am.n(-1, 1, 1)], Xm.FACE_FRONT = [new am.n(1, -1, -1), new am.n(1, -1, 1), new am.n(1, 1, -1), … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L163` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/381.js#L158) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/381.js#L163)

```diff
-         throw ".env not supported in Cube."
+         throw ".hdr not supported in Cube."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L167` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L162-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/381.js#L162-L166) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/381.js#L167)

```diff
-           Oh = Vh(xh);
+           Xm = gm(am),
+           Om = Ym(am, Xm),
+           nm = Xm.width * Xm.height,
+           cm = new Float32Array(4 * nm);
+         for (let gm = 0; gm < nm; gm += 1) cm[4 * gm] = Om[3 * gm], cm[4 * gm + 1] = Om[3 * gm + 1], cm[4 * gm + 2] = Om[3 * gm + 2], cm[4 * gm + 3] = 1;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/381.js#L168-L169) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/381.js#L169)

```diff
-           kh(bh, xh)
+           const mm = xm.mD();
+           xm.type = 1, xm.format = 5, xm._gammaSpace = !1, mm._uploadDataToTextureDirectly(xm, cm)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/382.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/382.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L4)

```diff
-   55721: (hh, bh, Bh) => {
+   55559: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L6-L7)

```diff
-       ReadExrDataAsync: () => ob,
-       _ExrTextureLoader: () => nb
+       _KTXTextureLoader: () => Vm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L9-L43` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L8-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L8-L47) · [Before (L9-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L9-L43)

```diff
-     var xh = Bh(43759),
-       Vh = Bh(43896),
-       kh = Bh(43980);
-     const Oh = 4,
-       vh = 4,
-       Zh = 1,
-       Rh = 2,
-       nh = 8,
-       oh = 65536,
-       Wh = oh >> 3,
-       Th = 14,
-       Hh = 65537,
-       th = 1 << Th,
-       fh = th - 1,
-       Xh = 59,
-       Kh = 63,
- ... (19 more removed lines; see GitHub link above)
+     var am = Qm(43756);
+     class Xm {
+       constructor(mm, xm) {
+         if (this.data = mm, this.isInvalid = !1, !Xm.IsValid(mm)) return this.isInvalid = !0, void am.c.Error("texture missing KTX identifier");
+         const Qm = Uint32Array.BYTES_PER_ELEMENT,
+           Om = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Qm),
+           nm = 67305985 === Om.getUint32(0, !0);
+         return this.glType = Om.getUint32(1 * Qm, nm), this.glTypeSize = Om.getUint32(2 * Qm, nm), this.glFormat = Om.getUint32(3 * Qm, nm), this.glInternalFormat = Om.getUint32(4 * Qm, nm), this.glBaseInternalFormat = Om.getUint32(5 * Qm, nm), this.pixelWidth = Om.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(mm, xm) {
+         switch (this.loadType) {
+           case Xm.COMPRESSED_2D:
+             this._upload2DCompressedLevels(mm, xm);
+           case Xm.TEX_2D:
+           case Xm.COMPRESSED_3D:
+           case Xm.TEX_3D:
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L45-L48` → after: `L49-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L49-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L49-L78) · [Before (L45-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L45-L48)

```diff
- 
-     function Qh(hh, bh) {
-       const Bh = hh.getUint8(bh.value);
-       return bh.value += Zh, Bh
+     Xm.HEADER_LEN = 64, Xm.COMPRESSED_2D = 0, Xm.COMPRESSED_3D = 1, Xm.TEX_2D = 2, Xm.TEX_3D = 3;
+     class Om {
+       constructor(mm) {
+         this._pendingActions = new Array, this._workerInfos = mm.map((mm => ({
+           workerPromise: Promise.resolve(mm),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const mm of this._workerInfos) mm.workerPromise.then((mm => {
+           mm.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(mm) {
+         this._executeOnIdleWorker(mm) || this._pendingActions.push(mm)
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L50-L53` → after: `L80-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L80-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L80-L106) · [Before (L50-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L50-L53)

```diff
- 
-     function Lh(hh, bh) {
-       const Bh = hh.getUint16(bh.value, !0);
-       return bh.value += Rh, Bh
+     class nm extends Om {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nm.DefaultOptions;
+         super([]), this._maxWorkers = mm, this._createWorkerAsync = xm, this._options = Qm
+       }
+       push(mm) {
+         if (!this._executeOnIdleWorker(mm))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const xm = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(xm), this._execute(xm, mm)
+           } else this._pendingActions.push(mm)
+       }
+       _execute(mm, xm) {
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L57-L58` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L114-L115) · [Before (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L57-L58)

```diff
-       const Bh = hh[bh.value];
-       return bh.value += Zh, Bh
+       const Qm = xm?.jsDecoderModule || KTX2DECODER;
+       mm && (mm.wasmBaseUrl && (Qm.Transcoder.WasmBaseUrl = mm.wasmBaseUrl), mm.wasmUASTCToASTC && (Qm.LiteTranscoder_UASTC_ASTC.WasmModuleURL = mm.wasmUASTCToASTC), mm.wasmUASTCToBC7 && (Qm.LiteTranscoder_UASTC_BC7.WasmModuleURL = mm.wasmUASTCToBC7), mm.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L61` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L118) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L61)

```diff
-     function dh(hh, bh) {
+     function em(mm) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L63-L104` → after: `L120-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L120-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L120-L151) · [Before (L63-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L63-L104)

```diff
-       return Bh = "getBigInt64" in DataView.prototype ? Number(hh.getBigInt64(bh.value, !0)) : hh.getUint32(bh.value + 4, !0) + Number(hh.getUint32(bh.value, !0) << 32), bh.value += nh, Bh
-     }
- 
-     function Ih(hh, bh) {
-       const Bh = hh.getFloat32(bh.value, !0);
-       return bh.value += vh, Bh
-     }
- 
-     function Jh(hh, bh) {
-       return (0, kh.e)(Lh(hh, bh))
-     }
- 
-     function Sh(hh, bh) {
-       return (0, kh.j)((0, Vh.c)(Ih(hh, bh), -kh.i, kh.i))
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       "undefined" === typeof mm && "undefined" !== typeof KTX2DECODER && (mm = KTX2DECODER), onmessage = Qm => {
+         if (Qm.data) switch (Qm.data.action) {
+           case "init": {
+             const am = Qm.data.urls;
+             am && (am.jsDecoderModule && "undefined" === typeof mm && (importScripts(am.jsDecoderModule), mm = KTX2DECODER), ym(am)), Qm.data.wasmBinaries && ym(void 0, {
+               ...Qm.data.wasmBinaries,
+               jsDecoderModule: mm
+             }), xm = new mm.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+             mm.KTX2Decoder.DefaultDecoderOptions = Qm.data.options;
+             break;
+           case "decode":
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L106-L170` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L153-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L153-L154) · [Before (L106-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L106-L170)

```diff
-             }
-             return bh.value += 1, Vh
-           }(hh, bh, xh);
-         case "chromaticities":
-           return function(hh, bh) {
-             return {
-               redX: Ih(hh, bh),
-               redY: Ih(hh, bh),
-               greenX: Ih(hh, bh),
-               greenY: Ih(hh, bh),
-               blueX: Ih(hh, bh),
-               blueY: Ih(hh, bh),
-               whiteX: Ih(hh, bh),
-               whiteY: Ih(hh, bh)
-             }
-           }(hh, bh);
- ... (49 more removed lines; see GitHub link above)
+             }))
+         }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L181` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L157) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L181)

```diff
-       hh[hh.NO_COMPRESSION = 0] = "NO_COMPRESSION", hh[hh.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", hh[hh.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", hh[hh.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", hh[hh.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", hh[hh.PXR24_COMPRESSION = 5] = "PX … [truncated]
+       mm[mm.ETC1S = 0] = "ETC1S", mm[mm.UASTC4x4 = 1] = "UASTC4x4", mm[mm.RGBA32 = 2] = "RGBA32"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L184` → after: `L160-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L160-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L160-L163) · [Before (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L184)

```diff
-       hh[hh.INCREASING_Y = 0] = "INCREASING_Y", hh[hh.DECREASING_Y = 1] = "DECREASING_Y"
+       mm[mm.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", mm[mm.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", mm[mm.BC7_RGBA = 1] = "BC7_RGBA", mm[mm.BC3_RGBA = 2] = "BC3_RGBA", mm[mm.BC1_RGB = 3] = "BC1_RGB", mm[mm.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", mm[mm.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
+     }(Ym || (Ym = {})),
+     function(mm) {
+       mm[mm.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", mm[mm.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", mm[mm.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", mm[mm.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L186-L224` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L165-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L165-L167) · [Before (L186-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L186-L224)

```diff
-     const Fh = 20000630;
- 
-     function sh(hh, bh) {
-       if (hh.getUint32(0, !0) != Fh) throw new Error("Incorrect OpenEXR format");
-       const Bh = hh.getUint8(4),
-         Vh = hh.getUint8(5),
-         kh = {
-           singleTile: !!(2 & Vh),
-           longName: !!(4 & Vh),
-           deepFormat: !!(8 & Vh),
-           multiPart: !!(16 & Vh)
-         };
-       bh.value = 8;
-       const Oh = {};
-       let vh = !0;
-       for (; vh;) {
- ... (23 more removed lines; see GitHub link above)
+     class Fm {
+       static GetDefaultNumWorkers() {
+         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L226-L231` → after: `L169-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L169-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L169-L204) · [Before (L226-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L226-L231)

```diff
-     }
- 
-     function Dh(hh, bh, Bh, xh) {
-       return {
-         c: hh = hh << 8 | ph(Bh, xh),
-         lc: bh += 8
+       static _Initialize(mm) {
+         if (Fm._WorkerPoolPromise || Fm._DecoderModulePromise) return;
+         const xm = {
+           wasmBaseUrl: Km.f.ScriptBaseUrl,
+           jsDecoderModule: Km.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
+           wasmUASTCToASTC: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
+           wasmUASTCToBC7: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
+           wasmUASTCToRGBA_UNORM: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
+           wasmUASTCToRGBA_SRGB: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
+           wasmUASTCToR8_UNORM: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
+           wasmUASTCToRG8_UNORM: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
+           jsMSCTranscoder: Km.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
+           wasmMSCTranscoder: Km.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
+           wasmZSTDDecoder: Km.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
+         };
+         mm && "function" === typeof Worker && "undefined" !== typeof URL ? Fm._WorkerPoolPromise = new Promise((Qm => {
+ ... (20 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L233-L239` → after: `L206-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L206-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L206-L214) · [Before (L233-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L233-L239)

```diff
-     }
- 
-     function jh(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
-       if (hh == bh) {
-         if (xh < 8) {
-           const hh = Dh(Bh, xh, Vh, kh);
-           Bh = hh.c, xh = hh.lc
+       constructor(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fm.DefaultNumWorkers;
+         this._engine = mm;
+         const Qm = "object" === typeof xm && xm.workerPool || Fm.WorkerPool;
+         if (Qm) Fm._WorkerPoolPromise = Promise.resolve(Qm);
+         else {
+           "object" === typeof xm ? Fm._KTX2DecoderModule = xm?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Fm._KTX2DecoderModule = KTX2DECODER);
+           const mm = "number" === typeof xm ? xm : xm.numWorkers ?? Fm.DefaultNumWorkers;
+           Fm._Initialize(mm)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L253-L283` → after: `L217-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L217-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L217-L255) · [Before (L253-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L253-L283)

```diff
-     }
-     const eh = new Array(59);
- 
-     function Gh(hh, bh, Bh, xh, Vh, kh) {
-       const Oh = bh;
-       let vh = 0,
-         Zh = 0;
-       for (; xh <= Vh; xh++) {
-         if (Oh.value - bh.value > Bh) return;
-         let Rh = ch(6, vh, Zh, hh, Oh);
-         const nh = Rh.l;
-         if (vh = Rh.c, Zh = Rh.lc, kh[xh] = nh, nh == Kh) {
-           if (Oh.value - bh.value > Bh) throw new Error("Error in HufUnpackEncTable");
-           Rh = ch(8, vh, Zh, hh, Oh);
-           let nh = Rh.l + mh;
-           if (vh = Rh.c, Zh = Rh.lc, xh + nh > Vh + 1) throw new Error("Error in HufUnpackEncTable");
- ... (15 more removed lines; see GitHub link above)
+       async _uploadAsync(mm, xm, Qm) {
+         const am = await this._decodeAsync(mm, Qm);
+         this._createTexture(am, xm, Qm)
+       }
+       async _decodeAsync(mm, xm) {
+         const Qm = this._engine.getCaps(),
+           am = {
+             astc: !!Qm.astc,
+             bptc: !!Qm.bptc,
+             s3tc: !!Qm.s3tc,
+             pvrtc: !!Qm.pvrtc,
+             etc2: !!Qm.etc2,
+             etc1: !!Qm.etc1
+           };
+         if (Fm._WorkerPoolPromise) {
+           const Qm = await Fm._WorkerPoolPromise;
+ ... (23 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L285-L287` → after: `L257-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L257-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L257-L267) · [Before (L285-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L285-L287)

```diff
-         for (let Bh = 0; Bh < Hh; ++Bh) {
-           const bh = hh[Bh];
-           bh > 0 && (hh[Bh] = bh | eh[bh]++ << 6)
+         if (Fm._DecoderModulePromise) {
+           const am = await Fm._DecoderModulePromise;
+           return Fm.DefaultDecoderOptions.isDirty && (Fm._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Fm.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Xm, Om) => {
+             am.decode(mm, Qm, xm).then((mm => {
+               Xm(mm)
+             })).catch((mm => {
+               Om({
+                 message: mm
+               })
+             }))
+           }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L289-L334` → after: `L269-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L269-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L269-L286) · [Before (L289-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L289-L334)

```diff
-       }(kh)
-     }
- 
-     function yh(hh) {
-       return 63 & hh
-     }
- 
-     function Ph(hh) {
-       return hh >> 6
-     }
- 
-     function rh(hh, bh, Bh, xh, Vh, kh) {
-       const Oh = Bh.value,
-         vh = Yh(bh, Bh),
-         Zh = Yh(bh, Bh);
-       Bh.value += 4;
- ... (30 more removed lines; see GitHub link above)
+         throw new Error("KTX2 decoder module is not available")
+       }
+       _createTexture(mm, xm, Qm) {
+         if ((mm.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
+         this._engine._bindTextureDirectly(3553, xm), Qm && (Qm.transcodedFormat = mm.transcodedFormat, Qm.isInGammaSpace = mm.isInGammaSpace, Qm.hasAlpha = mm.hasAlpha, Qm.transcoderName = mm.transcoderName);
+         let am = !0;
+         switch (mm.transcodedFormat) {
+           case 32856:
+             xm.type = 0, xm.format = 5;
+             break;
+           case 33321:
+             xm.type = 0, xm.format = 6;
+             break;
+           case 33323:
+             xm.type = 0, xm.format = 7;
+             break;
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L336-L365` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L288-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L288-L292) · [Before (L336-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L336-L365)

```diff
-       }(nh, vh, Zh, oh),
-       function(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
-         let Rh = 0,
-           nh = 0;
-         const oh = Oh,
-           Wh = Math.trunc(xh.value + (Vh + 7) / 8);
-         for (; xh.value < Wh;) {
-           let Vh = Dh(Rh, nh, Bh, xh);
-           for (Rh = Vh.c, nh = Vh.lc; nh >= Th;) {
-             const Oh = bh[Rh >> nh - Th & fh];
-             if (Oh.len) {
-               nh -= Oh.len;
-               const hh = jh(Oh.lit, kh, Rh, nh, Bh, xh, vh, Zh, oh);
-               hh && (Rh = hh.c, nh = hh.lc)
-             } else {
-               if (!Oh.p) throw new Error("hufDecode issues");
- ... (14 more removed lines; see GitHub link above)
+         if (xm._gammaSpace = mm.isInGammaSpace, xm.generateMipMaps = mm.mipmaps.length > 1, xm.width = mm.mipmaps[0].width, xm.height = mm.mipmaps[0].height, mm.errors) throw new Error("KTX2 container - could not transcode the data. " + mm.errors);
+         for (let Xm = 0; Xm < mm.mipmaps.length; ++Xm) {
+           const Qm = mm.mipmaps[Xm];
+           if (!Qm || !Qm.data) throw new Error("KTX2 container - could not transcode one of the image");
+           am ? (xm.width = Qm.width, xm.height = Qm.height, this._engine._uploadDataToTextureDirectly(xm, Qm.data, 0, Xm, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(xm, mm.transcodedFormat, Qm.width, Qm.height, Qm.data, 0, Xm)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L367-L375` → after: `L294-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L294-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L294-L299) · [Before (L367-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L367-L375)

```diff
-         const Hh = 8 - Vh & 7;
-         for (Rh >>= Hh, nh -= Hh; nh > 0;) {
-           const hh = bh[Rh << Th - nh & fh];
-           if (!hh.len) throw new Error("HufDecode issues");
-           {
-             nh -= hh.len;
-             const bh = jh(hh.lit, kh, Rh, nh, Bh, xh, vh, Zh, oh);
-             bh && (Rh = bh.c, nh = bh.lc)
-           }
+         xm._extension = ".ktx2", xm.isReady = !0, this._engine._bindTextureDirectly(3553, null)
+       }
+       static IsValid(mm) {
+         if (mm.byteLength >= 12) {
+           const xm = new Uint8Array(mm.buffer, mm.byteOffset, 12);
+           if (171 === xm[0] && 75 === xm[1] && 84 === xm[2] && 88 === xm[3] && 32 === xm[4] && 50 === xm[5] && 48 === xm[6] && 187 === xm[7] && 13 === xm[8] && 10 === xm[9] && 26 === xm[10] && 10 === xm[11]) return !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L377-L383` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L301-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L301-L302) · [Before (L377-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L377-L383)

```diff
-       }(nh, oh, hh, Bh, Rh, Zh, kh, Vh, {
-         value: 0
-       })
-     }
- 
-     function Uh(hh) {
-       return 65535 & hh
+         return !1
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L387-L397` → after: `L306-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L306-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L306-L348) · [Before (L387-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L387-L397)

```diff
-       const bh = Uh(hh);
-       return bh > 32767 ? bh - 65536 : bh
-     }
- 
-     function Mh(hh, bh) {
-       const Bh = Ah(hh),
-         xh = Ah(bh),
-         Vh = Bh + (1 & xh) + (xh >> 1);
-       return {
-         a: Vh,
-         b: Vh - xh
+       switch (mm) {
+         case 35916:
+           return 33776;
+         case 35918:
+           return 33778;
+         case 35919:
+           return 33779;
+         case 37493:
+           return 37492;
+         case 37497:
+           return 37496;
+         case 37495:
+           return 37494;
+         case 37840:
+           return 37808;
+         case 37841:
+ ... (27 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L399-L407` → after: `L350-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L350-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L350-L365) · [Before (L399-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L399-L407)

```diff
-     }
- 
-     function Eh(hh, bh) {
-       const Bh = Uh(hh),
-         xh = Uh(bh),
-         Vh = Bh - (xh >> 1) & zh;
-       return {
-         a: xh + Vh - qh & zh,
-         b: Vh
+       return null
+     }
+     Fm.URLConfig = {
+       jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
+       wasmUASTCToASTC: null,
+       wasmUASTCToBC7: null,
+       wasmUASTCToRGBA_UNORM: null,
+       wasmUASTCToRGBA_SRGB: null,
+       wasmUASTCToR8_UNORM: null,
+       wasmUASTCToRG8_UNORM: null,
+       jsMSCTranscoder: null,
+       wasmMSCTranscoder: null,
+       wasmZSTDDecoder: null
+     }, Fm.DefaultNumWorkers = Fm.GetDefaultNumWorkers(), Fm.DefaultDecoderOptions = new class {
+       constructor() {
+         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L409-L454` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L367-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L367-L368) · [Before (L409-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L409-L454)

```diff
-     }
- 
-     function uh(hh, bh, Bh, xh, Vh, kh, Oh) {
-       const vh = Oh < 16384,
-         Zh = Bh > Vh ? Vh : Bh;
-       let Rh, nh, oh = 1;
-       for (; oh <= Zh;) oh <<= 1;
-       for (oh >>= 1, Rh = oh, oh >>= 1; oh >= 1;) {
-         nh = 0;
-         const Oh = nh + kh * (Vh - Rh),
-           Zh = kh * oh,
-           Wh = kh * Rh,
-           Th = xh * oh,
-           Hh = xh * Rh;
-         let th, fh, Xh, Kh;
-         for (; nh <= Oh; nh += Wh) {
- ... (30 more removed lines; see GitHub link above)
+       get isDirty() {
+         return this._isDirty
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L456-L654` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L370-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L370-L371) · [Before (L456-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L456-L654)

```diff
-       return nh
-     }
- 
-     function hb(hh) {
-       return new DataView(hh.array.buffer, hh.offset.value, hh.size)
-     }
- 
-     function bb(hh) {
-       const bh = hh.viewer.buffer.slice(hh.offset.value, hh.offset.value + hh.size),
-         Bh = new Uint8Array(function(hh) {
-           let bh = hh.byteLength;
-           const Bh = [];
-           let xh = 0;
-           const Vh = new DataView(hh);
-           for (; bh > 0;) {
-             const hh = Vh.getInt8(xh++);
- ... (183 more removed lines; see GitHub link above)
+       get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
+         return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L656-L670` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L373-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L373-L374) · [Before (L656-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L656-L670)

```diff
-       if (1 === Vh.type) switch (xh) {
-         case kb.Float:
-           Vh.getter = Jh, Vh.inputSize = Rh;
-           break;
-         case kb.HalfFloat:
-           Vh.getter = Lh, Vh.inputSize = Rh
-       } else {
-         if (2 !== Vh.type) throw new Error("Unsupported pixelType " + Vh.type + " for " + hh.compression);
-         switch (xh) {
-           case kb.Float:
-             Vh.getter = Ih, Vh.inputSize = vh;
-             break;
-           case kb.HalfFloat:
-             Vh.getter = Sh, Vh.inputSize = vh
-         }
+       set useRGBAIfASTCBC7NotAvailableWhenUASTC(mm) {
+         this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== mm && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = mm, this._isDirty = !0)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L672-L714` → after: `L376-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L376-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L376-L416) · [Before (L672-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L672-L714)

```diff
-       Vh.blockCount = Vh.height / Vh.scanlineBlockSize;
-       for (let vh = 0; vh < Vh.blockCount; vh++) dh(bh, Bh);
-       const Zh = Vh.width * Vh.height * Vh.outputChannels;
-       switch (xh) {
-         case kb.Float:
-           Vh.byteArray = new Float32Array(Zh), Vh.textureType = 1, Oh && Vh.byteArray.fill(1, 0, Zh);
-           break;
-         case kb.HalfFloat:
-           Vh.byteArray = new Uint16Array(Zh), Vh.textureType = 2, Oh && Vh.byteArray.fill(15360, 0, Zh);
-           break;
-         default:
-           throw new Error("Unsupported type: " + xh)
-       }
-       let nh = 0;
-       for (const vh of hh.channels) void 0 !== Vh.decodeChannels[vh.name] && (Vh.channelLineOffsets[vh.name] = nh * Vh.width), nh += 2 * vh.pixelType;
-       return Vh.bytesPerLine = Vh.width * nh, Vh.outLineWidth = Vh.width * Vh.outputChannels, "INCREASING_Y" === hh.lineOrder ? Vh.scanOrder = hh => hh : Vh.scanOrder = hh => Vh.height - 1 - hh, 4 == Vh.outputChannels ? (Vh.format = 5, Vh.linearSpace = !0) : (Vh.format = 6, Vh.li … [truncated]
- ... (27 more removed lines; see GitHub link above)
+       get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
+         return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
+       }
+       set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(mm) {
+         this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== mm && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = mm, this._isDirty = !0)
+       }
+       get forceRGBA() {
+         return this._forceRGBA
+       }
+       set forceRGBA(mm) {
+         this._forceRGBA !== mm && (this._forceRGBA = mm, this._isDirty = !0)
+       }
+       get forceR8() {
+         return this._forceR8
+       }
+       set forceR8(mm) {
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L717` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L419) · [Before (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L717)

```diff
-         }
+         }), this._ktx2DecoderOptions = mm, mm
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L719-L720` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L421) · [Before (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L719-L720)

```diff
-     }
-     vb.DefaultOutputType = kb.HalfFloat, vb.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     };
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L725-L726` → after: `L426-L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L426-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L426-L434) · [Before (L725-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L725-L726)

```diff
-       loadCubeData(hh, bh, Bh, xh, Vh) {
-         throw ".exr not supported in Cube."
+       loadCubeData(mm, xm, Qm, am) {
+         if (Array.isArray(mm)) return;
+         xm._invertVScale = !xm.invertY;
+         const Om = xm.mD(),
+           nm = new Xm(mm, 6),
+           gm = bm(nm.glInternalFormat);
+         null !== gm ? (xm.format = gm, xm._useSRGBBuffer = Om._getUseSRGBBuffer(!0, !xm.generateMipMaps), xm._gammaSpace = !0) : xm.format = nm.glInternalFormat;
+         const Ym = nm.numberOfMipmapLevels > 1 && xm.generateMipMaps;
+         Om._unpackFlipY(!0), nm.uploadLevels(xm, xm.generateMipMaps), xm.width = nm.pixelWidth, xm.height = nm.pixelHeight, Om._setCubeMapTextureParams(xm, Ym, nm.numberOfMipmapLevels - 1), xm.isReady = !0, xm.onLoadedObservable.notifyObservers(xm), xm.onLoadedObservable.clear(), … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L728-L740` → after: `L436-L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L436-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L436-L448) · [Before (L728-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L728-L740)

```diff
-       loadData(hh, bh, Bh) {
-         const Vh = new DataView(hh.buffer),
-           kh = {
-             value: 0
-           },
-           Oh = sh(Vh, kh);
-         Zb(Oh, Vh, kh, vb.DefaultOutputType).then((hh => {
-           Rb(hh, Oh, Vh, kh);
-           const xh = Oh.dataWindow.xMax - Oh.dataWindow.xMin + 1,
-             vh = Oh.dataWindow.yMax - Oh.dataWindow.yMin + 1;
-           Bh(xh, vh, bh.generateMipMaps, !1, (() => {
-             const Bh = bh.NK();
-             bh.format = Oh.format, bh.type = hh.textureType, bh.invertY = !1, bh._gammaSpace = !Oh.linearSpace, hh.byteArray && Bh._uploadDataToTextureDirectly(bh, hh.byteArray, 0, 0, void 0, !0)
+       loadData(mm, xm, Qm, Om) {
+         if (Xm.IsValid(mm)) {
+           xm._invertVScale = !xm.invertY;
+           const am = new Xm(mm, 1),
+             Om = bm(am.glInternalFormat);
+           null !== Om ? (xm.format = Om, xm._useSRGBBuffer = xm.mD()._getUseSRGBBuffer(!0, !xm.generateMipMaps), xm._gammaSpace = !0) : xm.format = am.glInternalFormat, Qm(am.pixelWidth, am.pixelHeight, xm.generateMipMaps, !0, (() => {
+             am.uploadLevels(xm, xm.generateMipMaps)
+           }), am.isInvalid)
+         } else if (Fm.IsValid(mm)) {
+           new Fm(xm.mD())._uploadAsync(mm, xm, Om).then((() => {
+             Qm(xm.width, xm.height, xm.generateMipMaps, !0, (() => {}), !1)
+           }), (mm => {
+             am.c.Warn(`Failed to load KTX2 texture data: ${mm.message}`), Qm(0, 0, !1, !1, (() => {}), !0)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L742-L770` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/382.js#L450) · [Before (L742-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/382.js#L742-L770)

```diff
-         })).catch((hh => {
-           xh.c.Error("Failed to load EXR texture: ", hh)
-         }))
-       }
-     }
-     async function ob(hh) {
-       const bh = new DataView(hh),
-         Bh = {
-           value: 0
-         },
-         Vh = sh(bh, Bh);
-       try {
-         const hh = await Zb(Vh, bh, Bh, kb.Float);
-         return Rb(hh, Vh, bh, Bh), hh.byteArray ? {
-           width: Vh.dataWindow.xMax - Vh.dataWindow.xMin + 1,
-           height: Vh.dataWindow.yMax - Vh.dataWindow.yMin + 1,
- ... (13 more removed lines; see GitHub link above)
+         } else am.c.Error("texture missing KTX identifier"), Qm(0, 0, !1, !1, (() => {}), !0)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/383.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/383.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08)

#### 1. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/383.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/383.js#L4-L6)

```diff
-   55813: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Oh
+   55566: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       _TGATextureLoader: () => gm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L8-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/383.js#L8-L86) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/383.js#L8-L11)

```diff
-     var xh = Bh(43762);
-     const Vh = "bakedVertexAnimation",
-       kh = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
+     var am = Qm(43756);
+ 
+     function Xm(mm) {
+       let xm = 0;
+       return {
+         id_length: mm[xm++],
+         colormap_type: mm[xm++],
+         image_type: mm[xm++],
+         colormap_index: mm[xm++] | mm[xm++] << 8,
+         colormap_length: mm[xm++] | mm[xm++] << 8,
+         colormap_size: mm[xm++],
+         origin: [mm[xm++] | mm[xm++] << 8, mm[xm++] | mm[xm++] << 8],
+         width: mm[xm++] | mm[xm++] << 8,
+         height: mm[xm++] | mm[xm++] << 8,
+         pixel_size: mm[xm++],
+         flags: mm[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L13-L236` → after: `L88-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L88-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/383.js#L88-L99) · [Before (L13-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/383.js#L13-L236)

```diff
-       name: Vh,
-       shader: kh
-     }
-   },
-   55769: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Oh
-     });
-     var xh = Bh(43762);
-     const Vh = "bakedVertexAnimationDeclaration",
-       kh = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
-     const Oh = {
-       name: Vh,
-       shader: kh
-     }
- ... (208 more removed lines; see GitHub link above)
+       GetTGAHeader: Xm,
+       UploadContent: Om,
+       _getImageData8bits: function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
+         const cm = Qm,
+           Km = xm,
+           ym = mm.width,
+           em = mm.height;
+         let Fm, bm, Vm, Dm = 0;
+         const um = new Uint8Array(ym * em * 4);
+         for (Vm = am; Vm !== Om; Vm += Xm)
+           for (bm = nm; bm !== Ym; bm += gm, Dm++) Fm = cm[Dm], um[4 * (bm + ym * Vm) + 3] = 255, um[4 * (bm + ym * Vm) + 2] = Km[3 * Fm + 0], um[4 * (bm + ym * Vm) + 1] = Km[3 * Fm + 1], um[4 * (bm + ym * Vm) + 0] = Km[3 * Fm + 2];
+         return um
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L238-L243` → after: `L101-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L101-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/383.js#L101-L156) · [Before (L238-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/383.js#L238-L243)

```diff
-       vh = "defaultVertexDeclaration",
-       Zh = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
-     xh.d.IncludesShadersStore[vh] || (xh.d.IncludesShadersStore[vh] = Zh);
-     const Rh = {
-       name: vh,
-       shader: Zh
+       _getImageData16bits: function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
+         const cm = Qm,
+           Km = mm.width,
+           ym = mm.height;
+         let em, Fm, bm, Vm = 0;
+         const Dm = new Uint8Array(Km * ym * 4);
+         for (bm = am; bm !== Om; bm += Xm)
+           for (Fm = nm; Fm !== Ym; Fm += gm, Vm += 2) {
+             em = cm[Vm + 0] + (cm[Vm + 1] << 8);
+             const mm = 255 * ((31744 & em) >> 10) / 31 | 0,
+               xm = 255 * ((992 & em) >> 5) / 31 | 0,
+               Qm = 255 * (31 & em) / 31 | 0;
+             Dm[4 * (Fm + Km * bm) + 0] = mm, Dm[4 * (Fm + Km * bm) + 1] = xm, Dm[4 * (Fm + Km * bm) + 2] = Qm, Dm[4 * (Fm + Km * bm) + 3] = 32768 & em ? 0 : 255
+           }
+         return Dm
+       },
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L245-L388` → after: `L158-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L158-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/383.js#L158-L171) · [Before (L245-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/383.js#L245-L388)

```diff
-     var nh = Bh(55732),
-       oh = Bh(55741),
-       Wh = Bh(55748);
-     const Th = "uvAttributeDeclaration",
-       Hh = "#ifdef UV{X}\nattribute vec2 uv{X};\n#endif\n";
-     xh.d.IncludesShadersStore[Th] || (xh.d.IncludesShadersStore[Th] = Hh);
-     const th = {
-       name: Th,
-       shader: Hh
-     };
-     var fh = Bh(55756),
-       Xh = Bh(55765),
-       Kh = Bh(55769),
-       mh = Bh(55775);
-     const wh = "prePassVertexDeclaration",
-       lh = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vec3 vPosition;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vec3 vViewPos;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying float vNormViewDepth;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY … [truncated]
- ... (128 more removed lines; see GitHub link above)
+     class gm {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".env not supported in Cube."
+       }
+       loadData(mm, xm, Qm) {
+         const am = new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength),
+           nm = Xm(am);
+         Qm(nm.width, nm.height, xm.generateMipMaps, !1, (() => {
+           Om(xm, am)
+         }))
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/384.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/384.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L4-L135` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/384.js#L4) · [Before (L4-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/384.js#L4-L135)

```diff
-   55856: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Oh
-     });
-     var xh = Bh(43762);
-     const Vh = "clipPlaneFragment",
-       kh = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
-     const Oh = {
-       name: Vh,
-       shader: kh
-     }
-   },
-   55842: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Oh
- ... (116 more removed lines; see GitHub link above)
+   55568: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L137` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/384.js#L6-L7) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/384.js#L137)

```diff
-       defaultPixelShader: () => Gb
+       ReadExrDataAsync: () => yx,
+       _ExrTextureLoader: () => Kx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L139-L339` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L9-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/384.js#L9-L771) · [Before (L139-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/384.js#L139-L339)

```diff
-     var xh = Bh(43762);
-     const Vh = "decalFragmentDeclaration",
-       kh = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
-     const Oh = {
-         name: Vh,
-         shader: kh
-       },
-       vh = "defaultFragmentDeclaration",
-       Zh = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     xh.d.IncludesShadersStore[vh] || (xh.d.IncludesShadersStore[vh] = Zh);
-     const Rh = {
-       name: vh,
-       shader: Zh
-     };
-     var nh = Bh(55732),
- ... (185 more removed lines; see GitHub link above)
+     var am = Qm(43756),
+       Xm = Qm(43891),
+       Om = Qm(43987);
+     const nm = 4,
+       gm = 4,
+       Ym = 1,
+       cm = 2,
+       Km = 8,
+       ym = 65536,
+       em = ym >> 3,
+       Fm = 14,
+       bm = 65537,
+       Vm = 1 << Fm,
+       Dm = Vm - 1,
+       um = 59,
+       Pm = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/385.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/385.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L4-L8` → after: `L4-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L4-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/385.js#L4-L126) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/385.js#L4-L8)

```diff
-   55756: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Oh
-     });
-     var xh = Bh(43762);
+   55658: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "bakedVertexAnimation",
+       Om = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55609: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm
+ ... (107 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L17` → after: `L135-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L135-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/385.js#L135-L226) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/385.js#L17)

```diff
-   66983: (hh, bh, Bh) => {
+   55615: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "instancesDeclaration",
+       Om = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55645: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => nm
+ ... (76 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L19-L24` → after: `L228-L382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L228-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/385.js#L228-L382) · [Before (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/385.js#L19-L24)

```diff
-       rgbdDecodePixelShader: () => Zh
-     });
-     var xh = Bh(43762),
-       Vh = Bh(55756);
-     const kh = "rgbdDecodePixelShader",
-       Oh = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+       defaultVertexShader: () => sx
+     });
+     var am = Qm(43758);
+     const Xm = "decalVertexDeclaration",
+       Om = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+         name: Xm,
+         shader: Om
+       },
+       gm = "defaultVertexDeclaration",
+       Ym = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     am.d.IncludesShadersStore[gm] || (am.d.IncludesShadersStore[gm] = Ym);
+     const cm = {
+       name: gm,
+       shader: Ym
+ ... (139 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L26` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/385.js#L384) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/385.js#L26)

```diff
-     const vh = [Vh.e];
+     const dx = [nm, cm, Km.e, ym.e, em.e, Vm, Dm.c, um.c, Pm.c, tm.e, Zm, km.e, Tm, sm, Gm.e, fm.c, Nm, Em, lm, Wm, jm.b, Lm, Hm, mx.e, xx.b, Qx.d, Ox, Yx, Kx, Fx, bx.c, Vx.b, Px, tx.d, Zx, Sx];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/386.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/386.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/386.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/386.js#L4)

```diff
-   55756: (hh, bh, Bh) => {
+   55701: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L8` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L8-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/386.js#L8-L74) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/386.js#L8)

```diff
-     var xh = Bh(43762);
+     var am = Qm(43758);
+     const Xm = "clipPlaneFragment",
+       Om = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55686: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "clipPlaneFragmentDeclaration",
+       Om = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L17` → after: `L83-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L83-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/386.js#L83-L135) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/386.js#L17)

```diff
-   67e3: (hh, bh, Bh) => {
+   55641: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "logDepthDeclaration",
+       Om = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55623: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => nm
+ ... (37 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L19` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/386.js#L137) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/386.js#L19)

```diff
-       rgbdEncodePixelShader: () => Zh
+       defaultPixelShader: () => Wx
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L21-L24` → after: `L139-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L139-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/386.js#L139-L333) · [Before (L21-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/386.js#L21-L24)

```diff
-     var xh = Bh(43762),
-       Vh = Bh(55756);
-     const kh = "rgbdEncodePixelShader",
-       Oh = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     var am = Qm(43758);
+     const Xm = "decalFragmentDeclaration",
+       Om = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+         name: Xm,
+         shader: Om
+       },
+       gm = "defaultFragmentDeclaration",
+       Ym = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     am.d.IncludesShadersStore[gm] || (am.d.IncludesShadersStore[gm] = Ym);
+     const cm = {
+       name: gm,
+       shader: Ym
+     };
+     var Km = Qm(55580),
+ ... (179 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L26` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/386.js#L335) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/386.js#L26)

```diff
-     const vh = [Vh.e];
+     const ix = [nm, cm, Km.e, ym.e, em.e, Vm, Pm, Am, Zm.e, km.c, Tm, sm, hm, wm, Bm, Mm, jm, Lm, Hm, Qx, Ox, Yx, Kx, Fx, bx.e, Vx.b, Dx.c, ux.e, Jx, kx, Tx, sx, hx, wx, Ix.b, px];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/387.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/387.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358)

#### 1. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/387.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/387.js#L4)

```diff
-   55813: (hh, bh, Bh) => {
+   55600: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/387.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/387.js#L6)

```diff
-       d: () => Oh
+       c: () => nm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/387.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/387.js#L8-L10)

```diff
-     var xh = Bh(43762);
-     const Vh = "bakedVertexAnimation",
-       kh = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     var am = Qm(43758);
+     const Xm = "helperFunctions",
+       Om = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/387.js#L17-L19) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/387.js#L17-L19)

```diff
-   55769: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Oh
+   66727: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       rgbdDecodePixelShader: () => Ym
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L21-L164` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L21-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/387.js#L21-L24) · [Before (L21-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/387.js#L21-L164)

```diff
-     var xh = Bh(43762);
-     const Vh = "bakedVertexAnimationDeclaration",
-       kh = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
-     const Oh = {
-       name: Vh,
-       shader: kh
-     }
-   },
-   55765: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Oh
-     });
-     var xh = Bh(43762);
-     const Vh = "bonesDeclaration",
-       kh = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
- ... (128 more removed lines; see GitHub link above)
+     var am = Qm(43758),
+       Xm = Qm(55600);
+     const Om = "rgbdDecodePixelShader",
+       nm = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L166` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/387.js#L26) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/387.js#L166)

```diff
-     const Xh = [Vh.c, kh.c, Oh.b, vh.d, Zh.c, Rh.b, nh.c, oh.d, Wh.d, Th.e, Hh.e];
+     const gm = [Xm.c];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/388.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/388.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/388.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/388.js#L4)

```diff
-   55856: (hh, bh, Bh) => {
+   55600: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/388.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/388.js#L6)

```diff
-       e: () => Oh
+       c: () => nm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/388.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/388.js#L8-L10)

```diff
-     var xh = Bh(43762);
-     const Vh = "clipPlaneFragment",
-       kh = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     var am = Qm(43758);
+     const Xm = "helperFunctions",
+       Om = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/388.js#L17-L19) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/388.js#L17-L19)

```diff
-   55842: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Oh
+   66739: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       rgbdEncodePixelShader: () => Ym
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L21-L66` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L21-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/388.js#L21-L24) · [Before (L21-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/388.js#L21-L66)

```diff
-     var xh = Bh(43762);
-     const Vh = "clipPlaneFragmentDeclaration",
-       kh = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
-     const Oh = {
-       name: Vh,
-       shader: kh
-     }
-   },
-   55865: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Oh
-     });
-     var xh = Bh(43762);
-     const Vh = "fogFragment",
-       kh = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
- ... (30 more removed lines; see GitHub link above)
+     var am = Qm(43758),
+       Xm = Qm(55600);
+     const Om = "rgbdEncodePixelShader",
+       nm = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L68` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/388.js#L26) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/388.js#L68)

```diff
-     const nh = [Vh.d, kh.e, Oh.e, vh.e];
+     const gm = [Xm.c];
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/389.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/389.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L4)

```diff
-   55942: (hh, bh, Bh) => {
+   55658: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L6)

```diff
-       b: () => Oh
+       d: () => nm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L8)

```diff
-     var xh = Bh(43762);
+     var am = Qm(43758);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L10-L11) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L10-L11)

```diff
-       kh = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
+       Om = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L17)

```diff
-   55903: (hh, bh, Bh) => {
+   55609: (mm, xm, Qm) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L21)

```diff
-     var xh = Bh(43762);
+     var am = Qm(43758);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L23-L24) · [Before (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L23-L24)

```diff
-       kh = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
+       Om = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L30)

```diff
-   55896: (hh, bh, Bh) => {
+   55602: (mm, xm, Qm) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L32)

```diff
-       d: () => Oh
+       c: () => nm
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L34)

```diff
-     var xh = Bh(43762);
+     var am = Qm(43758);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L36-L37) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L36-L37)

```diff
-       kh = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
-     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
+       Om = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L43) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L43)

```diff
-   55940: (hh, bh, Bh) => {
+   55653: (mm, xm, Qm) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L45) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L45)

```diff
-       c: () => Oh
+       b: () => nm
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L47) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L47)

```diff
-     var xh = Bh(43762);
+     var am = Qm(43758);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L49-L50` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L49-L50) · [Before (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L49-L50)

```diff
-       kh = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
-     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
+       Om = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L56) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L56)

```diff
-   55947: (hh, bh, Bh) => {
+   55662: (mm, xm, Qm) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/389.js#L58) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/389.js#L58)

```diff
-       d: () => Oh
+       c: () => nm
```
