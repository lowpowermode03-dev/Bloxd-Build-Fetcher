# Changed — Bundle Modifications Report (Part 007 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `7 / 182` (**332** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 15. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L217-L221` → after: `L470-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L470-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L470-L476) · [Before (L217-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L217-L221)

```diff
-         if (/^\s*(-{3,}|\*{3,})\s*$/.test(mm)) {
-           Um.push({
-             kind: "rule"
-           }), dm++;
-           continue
+         exec(mm) {
+           this.matcherRe.lastIndex = this.lastIndex;
+           const xm = this.matcherRe.exec(mm);
+           if (!xm) return null;
+           const Qm = xm.findIndex(((mm, xm) => xm > 0 && void 0 !== mm)),
+             am = this.matchIndexes[Qm];
+           return xm.splice(0, Qm), Object.assign(xm, am)
```

#### 16. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L223-L232` → after: `L478-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L478-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L478-L481) · [Before (L223-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L223-L232)

```diff
-         if (mm.trim().startsWith("|") && dm + 1 < Hm.length && /^\s*\|[\s:|-]+\|\s*$/.test(Hm[dm + 1])) {
-           const xm = Lm(mm),
-             Am = [];
-           for (dm += 2; dm < Hm.length && Hm[dm].trim().startsWith("|");) Am.push(Lm(Hm[dm])), dm++;
-           Um.push({
-             kind: "table",
-             header: xm,
-             rows: Am
-           });
-           continue
+       }
+       class am {
+         constructor() {
+           this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
```

#### 17. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L234-L241` → after: `L483-L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L483-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L483-L489) · [Before (L234-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L234-L241)

```diff
-         if (mm.startsWith(">")) {
-           const mm = [];
-           for (; dm < Hm.length && Hm[dm].startsWith(">");) mm.push(Hm[dm].replace(/^>\s?/, "")), dm++;
-           Um.push({
-             kind: "quote",
-             blocks: am(mm.join("\n"))
-           });
-           continue
+         getMatcher(mm) {
+           if (this.multiRegexes[mm]) return this.multiRegexes[mm];
+           const xm = new Qm;
+           return this.rules.slice(mm).forEach((mm => {
+             let [Qm, am] = mm;
+             return xm.addRule(Qm, am)
+           })), xm.compile(), this.multiRegexes[mm] = xm, xm
```

#### 18. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L243-L250` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L491-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L491-L492) · [Before (L243-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L243-L250)

```diff
-         const Bm = mm.match(hm);
-         if (Bm) {
-           Um.push({
-             kind: "image",
-             alt: Bm[1],
-             src: Bm[2]
-           }), dm++;
-           continue
+         resumingScanAtSamePosition() {
+           return 0 !== this.regexIndex
```

#### 19. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L252-L261` → after: `L494-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L494-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L494-L509) · [Before (L252-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L252-L261)

```diff
-         if (Fm.test(mm)) {
-           const xm = [],
-             Am = /^\s*\d+\./.test(mm);
-           for (; dm < Hm.length && !Pm(Hm[dm]) && (Fm.test(Hm[dm]) || /^\s+\S/.test(Hm[dm]));) xm.push(Hm[dm]), dm++;
-           Um.push({
-             kind: "list",
-             ordered: Am,
-             items: bm(xm)
-           });
-           continue
+         considerAll() {
+           this.regexIndex = 0
+         }
+         addRule(mm, xm) {
+           this.rules.push([mm, xm]), "yy" === xm.type && this.count++
+         }
+         exec(mm) {
+           const xm = this.getMatcher(this.regexIndex);
+           xm.lastIndex = this.lastIndex;
+           let Qm = xm.exec(mm);
+           if (this.resumingScanAtSamePosition())
+             if (Qm && Qm.index === this.lastIndex);
+             else {
+               const xm = this.getMatcher(0);
+               xm.lastIndex = this.lastIndex + 1, Qm = xm.exec(mm)
+             } return Qm && (this.regexIndex += Qm.position + 1, this.regexIndex === this.count && this.considerAll()), Qm
```

#### 20. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L270` → after: `L512-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L512-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L512-L546) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L270)

```diff
-       return Um
+       if (mm.compilerExtensions || (mm.compilerExtensions = []), mm.contains && mm.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
+       return mm.classNameAliases = Xm(mm.classNameAliases || {}),
+         function Qm(Om, nm) {
+           const gm = Om;
+           if (Om.isCompiled) return gm;
+           [lm, Wm, Xx, qm].forEach((mm => mm(Om, nm))), mm.compilerExtensions.forEach((mm => mm(Om, nm))), Om.__beforeBegin = null, [Mm, im, jm].forEach((mm => mm(Om, nm))), Om.isCompiled = !0;
+           let Ym = null;
+           return "object" === typeof Om.keywords && Om.keywords.$pattern && (Om.keywords = Object.assign({}, Om.keywords), Ym = Om.keywords.$pattern, delete Om.keywords.$pattern), Ym = Ym || /\w+/, Om.keywords && (Om.keywords = Lm(Om.keywords, mm.case_insensitive)), gm.keywordPat … [truncated]
+             return function(mm) {
+               mm.variants && !mm.cachedVariants && (mm.cachedVariants = mm.variants.map((function(xm) {
+                 return Xm(mm, {
+                   variants: null
+                 }, xm)
+               })));
+               if (mm.cachedVariants) return mm.cachedVariants;
+               if (nx(mm)) return Xm(mm, {
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L274-L284` → after: `L550-L874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L550-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L550-L874) · [Before (L274-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L274-L284)

```diff
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
-       const Um = am(mm);
-       let dm = "";
-       const xm = [],
-         Am = [],
-         Dm = new Map;
-       for (const Lm of Um) {
-         if ("heading" === Lm.kind) {
-           var Bm;
-           const mm = (null !== (Bm = Dm.get(Lm.anchor)) && void 0 !== Bm ? Bm : 0) + 1;
-           Dm.set(Lm.anchor, mm), mm > 1 && (Lm.anchor = `${Lm.anchor}-${mm}`)
+       return !!mm && (mm.endsWithParent || nx(mm.starts))
+     }
+     class gx extends Error {
+       constructor(mm, xm) {
+         super(mm), this.name = "HTMLInjectionError", this.html = xm
+       }
+     }
+     const Yx = am,
+       vx = Xm,
+       cx = Symbol("nomatch"),
+       Kx = function(mm) {
+         const am = Object.create(null),
+           Xm = Object.create(null),
+           Om = [];
+         let nm = !0;
+         const gm = "Could not find the language '{}', did you forget to load/include a language module?",
+ ... (309 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L286-L288` → after: `L876-L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L876-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L876-L878) · [Before (L286-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L286-L288)

```diff
-         if ("heading" === Lm.kind && 1 === Lm.level && !dm) {
-           dm = Lm.text;
-           continue
+ 
+         function km(mm) {
+           return mm = (mm || "").toLowerCase(), am[mm] || am[Xm[mm]]
```

#### 23. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L290-L295` → after: `L880-L887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L880-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L880-L887) · [Before (L290-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L290-L295)

```diff
-         if ("heading" === Lm.kind && Lm.level <= Hm) {
-           Am.push({
-             heading: Lm,
-             blocks: []
-           });
-           continue
+ 
+         function om(mm, xm) {
+           let {
+             languageName: Qm
+           } = xm;
+           "string" === typeof mm && (mm = [mm]), mm.forEach((mm => {
+             Xm[mm.toLowerCase()] = Qm
+           }))
```

#### 24. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L297-L304` → after: `L889-L892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L889-L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L889-L892) · [Before (L297-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L297-L304)

```diff
-         const mm = Am.at(-1);
-         mm ? mm.blocks.push(Lm) : xm.push(Lm)
-       }
-       const Pm = mm => {
-         for (;
-           "rule" === (null === (Hm = mm.at(-1)) || void 0 === Hm ? void 0 : Hm.kind);) {
-           var Hm;
-           mm.pop()
+ 
+         function Sm(mm) {
+           const xm = km(mm);
+           return xm && !xm.disableAutodetect
```

#### 25. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L307-L308` → after: `L1189-L1217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R1189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L1189-L1217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L1189-L1217) · [Before (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L307-L308)

```diff
-       Pm(xm);
-       for (const Lm of Am) Pm(Lm.blocks);
+       var Um;
+       const Nm = {
+           yy: xm.concat(/\./, xm.lookahead(xm.concat(Qm, /(?![0-9A-Za-z$_(])/))),
+           end: Qm,
+           excludeBegin: !0,
+           keywords: "prototype",
+           className: "property",
+           relevance: 0
+         },
+         wm = {
+           match: [/get|set/, /\s+/, Qm, /(?=\()/],
+           className: {
+             1: "keyword",
+             3: "title.function"
+           },
+           contains: [{
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L310-L312` → after: `L1219-L1322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R1219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L1219-L1322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L1219-L1322) · [Before (L310-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L310-L312)

```diff
-         title: dm,
-         intro: xm,
-         sections: Am
+         name: "JavaScript",
+         aliases: ["js", "jsx", "mjs", "cjs"],
+         keywords: bm,
+         exports: {
+           PARAMS_CONTAINS: rm,
+           CLASS_REFERENCE: Gm
+         },
+         illegal: /#(?![$_A-z])/,
+         contains: [mm.SHEBANG({
+           label: "shebang",
+           binary: "node",
+           relevance: 5
+         }), {
+           label: "use_strict",
+           className: "meta",
+           relevance: 10,
+ ... (88 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L317-L327` → after: `L1340-L1669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R1340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L1340-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L1340-L1669) · [Before (L317-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L317-L327)

```diff
-       return [{
-         heading: null,
-         blocks: mm.intro
-       }, ...mm.sections.map((mm => ({
-         heading: mm.heading,
-         blocks: mm.blocks
-       })))]
-     }
- 
-     function lm(mm) {
-       return mm.flatMap((mm => "code" === mm.kind ? [mm] : "quote" === mm.kind ? lm(mm.blocks) : []))
+       const xm = mm.regex,
+         Qm = am,
+         ym = "<>",
+         em = "</>",
+         Fm = {
+           yy: /<[A-Za-z0-9\\._:-]+/,
+           end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
+           isTrulyOpeningTag: (mm, xm) => {
+             const Qm = mm[0].length + mm.index,
+               am = mm.input[Qm];
+             if ("<" === am || "," === am) return void xm.ignoreMatch();
+             let Xm;
+             ">" === am && (((mm, xm) => {
+               let {
+                 after: Qm
+               } = xm;
+ ... (314 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L331-L349` → after: `L1673-L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R1673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L1673-L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L1673-L1723) · [Before (L331-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L331-L349)

```diff
-       switch (mm.kind) {
-         case "heading":
-         case "paragraph":
-           return mm.text;
-         case "code":
-           return mm.code;
-         case "table":
-           return [mm.header, ...mm.rows].map((mm => mm.join(" "))).join(" ");
-         case "list": {
-           const Hm = mm => mm.map((mm => `${mm.text} ${Hm(mm.children)}`)).join(" ");
-           return Hm(mm.items)
-         }
-         case "quote":
-           return mm.blocks.map(Im).join(" ");
-         case "image":
-           return mm.alt;
- ... (3 more removed lines; see GitHub link above)
+       const xm = mm.regex,
+         Qm = ym(mm),
+         nm = am,
+         gm = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
+         Ym = {
+           yy: [/namespace/, /\s+/, mm.IDENT_RE],
+           beginScope: {
+             1: "keyword",
+             3: "title.class"
+           }
+         },
+         em = {
+           beginKeywords: "interface",
+           end: /\{/,
+           excludeEnd: !0,
+           keywords: {
+ ... (35 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 1. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L4-L5` → after: `L4-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L4-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/117.js#L4-L350) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/117.js#L4-L5)

```diff
-   8488: mm => {
-     mm.exports = '# Block Names (1641 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   8462: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Vm
+     });
+     const am = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
+       Xm = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
+       Om = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
+       nm = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
+       gm = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
+       Ym = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
+     var cm = Qm(8470),
+       Km = Qm(8475);
+     const ym = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
+       em = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+ 
+     function Fm(mm) {
+ ... (331 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/118.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/118.js#L4-L5)

```diff
-   8491: mm => {
-     mm.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   8470: mm => {
+     mm.exports = '# Block Names (1641 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/119.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/119.js#L2)

```diff
- export const ids = [119, 150];
+ export const ids = [119];
```

#### 2. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4-L32636` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/119.js#L4-L9) · [Before (L4-L32636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/119.js#L4-L32636)

```diff
-     10332: (mm, Hm, Um) => {
-       Um.d(Hm, {
-         d: () => sm
-       });
-       var dm = Um(50),
-         xm = Um(1946),
-         Am = Um(1988),
-         Dm = Um(3135),
-         Bm = Um(1376),
-         Pm = Um(1957),
-         Lm = Um(1822),
-         Fm = Um(1844),
-         hm = Um(1319),
-         bm = Um.n(hm),
-         am = Um(10319),
-         km = Um(1361);
- ... (32617 more removed lines; see GitHub link above)
+   8475: mm => {
+     mm.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   }
+ };
+ Object.freeze(modules);
+ for (const mm in modules) Object.freeze(modules[mm]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/120.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/120.js#L2)

```diff
- export const ids = [120];
+ export const ids = [120, 151];
```

#### 2. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4-L4704` → after: `L4-L32636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4-L32636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/120.js#L4-L32636) · [Before (L4-L4704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/120.js#L4-L4704)

```diff
-   8532: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       default: () => dm
-     });
-     const dm = String.raw`export interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- 		/**
-  * Get position of a player / entity.
- ... (4685 more removed lines; see GitHub link above)
+     10288: (mm, xm, Qm) => {
+       Qm.d(xm, {
+         b: () => tm
+       });
+       var am = Qm(54),
+         Xm = Qm(1934),
+         Om = Qm(1994),
+         nm = Qm(3112),
+         gm = Qm(1394),
+         Ym = Qm(1949),
+         cm = Qm(1809),
+         Km = Qm(1835),
+         ym = Qm(1349),
+         em = Qm.n(ym),
+         Fm = Qm(10277),
+         bm = Qm(1375);
+ ... (32617 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 1. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/121.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/121.js#L4-L7)

```diff
-   8620: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => lm,
-       i: () => Im
+   8491: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => am
```

#### 2. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L9-L1284` → after: `L8-L4700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8-L4700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/121.js#L8-L4700) · [Before (L9-L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/121.js#L9-L1284)

```diff
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(50),
-       Dm = Um(1471),
-       Bm = Um(8628),
-       Pm = Um(2660),
-       Lm = Um(4965),
-       Fm = Um(8635),
-       hm = Um(1361);
-     const bm = new WeakMap;
-     let am = 0;
- 
-     function km(mm) {
-       let Hm = bm.get(mm);
-       return void 0 === Hm && (Hm = am++, bm.set(mm, Hm)), Hm
-     }
- ... (1260 more removed lines; see GitHub link above)
+     const am = String.raw`export interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4677 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 1. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L6-L110` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L6-L7) · [Before (L6-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L6-L110)

```diff
-       A: () => IH,
-       Ab: () => Fm,
-       Bc: () => xm.l,
-       Bd: () => bm,
-       C: () => Zm,
-       Cc: () => Nm,
-       Ce: () => Gm,
-       Db: () => dm.ib,
-       E: () => Dm,
-       Ec: () => BH,
-       Ee: () => um,
-       F: () => om,
-       Fb: () => Vm,
-       Fd: () => tm,
-       Hb: () => dH,
-       Hd: () => dm.Cc,
- ... (89 more removed lines; see GitHub link above)
+       c: () => Dm,
+       g: () => um
```

#### 2. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L112-L116` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L9-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L9-L19) · [Before (L112-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L112-L116)

```diff
-     var dm = Um(8576),
-       xm = Um(4938);
-     const Am = Math.round(1e3 / dm.Jc),
-       Dm = 4,
-       Bm = 2;
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(54),
+       nm = Qm(1469),
+       gm = Qm(8578),
+       Ym = Qm(2653),
+       cm = Qm(5067),
+       Km = Qm(8583),
+       ym = Qm(1375);
+     const em = new WeakMap;
+     let Fm = 0;
```

#### 3. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L118-L119` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L21-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L21-L23) · [Before (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L118-L119)

```diff
-     function Pm() {
-       return crypto.getRandomValues(new Uint32Array(Bm))
+     function bm(mm) {
+       let xm = em.get(mm);
+       return void 0 === xm && (xm = Fm++, em.set(mm, xm)), xm
```

#### 4. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L142` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L27-L40) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L142)

```diff
-       return (mm.nametagsHidden ? Qm.NametagsHidden : 0) | (mm.crouchToggle ? Qm.CrouchToggle : 0) | (mm.bhopDisabled ? Qm.BhopDisabled : 0) | (mm.disableBobbing ? Qm.DisableBobbing : 0) | (mm.ezTowering ? Qm.EzTowering | Qm.EzTowerJump : 0) | (mm.ezBridging ? Qm.EzBridging : 0)  … [truncated]
+       let {
+         piece: xm
+       } = mm;
+       return "space" === xm.kind ? (0, ym.jsx)(ym.Fragment, {
+         children: xm.text
+       }) : (0, ym.jsx)("span", {
+         className: "DialogueWord",
+         style: {
+           "--word-delay": `${xm.delayMs}ms`
+         },
+         children: (0, ym.jsx)(gm.b, {
+           text: "icon" === xm.kind ? `[[${xm.icon}]]` : xm.text
+         })
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L181-L186` → after: `L44-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L44-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L44-L66) · [Before (L181-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L181-L186)

```diff
-       const Hm = {
-         off: 0,
-         lit: am.CellLight,
-         all: am.CellLight | am.CellLightUnlit
-       } [mm.cellLight];
-       return (mm.showFog ? am.ShowFog : 0) | (mm.lighting ? am.Lighting : 0) | (mm.chunkFade ? am.ChunkFade : 0) | Hm
+       let {
+         display: xm
+       } = mm;
+       const {
+         selectedLanguage: Qm
+       } = (0, nm.A)(), am = (0, Om.useMemo)((() => (0, Km.e)((0, Km.i)(xm).plan.pieces)), [xm, Qm.code]);
+       return (0, ym.jsxs)("div", {
+         className: Xm()("Dialogue", {
+           DialogueAnimateIn: !1 !== xm.animateIn
+         }),
+         children: [xm.speakerName && (0, ym.jsx)(Ym.b, {
+           text: xm.speakerName,
+           className: "DialogueSpeaker"
+         }), (0, ym.jsx)("p", {
+           className: "DialogueLine",
+           children: am.map(((mm, xm) => 1 === mm.length && "space" === mm[0].kind ? mm[0].text : (0, ym.jsx)("span", {
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L189-L216` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L560-L561) · [Before (L189-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L189-L216)

```diff
-         ResetFirst: 1,
-         AdStart: 2,
-         PreventMovement: 4,
-         AdEnd: 8,
-         PayloadMaxBytes: 1 << 20
-       },
-       Qm = {
-         NametagsHidden: 1,
-         CrouchToggle: 2,
-         BhopDisabled: 4,
-         DisableBobbing: 8,
-         EzTowering: 16,
-         EzBridging: 32,
-         ShowChunkBorders: 64,
-         TouchWalk: 128,
-         EdgeGuard: 256,
- ... (12 more removed lines; see GitHub link above)
+         getState: () => Om.c.getCurrentState(),
+         onFrame: Xm.ib
```

#### 7. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L218-L222` → after: `L563-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L563-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L563-L583) · [Before (L218-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L218-L222)

```diff
-       Xm = {
-         Add: 1,
-         Clear: 2
-       },
-       tm = 1,
+       gm = (0, am.createContext)(nm);
+ 
+     function Ym() {
+       return (0, am.useContext)(gm)
+     }
+   },
+   8583: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Um,
+       i: () => hm
+     });
+     var am = Qm(8591),
+       Xm = Qm(454);
+     const Om = 120,
+       nm = 260,
+       gm = 1.15,
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L224-L231` → after: `L585-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L585-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L585-L593) · [Before (L224-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L224-L231)

```diff
-       Zm = 16777215,
-       Cm = 4,
-       nm = {
-         Resume: 1
-       },
-       om = {
-         Held: 1
-       };
+       bm = "[\"')\\]\u300d\u300f\uff09]*",
+       Vm = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${bm}$`),
+       Dm = new RegExp(`[?\uff1f]${bm}$`),
+       um = new RegExp(`[!\uff01]${bm}$`),
+       Pm = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+       tm = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
+       Jm = new RegExp(`[${tm}]`),
+       Am = new RegExp(`[${tm}]|[^${tm}]+`, "g"),
+       Zm = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;
```

#### 9. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L233-L234` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L595-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L595-L598) · [Before (L233-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L233-L234)

```diff
-     function zm(mm, Hm) {
-       return (mm | Hm << 8) >>> 0
+     function km(mm) {
+       let xm = 2166136261;
+       for (let Qm = 0; Qm < mm.length; Qm++) xm ^= mm.charCodeAt(Qm), xm = Math.imul(xm, 16777619);
+       return (xm >>> 0) / 4294967295 * 2 - 1
```

#### 10. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L238` → after: `L602-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L602-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L602-L615) · [Before (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L238)

```diff
-       return 255 & mm
+       var xm;
+       if (Jm.test(mm)) return 1;
+       const Qm = mm.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         am = Qm.replace(/[^0-9]/g, "");
+       if (am.length > 0 && !/\p{L}/u.test(Qm)) return Math.min(am.length, 4);
+       const Xm = null !== (xm = Qm.match(Zm)) && void 0 !== xm ? xm : [];
+       if (0 === Xm.length) {
+         var Om, nm;
+         const mm = null !== (Om = null === (nm = Qm.match(/\p{L}/gu)) || void 0 === nm ? void 0 : nm.length) && void 0 !== Om ? Om : 0;
+         return 0 === mm ? 0 : Math.min(Math.max(1, Math.round(mm / 2.5)), Fm)
+       }
+       const gm = Qm.replace(/[^\p{L}]/gu, ""),
+         Ym = Xm.length > 1 && "e" === Xm.at(-1) && gm.endsWith("e") && !gm.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(mm.replace(/[^\p{L}]/gu, ""));
+       return Math.min(Xm.length - (Ym ? 1 : 0), Fm)
```

#### 11. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L242` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L619) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L242)

```diff
-       return mm >>> 8
+       return mm.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
```

#### 12. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L246` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L623-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L623-L624) · [Before (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L246)

```diff
-       return mm + 3 & -4
+       const xm = mm.replace(/[^\p{L}]/gu, "");
+       return xm.length >= 2 && xm === xm.toUpperCase() && xm !== xm.toLowerCase()
```

#### 13. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L248-L279` → after: `L626-L724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L626-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L626-L724) · [Before (L248-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L248-L279)

```diff
-     const em = 16777216,
-       Sm = 20;
-     const rm = 8,
-       gm = 8,
-       ym = 16777216,
-       Em = {
-         JobResult: 1,
-         WorkerStarted: 2,
-         WorkerLost: 3,
-         WorldgenResult: 4,
-         WorldgenStarted: 5,
-         WorldgenLost: 6
-       },
-       Vm = {
-         Ok: 0,
-         Refused: 1,
- ... (16 more removed lines; see GitHub link above)
+ 
+     function rm(mm, xm) {
+       var Qm;
+       const Fm = xm && (0, am.l)(xm),
+         bm = null !== (Qm = null === Fm || void 0 === Fm ? void 0 : Fm.syllableMs) && void 0 !== Qm ? Qm : am.c,
+         tm = function(mm) {
+           const xm = [];
+           for (const am of (0, Xm.Nc)(mm))
+             if ("string" === typeof am)
+               for (const mm of am.split(/(\s+)/)) {
+                 if ("" === mm) continue;
+                 if (/^\s+$/.test(mm)) {
+                   xm.push({
+                     kind: "space",
+                     text: mm
+                   });
+ ... (83 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L282` → after: `L727-L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L727-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L727-L729) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L282)

```diff
-       return mm === fm.WorldgenSeed || mm === fm.Generate
+       if ("string" === typeof mm) return mm;
+       const xm = sm.g.get().getCurrentLanguageCode();
+       return (0, dm.s)(xm, mm.translationKey, (0, dm.q)(mm.params, Gm.e.shown))
```

#### 15. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L284-L346` → after: `L731-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L731-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L731-L845) · [Before (L284-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L284-L346)

```diff
-     const wm = 4,
-       Ym = 99,
-       im = {
-         PAIRS_MAX: 16,
-         FIXED_WORDS: 2,
-         PAIR_WORDS: 2,
-         WORDS_MAX: 34
-       },
-       mH = {
-         BYTES: 12,
-         WEBGPU: 1,
-         GL: 2,
-         WEBGPU_LOSSES_MAX: 2,
-         LOST: 0,
-         PIPELINE_FAILED: 1,
-         RESTORE_LOST: 2
- ... (47 more removed lines; see GitHub link above)
+ 
+     function hm(mm) {
+       const xm = void 0 === mm.voice ? null : (0, am.p)(mm.voice),
+         Qm = xm && (0, am.l)(xm);
+       return {
+         plan: rm(fm(mm.line), Qm),
+         synth: Qm
+       }
+     }
+ 
+     function Um(mm) {
+       const xm = [];
+       let Qm = [];
+       for (const [Xm, Om] of mm.entries()) {
+         var am;
+         "space" === Om.kind && (" " !== Om.text || "icon" !== (null === (am = mm[Xm + 1]) || void 0 === am ? void 0 : am.kind)) ? (Qm.length > 0 && xm.push(Qm), xm.push([Om]), Qm = []) : Qm.push(Om)
+ ... (99 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L348-L352` → after: `L847-L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L847-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L847-L878) · [Before (L348-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L348-L352)

```diff
-       RH = {
-         BYTES: 16,
-         STRING_TYPE_BYTES: 24,
-         STRING_TYPE: 65535,
-         ERROR: 65534
+       timedClick: class {
+         constructor(mm, xm, Qm) {
+           var am;
+           this.resolveRequest = xm, this.tearDownNotification = Qm, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = mm, this.timeWindowMs = null !== (am = this.parameters.mn) && void … [truncated]
+         }
+         handleMouseInput(mm) {
+           if (!mm || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(mm) {
+           this.isCompleted = !0, this.resolveRequest(mm)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L354-L358` → after: `L880-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L880-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L880-L941) · [Before (L354-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L354-L358)

```diff
-       lH = {
-         None: 0,
-         Bytes: 1,
-         Msgpack: 2,
-         MsgpackBin: 3
+       gravityBar: class {
+         constructor(mm, xm, Qm) {
+           var am;
+           this.resolveRequest = xm, this.tearDownNotification = Qm, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const Xm = mm;
+           this.parameters = {
+             ...Xm,
+             nn: Om.c.clamp(Xm.nn, .05, 1)
+           }, this.progress = null !== (am = Xm.qO) && void 0 !== am ? am : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(mm) {
+           this.isMouseDown = mm
+         }
+         handleTick(mm) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(mm))
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L360-L368` → after: `L943-L989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L943-L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L943-L989) · [Before (L360-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L360-L368)

```diff
-       IH = 12,
-       NH = {
-         Activated: 1,
-         Error: 2,
-         Left: 3,
-         Closed: 4,
-         Held: 5,
-         Resumed: 6,
-         ResumeRefused: 7
+       precisionBar: class {
+         constructor(mm, xm, Qm) {
+           var am, Xm, nm, gm, Ym;
+           this.resolveRequest = xm, this.tearDownNotification = Qm, this.startTime = void 0, this.speed = void 0, this.Fn = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const cm = mm;
+           this.parameters = {
+             ...cm,
+             speed: null !== (am = cm.speed) && void 0 !== am ? am : .5,
+             Fn: Om.c.clamp(cm.Fn, .05, 1),
+             label: null !== (Xm = cm.label) && void 0 !== Xm ? Xm : [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: null !== (nm = cm.icon) && void 0 !== nm ? nm : null,
+             scale: null !== (gm = cm.scale) && void 0 !== gm ? gm : 1,
+             rotation: null !== (Ym = cm.rotation) && void 0 !== Ym ? Ym : 0
+           }, this.speed = this.parameters.speed, this.Fn = this.parameters.Fn, this.startTime = Date.now()
+ ... (31 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L370` → after: `L991-L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L991-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L991-L1034) · [Before (L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L370)

```diff
-       sH = 67108864;
+       rhythmClick: class {
+         constructor(mm, xm, Qm) {
+           this.resolveRequest = xm, this.tearDownNotification = Qm, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = mm, this.shrinkStartT … [truncated]
+         }
+         handleMouseInput(mm) {
+           if (!mm || this.isCompleted) return;
+           const xm = this.getOuterCircleProgress();
+           if (xm <= this.parameters.un && xm >= -this.parameters.un) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Vn) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
+         }
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, nm.F)(this.parameters.Pn) && this.misses > this.parameters.Pn ? this.complete(!1) : this.shrinkStartTime = Date.now()
+         }
+         handleTick() {
+ ... (28 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L372-L375` → after: `L1036-L1041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L1036-L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L1036-L1041) · [Before (L372-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L372-L375)

```diff
-     function pH(mm) {
-       for (const [Hm, Um] of Object.entries(dm.I))
-         if (Um === mm) return Hm;
-       return `Unknown${mm}`
+     function Pm() {
+       (0, Km.e)(gm.t.Qte, Dm ? gm.t.Qte : 0), Dm ? Xm.k.LK("qteStateUpdated", Dm.getState()) : Xm.k.LK("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L377-L388` → after: `L1043-L1100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R1043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L1043-L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L1043-L1100) · [Before (L377-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L377-L388)

```diff
- 
-     function MH(mm) {
-       return {
-         status: mm[dm.eb.Status],
-         lastError: mm[dm.eb.LastError],
-         lastErrorDetail: mm[dm.eb.LastErrorDetail],
-         errorCount: mm[dm.eb.ErrorCount],
-         frameIndex: mm[dm.eb.FrameIndex],
-         tickIndex: mm[dm.eb.TickIndex],
-         renderPending: mm[dm.eb.RenderPending],
-         firstView: mm[dm.eb.FirstView],
-         chunksCancelled: mm[dm.eb.ChunksCancelled]
+     class tm {
+       constructor(mm, xm) {
+         this.resultPromise = mm, this.tearDownQTE = xm
+       }
+       static create(mm, xm, Qm) {
+         const am = Promise.race([mm, xm]);
+         return new tm(am, Qm)
+       }
+       async getResult() {
+         return await this.resultPromise
+       }
+     }
+     class Jm {
+       static queueQTE(mm, xm, Qm) {
+         let am, Xm;
+         const Om = new Promise((mm => {
+ ... (42 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L392` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R1104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L1104) · [Before (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L392)

```diff
-   8564: (mm, Hm, Um) => {
+   8591: (mm, xm, Qm) => {
```

#### 23. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L394-L396` → after: `L1106-L1110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R1106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L1106-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L1106-L1110) · [Before (L394-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L394-L396)

```diff
-       e: () => Dm,
-       h: () => Am,
-       i: () => xm
+       c: () => Xm,
+       g: () => am,
+       i: () => Om,
+       l: () => Ym,
+       p: () => nm
```

#### 24. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L398` → after: `L1112-L1251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R1112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L1112-L1251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L1112-L1251) · [Before (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L398)

```diff
-     var dm = Um(8570);
+     const am = ["sine", "triangle", "square", "sawtooth"],
+       Xm = 55,
+       Om = {
+         soft: {
+           waveform: "sine",
+           pitchHz: 300,
+           glideSemitones: -.5,
+           durationMs: 80,
+           attackMs: 6,
+           releaseMs: 18,
+           lowpassHz: null,
+           volume: .6,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 3.5,
+ ... (124 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L401` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R1254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L1254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L1254) · [Before (L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L401)

```diff
-       return "none" !== mm
+       return "string" !== typeof mm ? mm : Object.hasOwn(Om, mm) ? Om[mm] : null
```

#### 26. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L404-L413` → after: `L1257-L1258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R1257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L1257-L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L1257-L1258) · [Before (L404-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L404-L413)

```diff
-     function Am(mm, Hm) {
-       if (!mm) return "none";
-       switch (Hm) {
-         case dm.kb.Drawn:
-           return "drawn";
-         case dm.kb.Paced:
-           return "paced";
-         default:
-           return "skipped"
-       }
+     function gm(mm, xm, Qm) {
+       return Math.min(Qm, Math.max(xm, mm))
```

#### 27. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L417` → after: `L1262-L1283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R1262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L1262-L1283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/122.js#L1262-L1283) · [Before (L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/122.js#L417)

```diff
-       return "drawn" === mm
+       const xm = gm(mm.durationMs, 10, 500),
+         Qm = gm(mm.attackMs, 0, xm),
+         {
+           intonation: Xm
+         } = mm;
+       return {
+         waveform: am.includes(mm.waveform) ? mm.waveform : "sine",
+         pitchHz: gm(mm.pitchHz, 20, 4e3),
+         glideSemitones: gm(mm.glideSemitones, -24, 24),
+         durationMs: xm,
+         attackMs: Qm,
+         releaseMs: gm(mm.releaseMs, 0, xm - Qm),
+         lowpassHz: null === mm.lowpassHz ? null : gm(mm.lowpassHz, 20, 2e4),
+         volume: gm(mm.volume, 0, 2),
+         intonation: {
+           variationSemitones: gm(Xm.variationSemitones, 0, 6),
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/123.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/123.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496)

#### 1. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/123.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/123.js#L4)

```diff
-   8576: (mm, Hm, Um) => {
+   8528: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/123.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/123.js#L6)

```diff
-       $: () => Bm,
+       $: () => am.N,
+       $b: () => Em,
+       $c: () => am.jc,
+       $d: () => Bm,
+       Ab: () => Km,
+       Ac: () => am.Sb,
+       Ad: () => am.Kc,
```

#### 3. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L8-L12` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L14-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/123.js#L14-L19) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/123.js#L8-L12)

```diff
-       Bb: () => Lm,
-       Cb: () => Xm,
-       Cc: () => em,
-       E: () => nm,
-       Ec: () => Sm,
+       C: () => am.v,
+       Cb: () => am.kb,
+       Ce: () => Um,
+       Dc: () => am.Vb,
+       De: () => Ym,
+       Ed: () => am.Nc,
```

#### 4. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L14` → after: `L21-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L21-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/123.js#L21-L26) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/123.js#L14)

```diff
-       Gc: () => DH,
+       G: () => Dx,
+       Gb: () => ax,
+       H: () => sm,
+       Hc: () => am.Yb,
+       Hd: () => Qx,
+       He: () => Im,
```

#### 5. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L17-L20` → after: `L29-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L29-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/123.js#L29-L35) · [Before (L17-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/123.js#L17-L20)

```diff
-       Jb: () => Vm,
-       Jc: () => xm,
-       K: () => km,
-       M: () => Tm,
+       Ie: () => Jx,
+       J: () => hm,
+       Lb: () => am.nb,
+       Lc: () => am.fc,
+       Ld: () => am.Tc,
+       Le: () => bm,
+       N: () => ux,
```

#### 6. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L22-L24` → after: `L37-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L37-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/123.js#L37-L44) · [Before (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/123.js#L22-L24)

```diff
-       Nc: () => FH,
-       Pb: () => Em,
-       Q: () => BH,
+       O: () => Hm,
+       Ob: () => nx,
+       Oc: () => Px,
+       Od: () => Om,
+       Pb: () => am.rb,
+       Pd: () => um,
+       R: () => am.I,
+       Rc: () => bx,
```

#### 7. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L26-L29` → after: `L46-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L46-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/123.js#L46-L53) · [Before (L26-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/123.js#L26-L29)

```diff
-       T: () => lm,
-       V: () => um,
-       Wb: () => AH,
-       X: () => Jm,
+       Sd: () => yx,
+       U: () => cm,
+       Vc: () => Yx,
+       Wb: () => am.yb,
+       Wd: () => pm,
+       X: () => am.L,
+       Xb: () => Xm.e,
+       Yd: () => Mm,
```

#### 8. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L31` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/123.js#L55) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/123.js#L31)

```diff
-       Zb: () => dH,
+       Zc: () => am.gc,
```

#### 9. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L33-L37` → after: `L57-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L57-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/123.js#L57-L393) · [Before (L33-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/123.js#L33-L37)

```diff
-       b: () => qm,
-       cb: () => dm,
-       cc: () => fm,
-       d: () => Qm,
-       dc: () => Ym,
+       _c: () => am.ic,
+       ab: () => Cm,
+       ae: () => jm,
+       bc: () => Gm,
+       c: () => am.b,
+       cb: () => am.Z,
+       dd: () => mx,
+       eb: () => am.$,
+       ec: () => dm,
+       ed: () => am.oc,
+       ee: () => im,
+       f: () => am.e,
+       gc: () => am.Bb,
+       gd: () => am.rc,
+       h: () => am.h,
+       hc: () => fm,
+ ... (321 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L39-L65` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L395-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/123.js#L395-L396) · [Before (L39-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/123.js#L39-L65)

```diff
-       eb: () => Am,
-       ec: () => Gm,
-       fc: () => tm,
-       gc: () => jm,
-       i: () => Km,
-       ib: () => om,
-       k: () => sm,
-       kc: () => gm,
-       l: () => pm,
-       lb: () => hH,
-       nc: () => rm,
-       o: () => Rm,
-       ob: () => bm,
-       oc: () => wm,
-       qb: () => am,
-       rc: () => xH,
- ... (11 more removed lines; see GitHub link above)
+       g: () => Om,
+       i: () => Xm
```

#### 11. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L67-L742` → after: `L398-L401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L398-L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/123.js#L398-L401) · [Before (L67-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/123.js#L67-L742)

```diff
-     const dm = 42,
-       xm = 33.333333333333336,
-       Am = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (660 more removed lines; see GitHub link above)
+     var am = Qm(8528);
+ 
+     function Xm(mm) {
+       return "none" !== mm
```

#### 12. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L746-L769` → after: `L405-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L405-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/123.js#L405-L412) · [Before (L746-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/123.js#L746-L769)

```diff
-       return "transferControlToOffscreen" in Hm ? "webgl" === mm ? Hm.getContext("webgl2") : Hm.getContext("webgl") : Hm.getContext("webgl2")
-     }
-   },
-   39948: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Lm,
-       f: () => bm,
-       j: () => hm
-     });
-     var dm = Um(936),
-       xm = Um(6497),
-       Am = Um(92),
-       Dm = Um(809),
-       Bm = Um(1031);
-     const Pm = new Set;
- 
- ... (8 more removed lines; see GitHub link above)
+       if (!mm) return "none";
+       switch (xm) {
+         case am.ib.Drawn:
+           return "drawn";
+         case am.ib.Paced:
+           return "paced";
+         default:
+           return "skipped"
```

#### 13. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L771-L802` → after: `L414-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L414-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/123.js#L414-L417) · [Before (L771-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/123.js#L771-L802)

```diff
-       const Um = (0, dm.t)();
-       return null !== Um && mm.has(Um) ? mm => (0, dm.q)((0, Dm.c)(mm).vendor, Um) : "compat" === (0, xm.e)() ? function(mm) {
-         if (null !== mm && xm.c.has(mm)) return;
-         return Hm => {
-           const {
-             vendor: Um,
-             architecture: Bm
-           } = (0, Dm.c)(Hm);
-           return null !== mm ? function(mm, Hm) {
-             return (0, dm.q)(mm, Hm) || (0, dm.i)(mm, "") === Hm
-           }(Um, mm) : !Fm.has((0, Am.normaliseGpuVendor)(Um)) && !xm.c.has((0, dm.i)(Um, Bm))
-         }
-       }(Um) : void 0
-     }
-     const Fm = new Set(["arm", "powervr"]);
- 
- ... (16 more removed lines; see GitHub link above)
+     }
+ 
+     function nm(mm) {
+       return "drawn" === mm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L4)

```diff
-   8576: (mm, Hm, Um) => {
+   8532: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11-L14` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L10-L13) · [Before (L11-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L11-L14)

```diff
-       E: () => nm,
-       Ec: () => Sm,
-       Fb: () => cm,
-       Gc: () => DH,
+       Db: () => cm,
+       F: () => fm,
+       Fc: () => xx,
+       Hb: () => Tm,
```

#### 3. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L19-L20` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L16-L19) · [Before (L19-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L19-L20)

```diff
-       K: () => km,
-       M: () => Tm,
+       Kc: () => Em,
+       L: () => bm,
+       Lb: () => Sm,
+       N: () => Im,
```

#### 4. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L23-L24` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L22-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L22-L25) · [Before (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L23-L24)

```diff
-       Pb: () => Em,
-       Q: () => BH,
+       P: () => gx,
+       Qb: () => Wm,
+       R: () => Dm,
+       Rc: () => nx,
```

#### 5. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L27) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L26)

```diff
-       T: () => lm,
+       Tc: () => Xm,
```

#### 6. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L28-L29` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L29-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L29-L31) · [Before (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L28-L29)

```diff
-       Wb: () => AH,
-       X: () => Jm,
+       Vb: () => im,
+       Wc: () => cx,
+       Yb: () => qm,
```

#### 7. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L31-L32` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L33) · [Before (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L31-L32)

```diff
-       Zb: () => dH,
-       _b: () => mH,
+       ac: () => Ox,
```

#### 8. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L34-L37` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L35-L36) · [Before (L34-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L34-L37)

```diff
-       cb: () => dm,
-       cc: () => fm,
-       d: () => Qm,
-       dc: () => Ym,
+       bb: () => gm,
+       bc: () => ax,
```

#### 9. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L44-L48` → after: `L44-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L44-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L44-L51) · [Before (L44-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L44-L48)

```diff
-       ib: () => om,
-       k: () => sm,
-       kc: () => gm,
-       l: () => pm,
-       lb: () => hH,
+       ic: () => Rm,
+       jc: () => Lm,
+       kb: () => hm,
+       m: () => tm,
+       mb: () => Kx,
+       mc: () => rm,
+       n: () => Jm,
+       nb: () => em,
```

#### 10. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L53` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L55) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L53)

```diff
-       qb: () => am,
+       rb: () => Fm,
```

#### 11. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L56-L57` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L58-L59) · [Before (L56-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L56-L57)

```diff
-       sb: () => hm,
-       tc: () => im,
+       t: () => sm,
+       ub: () => ym,
```

#### 12. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L59` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L61) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L59)

```diff
-       vb: () => Fm,
+       vc: () => Cm,
```

#### 13. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L63-L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L64) · [Before (L63-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L63-L64)

```diff
-       xb: () => zm,
-       z: () => Nm,
+       yb: () => Ym,
```

#### 14. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L693` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L693) · [Before (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L693)

```diff
-   44745: (mm, Hm, Um) => {
+   39642: (mm, xm, Qm) => {
```

#### 15. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L695-L697` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L695-L696) · [Before (L695-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L695-L697)

```diff
-       d: () => Rm,
-       e: () => sm,
-       i: () => Nm,
+       c: () => cm,
+       g: () => Km,
```

#### 16. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L700-L719` → after: `L699-L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L699-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L699-L701) · [Before (L700-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L700-L719)

```diff
-     var dm = Um(17),
-       xm = Um(44747),
-       Am = Um(42722),
-       Dm = Um(44753),
-       Bm = Um(44736),
-       Pm = Um(44758),
-       Lm = Um(44779);
- 
-     function Fm(mm) {
-       var Hm, Um;
-       const dm = (0, Am.h)();
-       return dm ? null === (Hm = (0, xm.d)(dm.api, mm[0], mm[1], mm[2])) || void 0 === Hm || null === (Um = Hm.persisted) || void 0 === Um ? void 0 : Um.shared : void 0
-     }
- 
-     function hm(mm) {
-       return `${mm[0]},${mm[1]},${mm[2]}`
- ... (4 more removed lines; see GitHub link above)
+     var am = Qm(89),
+       Xm = Qm(785),
+       Om = Qm(6702);
```

#### 17. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L721-L736` → after: `L703-L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L703-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L703-L718) · [Before (L721-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L721-L736)

```diff
-     function Rm() {
-       return km
-     }
- 
-     function lm(mm) {
-       const Hm = null !== am && am.key === hm(mm.pos) ? am.type : null;
-       if (null === Hm) return mm;
-       let Um = null;
-       if ("Iron" === Hm) {
-         const {
-           cachedPasskey: Hm,
-           ...dm
-         } = Im(mm.pos);
-         Um = {
-           pP: null !== Hm && void 0 !== Hm ? Hm : [0, 0, 0, 0],
-           ...dm
+     function nm(mm, xm, Qm) {
+       if ("webgpu" === mm) return Qm ? ((0, am.seedGpuVendor)(Qm), {
+         vendor: Qm,
+         renderer: ""
+       }) : null;
+       try {
+         const Qm = ym(mm, xm);
+         "webgl" === mm && Qm && (0, Xm.C)(Qm);
+         const nm = null === Qm || void 0 === Qm ? void 0 : Qm.getExtension("WEBGL_debug_renderer_info");
+         if (Qm && nm) {
+           const mm = String(Qm.getParameter(nm.UNMASKED_VENDOR_WEBGL)),
+             xm = String(Qm.getParameter(nm.UNMASKED_RENDERER_WEBGL));
+           return (0, am.seedGpuVendor)(mm), (0, Xm.F)(mm, xm), (0, Om.m)(xm), {
+             vendor: mm,
+             renderer: xm
+           }
```

#### 18. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L738-L743` → after: `L720-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L720-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L720-L722) · [Before (L738-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L738-L743)

```diff
-       }
-       return {
-         ...mm,
-         type: Hm,
-         ironChest: Um
-       }
+         Qm && (0, Xm.F)(String(Qm.getParameter(Qm.VENDOR)), String(Qm.getParameter(Qm.RENDERER)))
+       } catch {}
+       return (0, Om.x)(), null
```

#### 19. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L747-L848` → after: `L728-L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L728-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L728-L734) · [Before (L747-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L747-L848)

```diff
-       const Hm = Fm(mm),
-         Um = null === Hm || void 0 === Hm ? void 0 : Hm.ownerDbId,
-         dm = function(mm) {
-           var Hm;
-           let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fm(mm);
-           const dm = hm(mm),
-             xm = bm.get(dm);
-           return xm ? xm.lastOpened < (null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.passkeyLastUpdated) && void 0 !== Hm ? Hm : 0) ? (bm.delete(dm), null) : [...xm.pP] : null
-         }(mm, Hm);
-       return void 0 === Um ? {
-         cachedPasskey: dm
-       } : {
-         ownerDbId: Um,
-         cachedPasskey: dm
-       }
-     }(0, Lm.h)(Dm.d, (mm => {
- ... (86 more removed lines; see GitHub link above)
+       const xm = [];
+       try {
+         const Qm = ym("webgl", mm);
+         if (Qm) {
+           const mm = Qm.getExtension("WEBGL_debug_renderer_info"),
+             am = [Qm.VENDOR, Qm.RENDERER, ...mm ? [mm.UNMASKED_VENDOR_WEBGL, mm.UNMASKED_RENDERER_WEBGL] : []];
+           xm.push(...am.map((mm => String(Qm.getParameter(mm)))))
```

#### 20. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L850-L865` → after: `L736-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L736-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L736-L738) · [Before (L850-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L850-L865)

```diff
-       }
-   },
-   44790: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => hm,
-       g: () => Dm,
-       h: () => Fm
-     });
-     var dm = Um(44727),
-       xm = Um(8555),
-       Am = Um(42722);
- 
-     function Dm() {
-       var mm;
-       const Hm = null === (mm = (0, Am.h)()) || void 0 === mm ? void 0 : mm.api.localId;
-       return void 0 === Hm || Hm === dm.Rc ? null : String(Hm)
+       } catch {}
+       const Qm = xm.join(" ");
+       Ym = gm && /PowerVR|Imagination/.test(Qm) && Qm.includes("ANGLE"), Ym && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
```

#### 21. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1187-L1207` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L746) · [Before (L1187-L1207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L1187-L1207)

```diff
-       const Um = mm.queries.entityName(Hm);
-       if (Um === xm.Ac) return;
-       const Dm = mm.memoryData(mm.scratch(), 4 + Um, 4, "entity_name's answer");
-       if (!Dm) return;
-       const Bm = Dm.getUint32(0, !0),
-         Pm = Am.decode(new Uint8Array(Dm.buffer, Dm.byteOffset + 4, Um));
-       return (0, dm.c)(Pm, !1, Bm === xm.Cd ? null : Bm)
-     }
- 
-     function Pm(mm, Hm, Um) {
-       const dm = Dm.encode(Um);
-       if (dm.length > xm.Fb) return !1;
-       const Am = mm.memoryView(Uint8Array, mm.scratch(), dm.length, "has_effect's name");
-       return !!Am && (Am.set(dm), 1 === mm.queries.hasEffect(Hm, dm.length))
-     }
- 
- ... (5 more removed lines; see GitHub link above)
+       return "transferControlToOffscreen" in xm ? "webgl" === mm ? xm.getContext("webgl2") : xm.getContext("webgl") : xm.getContext("webgl2")
```

#### 22. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1210` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L749) · [Before (L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L1210)

```diff
-   42680: (mm, Hm, Um) => {
+   39655: (mm, xm, Qm) => {
```

#### 23. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1214-L1217` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L753) · [Before (L1214-L1217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L1214-L1217)

```diff
-       g: () => Dm,
-       j: () => xm,
-       l: () => Bm,
-       m: () => Lm
+       f: () => ym
```

#### 24. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1219-L1246` → after: `L755-L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L755-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L755-L760) · [Before (L1219-L1246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L1219-L1246)

```diff
-     class dm extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
-     }
- 
-     function xm(mm) {
-       return mm instanceof RangeError && /call stack/i.test(mm.message) || mm instanceof Error && "InternalError" === mm.name && /recursion/i.test(mm.message)
-     }
-     const Am = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
- 
-     function Dm(mm) {
-       var Hm;
-       return mm instanceof WebAssembly.RuntimeError || mm instanceof dm || xm(mm) && Am.test(null !== (Hm = mm.stack) && void 0 !== Hm ? Hm : "")
-     }
- 
- ... (12 more removed lines; see GitHub link above)
+     var am = Qm(941),
+       Xm = Qm(6586),
+       Om = Qm(89),
+       nm = Qm(779),
+       gm = Qm(1036);
+     const Ym = new Set;
```

#### 25. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1248-L1268` → after: `L762-L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L762-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L762-L769) · [Before (L1248-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L1248-L1268)

```diff
-     function Fm(mm, Hm, Um, dm, xm) {
-       return 0 === Hm ? null : (Pm(mm, Hm, Um, dm, xm), new DataView(mm, Hm, Um))
-     }
-   },
-   42722: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm,
-       d: () => Im,
-       h: () => Rm,
-       l: () => lm,
-       n: () => bm,
-       q: () => am,
-       t: () => Fm,
-       u: () => hm,
-       x: () => km
-     });
- ... (5 more removed lines; see GitHub link above)
+     function cm() {
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ym;
+       if (gm.e) return;
+       const xm = (0, Om.pageOperatingSystem)();
+       if ("android" !== xm && "windows" !== xm) return;
+       if ("windows" === xm) {
+         if ((0, gm.c)("webgl_default")) return;
+         return mm => "qualcomm" === (0, Om.normaliseGpuVendor)((0, nm.b)(mm).vendor)
```

#### 26. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1271-L1275` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L785) · [Before (L1271-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L1271-L1275)

```diff
-     let xm = null,
-       Am = null,
-       Dm = null;
-     const Bm = [];
-     let Pm = null;
+     const Km = new Set(["arm", "powervr"]);
```

#### 27. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1278-L1300` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L788) · [Before (L1278-L1300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L1278-L1300)

```diff
-       try {
-         mm(Hm)
-       } catch (Um) {
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", Um)
-       }
-     }
- 
-     function Fm() {
-       return Pm
-     }
- 
-     function hm(mm) {
-       null === Pm ? Bm.push(mm) : Lm(mm, Pm)
-     }
- 
-     function bm(mm) {
- ... (7 more removed lines; see GitHub link above)
+       return "override" === mm ? () => !0 : xm()
```

#### 28. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1302` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L790) · [Before (L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L1302)

```diff
-     async function am(mm, Hm) {
+     async function em() {
```

#### 29. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1304-L1305` → after: `L792-L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L792-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L792-L799) · [Before (L1304-L1305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L1304-L1305)

```diff
-         const Um = await bm(mm);
-         await Um.loadClientGame(Hm)
+         const mm = cm(),
+           xm = navigator.gpu;
+         if (void 0 === mm || void 0 === xm) return !1;
+         const Qm = await (0, nm.p)(xm, {
+           seed: !1,
+           compatibility: mm
+         });
+         return "string" !== typeof Qm && Qm.compatibility && !(0, nm.i)(Qm.adapter)
```

#### 30. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1307` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/124.js#L801) · [Before (L1307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/124.js#L1307)

```diff
-         throw new dm(Um)
+         return console.error("WebGPU compatibility-mode adapter request failed.", mm), !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4-L374` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/125.js#L4) · [Before (L4-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/125.js#L4-L374)

```diff
-   42915: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Fm,
-       d: () => Bm,
-       e: () => Lm,
-       i: () => Pm,
-       m: () => sm
-     });
-     var dm = Um(478),
-       xm = Um(2446),
-       Am = Um(8576);
-     class Dm {
-       constructor(mm, Hm) {
-         this.width = mm, this.capacity = Hm, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(mm * Hm)
-       }
-       push(mm) {
- ... (355 more removed lines; see GitHub link above)
+   8532: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L381-L384` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/125.js#L10-L13) · [Before (L381-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/125.js#L381-L384)

```diff
-       E: () => nm,
-       Ec: () => Sm,
-       Fb: () => cm,
-       Gc: () => DH,
+       Db: () => cm,
+       F: () => fm,
+       Fc: () => xx,
+       Hb: () => Tm,
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L389-L390` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/125.js#L16-L19) · [Before (L389-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/125.js#L389-L390)

```diff
-       K: () => km,
-       M: () => Tm,
+       Kc: () => Em,
+       L: () => bm,
+       Lb: () => Sm,
+       N: () => Im,
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L393-L394` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L22-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/125.js#L22-L25) · [Before (L393-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/125.js#L393-L394)

```diff
-       Pb: () => Em,
-       Q: () => BH,
+       P: () => gx,
+       Qb: () => Wm,
+       R: () => Dm,
+       Rc: () => nx,
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L396` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/125.js#L27) · [Before (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/125.js#L396)

```diff
-       T: () => lm,
+       Tc: () => Xm,
```

#### 6. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L398-L399` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L29-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/125.js#L29-L31) · [Before (L398-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/125.js#L398-L399)

```diff
-       Wb: () => AH,
-       X: () => Jm,
+       Vb: () => im,
+       Wc: () => cx,
+       Yb: () => qm,
```

#### 7. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L401-L402` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/125.js#L33) · [Before (L401-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/125.js#L401-L402)

```diff
-       Zb: () => dH,
-       _b: () => mH,
+       ac: () => Ox,
```

#### 8. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L404-L407` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/125.js#L35-L36) · [Before (L404-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/125.js#L404-L407)

```diff
-       cb: () => dm,
-       cc: () => fm,
-       d: () => Qm,
-       dc: () => Ym,
+       bb: () => gm,
+       bc: () => ax,
```

#### 9. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L414-L418` → after: `L44-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L44-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/125.js#L44-L51) · [Before (L414-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/125.js#L414-L418)

```diff
-       ib: () => om,
-       k: () => sm,
-       kc: () => gm,
-       l: () => pm,
-       lb: () => hH,
+       ic: () => Rm,
+       jc: () => Lm,
+       kb: () => hm,
+       m: () => tm,
+       mb: () => Kx,
+       mc: () => rm,
+       n: () => Jm,
+       nb: () => em,
```

#### 10. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L423` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/125.js#L55) · [Before (L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/125.js#L423)

```diff
-       qb: () => am,
+       rb: () => Fm,
```

#### 11. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L426-L427` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/125.js#L58-L59) · [Before (L426-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/125.js#L426-L427)

```diff
-       sb: () => hm,
-       tc: () => im,
+       t: () => sm,
+       ub: () => ym,
```

#### 12. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L429` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/125.js#L61) · [Before (L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/125.js#L429)

```diff
-       vb: () => Fm,
+       vc: () => Cm,
```

#### 13. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L433-L434` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/125.js#L64) · [Before (L433-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/125.js#L433-L434)

```diff
-       xb: () => zm,
-       z: () => Nm,
+       yb: () => Ym,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/126.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/126.js#L4)

```diff
-   44879: (mm, Hm, Um) => {
+   42492: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L6-L7` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/126.js#L6-L10) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/126.js#L6-L7)

```diff
-       d: () => Am,
-       g: () => Dm
+       e: () => Km,
+       g: () => gm,
+       h: () => cm,
+       j: () => Ym,
+       m: () => tm
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L9-L10` → after: `L12-L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L12-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/126.js#L12-L355) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/126.js#L9-L10)

```diff
-     var dm = Um(17);
-     let xm = !1;
+     var am = Qm(451),
+       Xm = Qm(2411),
+       Om = Qm(8532);
+     class nm {
+       constructor(mm, xm) {
+         this.width = mm, this.capacity = xm, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(mm * xm)
+       }
+       push(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const Qm = this.data,
+           am = this.next * this.width;
+         for (let Xm = 0; Xm < this.width; Xm++) Qm[am + Xm] = mm[xm + Xm];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (328 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L13-L17` → after: `L358-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L358-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/126.js#L358-L371) · [Before (L13-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/126.js#L13-L17)

```diff
-       return xm
-     }
- 
-     function Dm(mm) {
-       xm !== mm && (xm = mm, dm.l.Oh("replayViewer|videoExportChanged"))
+       var mm;
+       null === (mm = Dm) || void 0 === mm || mm.endTake()
+     }
+     async function tm(mm) {
+       var xm;
+       null === (xm = Dm) || void 0 === xm || xm.takeRecords();
+       const {
+         clientHintsRead: am,
+         debugDeviceLines: Xm
+       } = await Qm.e(38).then((() => Qm(14139)));
+       await am, cm.m.save({
+         ...mm,
+         device: Xm()
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L20` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/126.js#L374) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/126.js#L20)

```diff
-   44909: (mm, Hm, Um) => {
+   8532: (mm, xm, Qm) => {
```

#### 6. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L22` → after: `L376-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L376-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/126.js#L376-L435) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/126.js#L22)

```diff
-       c: () => xm
+       $: () => nm,
+       B: () => um,
+       Bb: () => Um,
+       Cc: () => Hm,
+       Db: () => cm,
+       F: () => fm,
+       Fc: () => xx,
+       Hb: () => Tm,
+       I: () => Yx,
+       Jc: () => Qx,
+       Kc: () => Em,
+       L: () => bm,
+       Lb: () => Sm,
+       N: () => Im,
+       Nb: () => Mm,
+       Nc: () => Bm,
+ ... (44 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L24-L293` → after: `L437-L1061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L437-L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/126.js#L437-L1061) · [Before (L24-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/126.js#L24-L293)

```diff
-     let dm = null;
- 
-     function xm() {
-       return dm ??= Um.e(78).then((() => Um(56222))).then((mm => {
-         let {
-           TEXTURE_NAMES: Hm
-         } = mm;
-         return Hm
-       }), (mm => {
-         throw dm = null, mm
-       })), dm
-     }
-   },
-   10930: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Bm,
- ... (254 more removed lines; see GitHub link above)
+     const am = 42,
+       Xm = 33.333333333333336,
+       Om = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (609 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4-L42` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L4) · [Before (L4-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L4-L42)

```diff
-   40100: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Lm,
-       g: () => Pm,
-       k: () => Bm
-     });
-     var dm = Um(135);
-     const xm = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
-     let Am = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       Dm = xm;
-     new Map, new Map, new Map;
- 
-     function Bm(mm) {
-       var Hm;
-       return null !== (Hm = (0, dm.c)(Am, mm)) && void 0 !== Hm ? Hm : null
-     }
- ... (23 more removed lines; see GitHub link above)
+   44517: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L45-L52` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L7) · [Before (L45-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L45-L52)

```diff
-       g: () => xm,
-       j: () => dm
-     })
-   },
-   43182: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Bm,
-       c: () => Dm
+       d: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L54-L87` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L9-L10) · [Before (L54-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L54-L87)

```diff
-     let dm = null;
-     const xm = {
-         crosshairAccuracy: [],
-         turnDamageIndicators: [],
-         turnSoundCues: []
-       },
-       Am = {
-         crosshairAccuracy: mm => {
-           const Hm = xm.crosshairAccuracy.at(-1);
-           Hm ? Hm.hook(mm) : dm = mm
-         },
-         turnDamageIndicators: mm => {
-           var Hm;
-           null === (Hm = xm.turnDamageIndicators.at(-1)) || void 0 === Hm || Hm.hook(mm)
-         },
-         turnSoundCues: mm => {
- ... (18 more removed lines; see GitHub link above)
+     var am = Qm(23);
+     let Xm = !1;
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L115-L118` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L17) · [Before (L115-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L115-L118)

```diff
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bm();
-       return (0, xm.b)(new Blob([mm], {
-         type: Dm
-       }), Hm), Hm
+       Xm !== mm && (Xm = mm, am.k.LK("replayViewer|videoExportChanged"))
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L121` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L20) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L121)

```diff
-   39951: (mm, Hm, Um) => {
+   44544: (mm, xm, Qm) => {
```

#### 6. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L126-L130` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L24) · [Before (L126-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L126-L130)

```diff
-     var dm = Um(14);
- 
-     function xm(mm, Hm) {
-       return mm && !Hm
-     }
+     let am = null;
```

#### 7. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L133` → after: `L27-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L27-L34) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L133)

```diff
-       return xm(dm.d.get("isTouchScreen"), dm.d.get("clientEscMenuOptions").touchActionButtons)
+       return am ??= Qm.e(78).then((() => Qm(55979))).then((mm => {
+         let {
+           TEXTURE_NAMES: xm
+         } = mm;
+         return xm
+       }), (mm => {
+         throw am = null, mm
+       })), am
```

#### 8. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L136` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L37) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L136)

```diff
-   13597: (mm, Hm, Um) => {
+   10917: (mm, xm, Qm) => {
```

#### 9. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L212-L218` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L41) · [Before (L212-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L212-L218)

```diff
-       g: () => pm,
-       k: () => Tm,
-       o: () => Im,
-       r: () => zm,
-       s: () => um,
-       u: () => qm,
-       x: () => Nm
+       j: () => Xm
```

#### 10. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L220-L303` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L43) · [Before (L220-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L220-L303)

```diff
-     var dm = Um(17),
-       xm = Um(13717),
-       Am = Um(13726),
-       Dm = Um(2342);
-     const Bm = 40;
-     let Pm = !1,
-       Lm = null,
-       Fm = null,
-       hm = 0;
- 
-     function bm() {
-       let mm = 0;
-       return Hm => {
-         mm >= Bm || (mm++, (0, Dm.j)("frame", `${Hm} at ${(0,Am.e)(performance.now())} ms${mm===Bm?" (last of these lines)":""}`))
-       }
-     }
- ... (68 more removed lines; see GitHub link above)
+     let am = "/";
```

#### 11. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L327-L358` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L50) · [Before (L327-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L327-L358)

```diff
-       var mm;
-       const Hm = tm;
-       if (null === Hm) return;
-       tm = null, null !== Hm.timer && clearTimeout(Hm.timer);
-       const {
-         longestMs: Um,
-         frames: dm
-       } = Qm;
-       Qm.watching = !1;
-       const xm = performance.now(),
-         Pm = null !== (mm = Hm.closedMs) && void 0 !== mm ? mm : xm,
-         Lm = `to ${Math.round(xm-Pm)} ms after its close ${Math.round(Pm-Hm.openedMs)} ms in`,
-         Fm = 0 === dm ? "no drawn frames counted" : `longest frame ${(0,Am.e)(Um)} ms of ${dm}`;
-       jm++, (0, Dm.j)("frame", `${Hm.text}; ${Fm} ${Lm}${jm===Bm?" (last of these lines)":""}`)
-     }
- 
- ... (16 more removed lines; see GitHub link above)
+       return am
```

#### 12. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L360-L366` → after: `L52-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L52-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L52-L74) · [Before (L360-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L360-L366)

```diff
- 
-     function Tm(mm) {
-       zm("open", mm);
-       const Hm = tm;
-       null !== Hm && null === Hm.closedMs && (Hm.closedMs = performance.now(), Hm.timer = setTimeout((() => {
-         Hm.tailOver = !0, Hm.timer = setTimeout(Jm, Km)
-       }), Mm))
+     let nm = !1;
+     async function gm(mm, xm) {
+       if (!nm) {
+         nm = !0;
+         try {
+           const [{
+             reloadBloxd: am
+           }, {
+             NotificationProvider: Xm
+           }] = await Promise.all([Promise.resolve().then((() => Qm(2403))), Promise.resolve().then((() => Qm(1805)))]);
+           if (!mm || !0 === await Xm.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               tone: "destructive",
+               cancelText: "Cancel",
+ ... (7 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L369` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L77) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L369)

```diff
-   43254: (mm, Hm, Um) => {
+   42596: (mm, xm, Qm) => {
```

#### 14. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L371-L374` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L79-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L79-L80) · [Before (L371-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L371-L374)

```diff
-       D: () => Qm,
-       H: () => cm,
-       d: () => Lm,
-       h: () => Rm,
+       e: () => em,
+       g: () => Km,
```

#### 15. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L376-L382` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L82) · [Before (L376-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L376-L382)

```diff
-       l: () => sm,
-       o: () => Km,
-       s: () => Mm,
-       t: () => lm,
-       x: () => km,
-       y: () => Nm,
-       z: () => qm
+       m: () => ym
```

#### 16. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L384-L456` → after: `L84-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L84-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L84-L94) · [Before (L384-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L384-L456)

```diff
-     var dm = Um(1871),
-       xm = Um(43256),
-       Am = Um(17);
-     const Dm = "clientGameCraftableMarksChanged",
-       Bm = "clientGameCraftableLocksChanged",
-       Pm = "clientGameCraftableOrderChanged",
-       Lm = "selectCraftable";
-     let Fm = new Set,
-       hm = new Map,
-       bm = new Map;
- 
-     function am() {
-       return Fm
-     }
- 
-     function km(mm) {
- ... (57 more removed lines; see GitHub link above)
+     var am = Qm(135),
+       Xm = Qm(1108),
+       Om = Qm(1197),
+       nm = Qm(32);
+     const gm = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       Ym = "playSessionGameNameWithVariation",
+       cm = "wasMatchmakePlayer";
```

#### 17. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L459` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L97-L98) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L459)

```diff
-       return (0, dm.e)(Dm, am)
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i;
+       (0, Om.i)(mm, gm)
```

#### 18. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L463` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L102) · [Before (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L463)

```diff
-       return (0, dm.e)(Bm, Rm)
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).setItem(cm, !0)
```

#### 19. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L467` → after: `L106-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L106-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L106-L130) · [Before (L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L467)

```diff
-       return (0, dm.e)(Pm, Im)
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i;
+       return (0, Om.c)(mm, gm)
+     }
+ 
+     function Fm(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm.i;
+       const Qm = (0, Om.c)(xm, gm),
+         Km = function(mm) {
+           const xm = mm.getItem(Ym);
+           return "string" !== typeof xm ? null : xm
+         }(xm),
+         ym = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).getItem(cm)
+         }(xm);
+       let em;
+       return em = null !== Qm && null !== Km && (0, Om.e)(xm, gm) && function(mm, xm, Qm) {
+ ... (9 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L470` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L133) · [Before (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L470)

```diff
-   43187: (mm, Hm, Um) => {
+   44594: (mm, xm, Qm) => {
```

#### 21. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L472-L473` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L135-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L135-L137) · [Before (L472-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L472-L473)

```diff
-       B: () => Fm,
-       d: () => dm,
+       b: () => em,
+       c: () => gm,
+       g: () => Km,
```

#### 22. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L476-L481` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L140) · [Before (L476-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L476-L481)

```diff
-       j: () => hm,
-       m: () => Bm,
-       q: () => km,
-       t: () => Rm,
-       u: () => Lm,
-       x: () => Pm
+       m: () => ym
```

#### 23. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L483-L519` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L142-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L142-L144) · [Before (L483-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L483-L519)

```diff
-     const dm = Math.PI / 2 - .001,
-       xm = .0066 * Math.PI / 180,
-       Am = 2 * Math.PI,
-       Dm = 1e-9;
- 
-     function Bm(mm, Hm) {
-       Hm.heading = mm.heading, Hm.pitch = mm.pitch
-     }
- 
-     function Pm(mm, Hm) {
-       const Um = Hm - mm;
-       return Um - Am * Math.floor((Um + Math.PI) / Am)
-     }
- 
-     function Lm(mm) {
-       if (!Number.isFinite(mm)) return mm;
- ... (21 more removed lines; see GitHub link above)
+     var am = Qm(6571);
+     let Xm = null,
+       Om = null;
```

#### 24. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L522-L597` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L147-L148) · [Before (L522-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L522-L597)

```diff
-       return am(mm[0], mm[1], mm[2], Hm)
-     }
- 
-     function Rm(mm, Hm, Um) {
-       return am(Hm[0] - mm[0], Hm[1] - mm[1], Hm[2] - mm[2], Um)
-     }
-   },
-   43466: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => bm,
-       g: () => Lm,
-       j: () => hm,
-       k: () => Fm
-     });
-     var dm = Um(43187);
-     const xm = -10 * Math.PI / 180,
- ... (60 more removed lines; see GitHub link above)
+       return Xm = mm, Om = null, Ym(xm), () => {
+         Xm === mm && (Xm = null, Om = null)
```

#### 25. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L631-L659` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L152-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L152-L154) · [Before (L631-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L631-L659)

```diff
-     function Fm(mm, Hm) {
-       const Um = Bm(mm);
-       if (0 === Um || 1 === Um) return Um;
-       const dm = Bm(Hm[0]),
-         xm = Hm[1],
-         Am = Bm(Hm[2]),
-         Dm = Hm[3];
-       if (dm === xm && Am === Dm) return Um;
-       let Fm = Um,
-         hm = !1;
-       for (let bm = 0; bm < 8; bm++) {
-         const mm = Pm(dm, Am, Fm) - Um;
-         if (Math.abs(mm) < 1e-6) {
-           hm = !0;
-           break
-         }
- ... (13 more removed lines; see GitHub link above)
+     function gm() {
+       return null === Om ? null : {
+         ...Om
```

#### 26. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L665-L676` → after: `L159-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L159-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L159-L162) · [Before (L665-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L665-L676)

```diff
-       switch (mm) {
-         case "linear":
-           return dm;
-         case "easeIn":
-           return xm;
-         case "easeOut":
-           return Am;
-         case "easeInOut":
-           return Dm;
-         default:
-           return mm
-       }
+       var xm;
+       null !== (xm = Xm) && void 0 !== xm && xm(mm) && (Om = {
+         ...mm
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L678-L688` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L164) · [Before (L678-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L678-L688)

```diff
-   },
-   43058: (mm, Hm, Um) => {
-     const dm = JSON.parse('{"classicGame":{"loseItemsIfLogOutTip":"You will lose your items if you log out when less than 80hp and hit by a player within the last 8 seconds.","protectLandWithProtectorsTip":"Protect your land and chests with protectors - craft them from diamonds", … [truncated]
-     (0, Um(1471).d)(dm)
-   },
-   13717: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Am,
-       f: () => xm
-     });
-     let dm = null;
+     const cm = 1;
```

#### 28. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L691` → after: `L167-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L167-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L167-L174) · [Before (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L691)

```diff
-       dm = performance.now()
+       return function(mm, xm) {
+         return null === mm ? xm : null === xm ? mm : Math.min(mm, xm)
+       }("undefined" === typeof location ? null : function(mm) {
+         const xm = new URLSearchParams(mm).get("renderDistanceMax");
+         if (null === xm || !/^\d{1,2}$/.test(xm)) return null;
+         const Qm = Number(xm);
+         return Qm >= 1 && Qm <= 64 ? Qm : null
+       }(location.search), (0, am.l)() ? cm : null)
```

#### 29. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L700-L717` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L178-L180) · [Before (L700-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L700-L717)

```diff
-       return mm.size === Hm.size && [...mm].every((mm => Hm.has(mm)))
-     }
-     Um.d(Hm, {
-       d: () => dm
-     })
-   },
-   43195: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Am,
-       d: () => Bm,
-       e: () => Dm
-     });
-     const dm = 4;
-     let xm = null;
- 
-     function Am(mm) {
- ... (2 more removed lines; see GitHub link above)
+       return null === xm ? mm : {
+         horizontal: Math.min(mm.horizontal, xm),
+         vertical: mm.vertical
```

#### 30. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L753` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L185-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L185-L188) · [Before (L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L753)

```diff
-       return null !== mm && null !== Hm && mm > Hm
+       return null === xm ? mm : ym(null !== mm && void 0 !== mm ? mm : {
+         horizontal: 1 / 0,
+         vertical: 1 / 0
+       }, xm)
```

#### 31. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L756` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L191) · [Before (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L756)

```diff
-   8582: (mm, Hm, Um) => {
+   8541: (mm, xm, Qm) => {
```

#### 32. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L762-L763` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L197-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L197-L198) · [Before (L762-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L762-L763)

```diff
-     var dm = Um(4938),
-       xm = Um(8588);
+     var am = Qm(5031),
+       Xm = Qm(8546);
```

#### 33. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L770` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L205) · [Before (L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L770)

```diff
-       return "mid-fire" === Hm && 0 !== (Um & dm.d.AltLeftClick)
+       return "mid-fire" === xm && 0 !== (Qm & am.c.AltLeftClick)
```

#### 34. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L786` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L221) · [Before (L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L786)

```diff
-           down: 0 !== (Um & dm.d.Down),
+           down: 0 !== (Qm & am.c.Down),
```

#### 35. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L793` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L228) · [Before (L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L793)

```diff
-   43141: (mm, Hm, Um) => {
+   44618: (mm, xm, Qm) => {
```

#### 36. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L795-L799` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L230-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L230-L231) · [Before (L795-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L795-L799)

```diff
-       e: () => am,
-       h: () => bm,
-       k: () => Rm,
-       m: () => pm,
-       n: () => hm
+       d: () => Xm,
+       f: () => Om
```

#### 37. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L801-L808` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L233) · [Before (L801-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L801-L808)

```diff
-     var dm = Um(14),
-       xm = Um(4938),
-       Am = Um(4943),
-       Dm = Um(4947),
-       Bm = Um(5096),
-       Pm = Um(17);
-     let Lm = !1;
-     const Fm = [0, 0];
+     let am = null;
```

#### 38. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L811-L850` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L236-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L236-L238) · [Before (L811-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L811-L850)

```diff
-       if (Lm = 0 !== mm || 0 !== Hm, (0, Dm.c)() && Lm) return !1;
-       const Um = (0, Am.m)(xm.j.Joystick, 0, mm, Hm, 0);
-       return Um && (Fm[0] = mm, Fm[1] = Hm), Um
-     }
- 
-     function bm() {
-       return Lm
-     }
-     const am = {
-       Action1: 1,
-       Action2: 2,
-       Action3: 3,
-       Attack: 4,
-       Use: 5,
-       Interact: 6,
-       Boost: 7
- ... (24 more removed lines; see GitHub link above)
+       am = {
+         conn: mm,
+         reason: xm
```

#### 39. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L860-L864` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L243-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L243-L245) · [Before (L860-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L860-L864)

```diff
-       return {
-         x: mm.left + mm.width / 2,
-         y: mm.top + mm.height / 2,
-         radius: Math.min(mm.width, mm.height) / 2
-       }
+       var xm;
+       const Qm = (null === (xm = am) || void 0 === xm ? void 0 : xm.conn) === mm ? am.reason : null;
+       return am = null, Qm
```

#### 40. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L932` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L248) · [Before (L932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L932)

```diff
-   40021: (mm, Hm, Um) => {
+   42097: (mm, xm, Qm) => {
```

#### 41. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L934` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L250-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L250-L251) · [Before (L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L934)

```diff
-       d: () => bm,
+       e: () => Km,
+       f: () => Ym,
```

#### 42. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L936-L938` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L253) · [Before (L936-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L936-L938)

```diff
-       j: () => hm,
-       n: () => Lm,
-       r: () => Pm
+       j: () => cm
```

#### 43. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L940-L1015` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L255-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L255-L258) · [Before (L940-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L940-L1015)

```diff
-     var dm = Um(151);
-     const xm = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       Am = {
-         Damage: {
-           translationKey: "enchantments:damageDescription"
-         },
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
-         },
-         "Critical Damage": {
-           translationKey: "enchantments:criticalDamageDescription"
-         },
-         Protection: {
-           translationKey: "enchantments:protectionDescription"
-         },
-         Health: {
- ... (60 more removed lines; see GitHub link above)
+     var am = Qm(2705);
+     let Xm = null,
+       Om = 0;
+     const nm = new Set;
```

#### 44. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1017-L1021` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L260-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L260-L261) · [Before (L1017-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L1017-L1021)

```diff
-     function Dm(mm) {
-       var Hm;
-       return null !== (Hm = Am[mm]) && void 0 !== Hm ? Hm : {
-         translationKey: ""
-       }
+     function gm() {
+       return Xm
```

#### 45. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1076-L1077` → after: `L264-L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L264-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L264-L265) · [Before (L1076-L1077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L1076-L1077)

```diff
-     function Pm(mm) {
-       return xm.includes(mm)
+     function Ym() {
+       return Om
```

#### 46. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1081-L1082` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L269-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L269-L270) · [Before (L1081-L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L1081-L1082)

```diff
-       var Hm;
-       return !0 === (null === mm || void 0 === mm || null === (Hm = mm.customAttributes) || void 0 === Hm ? void 0 : Hm.cannotEnchant)
+       Xm = mm, Om++, (0, am.e)();
+       for (const xm of nm) xm()
```

#### 47. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1086-L1112` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L274) · [Before (L1086-L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L1086-L1112)

```diff
-       const Hm = Math.sin(mm / 80),
-         Um = mm => {
-           if (mm <= 0) return 0;
-           if (mm > 1) return 1;
-           let Hm = 0;
-           const Um = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let dm = 0; dm < Um.length; dm++) {
-             Hm += (dm % 2 === 0 ? 1 : -1) * Um[dm] * Math.pow(mm, 2 + dm) / (2 + dm)
-           }
-           return 72 * Hm
-         },
-         dm = .3 - .78 * Hm,
-         xm = .5 - .78 * Hm,
-         Am = .6 - .7 * Hm,
-         Dm = .8 - .6 * Hm;
-       let Bm = Um(dm),
- ... (11 more removed lines; see GitHub link above)
+       nm.add(mm)
```

#### 48. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1116-L1138` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L288) · [Before (L1116-L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L1116-L1138)

```diff
-       const {
-         commonProb: Hm,
-         uncommonProb: Um,
-         rareProb: dm,
-         epicProb: xm,
-         legendaryProb: Am
-       } = Fm(mm);
-       return [{
-         item: "Tier 1",
-         weight: Hm
-       }, {
-         item: "Tier 2",
-         weight: Um
-       }, {
-         item: "Tier 3",
-         weight: dm
- ... (7 more removed lines; see GitHub link above)
+       am = mm
```

#### 49. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1141-L1149` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L291-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/127.js#L291-L292) · [Before (L1141-L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/127.js#L1141-L1149)

```diff
-     function bm(mm, Hm) {
-       const {
-         min: Um,
-         max: xm
-       } = Bm[mm][Hm], Am = dm.d.sampleUniformIntDistribution(Um, xm, "includeMax");
-       return {
-         ...Fm(Am),
-         level: Am
-       }
+     function Om() {
+       return am
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (126 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L4)

```diff
-   10395: (mm, Hm, Um) => {
+   39816: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L6)

```diff
-       b: () => bm
+       e: () => cm,
+       i: () => Ym,
+       l: () => gm
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L8-L16` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L10-L14) · [Before (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L8-L16)

```diff
-     var dm = Um(50),
-       xm = Um(1471),
-       Am = Um(1957),
-       Dm = Um(1820),
-       Bm = Um(1946),
-       Pm = Um(8749),
-       Lm = Um(1376),
-       Fm = Um(7965),
-       hm = Um(1361);
+     var am = Qm(123);
+     const Xm = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let Om = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       nm = Xm;
+     new Map, new Map, new Map;
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L19-L118` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L17-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L17-L18) · [Before (L19-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L19-L118)

```diff
-       let {
-         close: Hm,
-         mode: Um
-       } = mm;
-       const {
-         t: bm,
-         selectedLanguage: am
-       } = (0, xm.I)(), {
-         userContext: km
-       } = (0, Lm.e)(), [Rm, lm] = (0, dm.useState)(null), [Im, Nm] = (0, dm.useState)(0), [sm, pm] = (0, dm.useState)(null), [Mm, Km] = (0, dm.useState)(!1), [Qm, qm] = (0, dm.useState)(null), cm = "ok" === (null === Rm || void 0 === Rm ? void 0 : Rm.outcome) ? Rm.agreement.versi … [truncated]
-         pm(cm)
-       }), [cm]), Zm = () => {
-         Nm((mm => mm + 1))
-       }, Cm = "refused" === (null === Qm || void 0 === Qm ? void 0 : Qm.kind) ? "ok" === (null === Rm || void 0 === Rm ? void 0 : Rm.outcome) && (Rm.agreement.version === Qm.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : Qm && "creatorMonetise:a … [truncated]
-       (0, dm.useEffect)((() => {
-         let mm = !0;
- ... (84 more removed lines; see GitHub link above)
+       var xm;
+       return null !== (xm = (0, am.b)(Om, mm)) && void 0 !== xm ? xm : null
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L130-L135` → after: `L21-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L21-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L21-L33) · [Before (L130-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L130-L135)

```diff
-     function Dm(mm, Hm, Um) {
-       return "deletionPending" === Um.reason ? mm("creatorMonetise:heldDeletionPending") : null === Um.until ? mm("creatorMonetise:heldBanned") : mm("creatorMonetise:heldBannedUntil", {
-         date: (0, dm.h)(Hm, "creatorMonetise:heldBannedUntil", Um.until, {
-           dateStyle: "medium"
-         })
-       })
+     function Ym(mm) {
+       var xm;
+       return null !== (xm = (0, am.b)(nm, mm)) && void 0 !== xm ? xm : null
+     }
+ 
+     function cm(mm, xm) {
+       const Qm = mm[xm];
+       return void 0 === Qm || null === ("pet" === xm ? gm(Qm) : Ym(Qm)) ? null : Qm
+     }
+   },
+   42787: (mm, xm, Qm) => {
+     function am(mm, xm, Qm, am) {
+       return !(Qm && !mm.aimable) && (!xm || mm.gun && "head" !== am)
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L139-L154` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L37-L41) · [Before (L139-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L139-L154)

```diff
-       let {
-         status: Hm
-       } = mm;
-       const {
-         t: Um,
-         selectedLanguage: Bm
-       } = (0, dm.I)();
-       return null === Hm.revokedAt && null !== Hm.hold ? (0, Am.jsx)("div", {
-         className: "StudioPageMessage",
-         children: Dm(Um, Bm.code, Hm.hold)
-       }) : (null === Hm.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", Hm.dbId), (0, Am.jsx)("div", {
-         className: "StudioPageMessage",
-         children: (0, Am.jsx)(xm.e, {
-           translationKey: "creatorMonetise:revokedLine"
-         })
-       }))
+       return Math.max(.1 * mm, 1)
+     }
+ 
+     function Om(mm, xm) {
+       return !mm && xm
```

#### 7. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L157` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L49) · [Before (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L157)

```diff
-   10664: (mm, Hm, Um) => {
+   42792: (mm, xm, Qm) => {
```

#### 8. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L159` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L51-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L51-L52) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L159)

```diff
-       e: () => Pm
+       d: () => gm,
+       g: () => nm
```

#### 9. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L161-L196` → after: `L54-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L54-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L54-L91) · [Before (L161-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L161-L196)

```diff
-     var dm = Um(50),
-       xm = Um(10445),
-       Am = Um(1844),
-       Dm = Um(2919),
-       Bm = Um(1361);
-     const Pm = (0, dm.memo)((function(mm) {
-       var Hm;
-       let {
-         name: Um,
-         assets: Pm
-       } = mm;
-       const Lm = (0, xm.m)(Um),
-         Fm = Lm ? null : null !== (Hm = null === Pm || void 0 === Pm ? void 0 : Pm.getItemIconUrl(Um)) && void 0 !== Hm ? Hm : null,
-         hm = (0, xm.h)(Um),
-         [bm, am] = (0, dm.useState)(null),
-         km = null !== Fm && Fm !== bm ? Fm : null,
- ... (20 more removed lines; see GitHub link above)
+     let am = null;
+     const Xm = {
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
+       },
+       Om = {
+         crosshairAccuracy: mm => {
+           const xm = Xm.crosshairAccuracy.at(-1);
+           xm ? xm.hook(mm) : am = mm
+         },
+         turnDamageIndicators: mm => {
+           var xm;
+           null === (xm = Xm.turnDamageIndicators.at(-1)) || void 0 === xm || xm.hook(mm)
+         },
+         turnSoundCues: mm => {
+ ... (22 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L198` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L93) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L198)

```diff
-   10639: (mm, Hm, Um) => {
+   39705: (mm, xm, Qm) => {
```

#### 11. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L200-L201` → after: `L95-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L95-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L95-L99) · [Before (L200-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L200-L201)

```diff
-       b: () => Am,
-       d: () => Dm
+       c: () => Om,
+       f: () => nm,
+       j: () => Ym,
+       n: () => cm,
+       p: () => gm
```

#### 12. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L203-L204` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L101-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L101-L104) · [Before (L203-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L203-L204)

```diff
-     var dm = Um(4911),
-       xm = Um(1361);
+     var am = Qm(89),
+       Xm = Qm(2411);
+     const Om = ".bloxdreplay",
+       nm = "application/octet-stream";
```

#### 13. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L206-L210` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L106-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L106-L111) · [Before (L206-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L206-L210)

```diff
-     function Am(mm) {
-       let {
-         kind: Hm
-       } = mm;
-       return "product" === Hm ? (0, xm.jsx)(dm.g, {}) : (0, xm.jsx)(dm.c, {})
+     function gm() {
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Om}`
+     }
+ 
+     function Ym() {
+       return !(0, am.isMobileApp)()
```

#### 14. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L214-L223` → after: `L115-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L115-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L115-L118) · [Before (L214-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L214-L223)

```diff
-       let {
-         kind: Hm,
-         price: Um
-       } = mm;
-       return (0, xm.jsxs)("span", {
-         className: "CreatorProductPrice",
-         children: [(0, xm.jsx)(Am, {
-           kind: Hm
-         }), Um.toLocaleString()]
-       })
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gm();
+       return (0, Xm.e)(new Blob([mm], {
+         type: nm
+       }), xm), xm
```

#### 15. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L226` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L121) · [Before (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L226)

```diff
-   10630: (mm, Hm, Um) => {
+   39661: (mm, xm, Qm) => {
```

#### 16. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L228` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L123-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L123-L124) · [Before (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L228)

```diff
-       d: () => Wm
+       b: () => Om,
+       f: () => Xm
```

#### 17. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L230-L249` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L126) · [Before (L230-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L230-L249)

```diff
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(50),
-       Dm = Um(10429),
-       Bm = Um(1471),
-       Pm = Um(1844),
-       Lm = Um(1544),
-       Fm = Um(1946),
-       hm = Um(1376),
-       bm = Um(151),
-       am = Um(1972),
-       km = Um(1957),
-       Rm = Um(1820),
-       lm = Um(3971),
-       Im = Um(8749),
-       Nm = Um(10218),
- ... (4 more removed lines; see GitHub link above)
+     var am = Qm(16);
```

#### 18. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L252-L255` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L129) · [Before (L252-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L252-L255)

```diff
-       const Um = Math.floor((Date.now() - Hm) / bm.g);
-       return Um < 1 ? mm("creatorMonetise:memberJoinedToday") : mm(1 === Um ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
-         count: Um
-       })
+       return mm && !xm
```

#### 19. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L294-L340` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L132-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L132-L133) · [Before (L294-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L294-L340)

```diff
-     function cm(mm) {
-       let {
-         close: Hm,
-         membershipName: Um,
-         isOwn: dm,
-         firstLoad: xm,
-         load: Dm
-       } = mm;
-       const {
-         t: Pm
-       } = (0, Bm.I)(), [Lm, hm] = (0, Am.useState)(0), bm = (0, Nm.g)((() => 0 === Lm ? xm : Dm()), [Lm], !0, "Failed to load a membership's members"), am = "loaded" === bm.status && bm.data.length > 0 ? bm.data : null;
-       return (0, Km.jsxs)(Rm.k, {
-         close: Hm,
-         className: "CreatorMembersPopup",
-         title: "creatorMonetise:membersTitle",
-         textOpts: {
- ... (31 more removed lines; see GitHub link above)
+     function Om() {
+       return Xm(am.e.get("isTouchScreen"), am.e.get("clientEscMenuOptions").touchActionButtons)
```

#### 20. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L343` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L148) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L343)

```diff
-     function Xm(mm) {
+     function Om() {
```

#### 21. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L345-L413` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L150) · [Before (L345-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L345-L413)

```diff
-       let {
-         product: dm,
-         label: xm,
-         isOwn: Dm
-       } = mm;
-       const {
-         userContext: Bm
-       } = (0, hm.e)(), [Pm, Lm] = (0, Am.useState)(null), {
-         schematicId: Fm,
-         sku: bm
-       } = dm, km = (0, Am.useCallback)((() => (0, pm.r)(Bm, Fm, bm)), [Bm, Fm, bm]), Rm = (0, Am.useCallback)((() => {
-         Lm(null)
-       }), []);
-       return (0, Km.jsxs)(Km.Fragment, {
-         children: [(0, Km.jsx)("button", {
-           type: "button",
- ... (53 more removed lines; see GitHub link above)
+       return null !== (mm = null === (xm = Xm.d.get("_spectatorHud")) || void 0 === xm ? void 0 : xm.watchingId) && void 0 !== mm ? mm : null
```

#### 22. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L416-L439` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L153-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L153-L154) · [Before (L416-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L416-L439)

```diff
-     function Jm(mm) {
-       let {
-         product: Hm,
-         draft: Um,
-         write: dm
-       } = mm;
-       const {
-         t: xm
-       } = (0, Bm.I)(), {
-         userContext: Am
-       } = (0, hm.e)(), {
-         busy: Dm,
-         asking: Lm,
-         act: bm
-       } = dm;
-       return (0, Km.jsxs)(Fm.X, {
- ... (8 more removed lines; see GitHub link above)
+     function nm() {
+       return null !== Om()
```

#### 23. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L442-L475` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L157) · [Before (L442-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L442-L475)

```diff
-     function um(mm) {
-       let {
-         product: Hm,
-         write: Um,
-         onEdit: dm
-       } = mm;
-       const {
-         t: Am
-       } = (0, Bm.I)(), Lm = (0, om.k)(), hm = "rejected" === Hm.status ? Hm.draft : null;
-       return (0, Km.jsxs)("div", {
-         className: xm()("CreatorProductRowOwner", {
-           CreatorProductRowOwnerRejected: null !== hm
-         }),
-         children: [(0, Dm.c)(Hm) && (0, Km.jsx)(zm, {
-           product: Hm,
-           write: Um
- ... (18 more removed lines; see GitHub link above)
+     function gm() {
```

#### 24. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L477-L498` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L159) · [Before (L477-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L477-L498)

```diff
-       let {
-         listing: Um,
-         sku: dm
-       } = mm;
-       const {
-         t: xm
-       } = (0, Bm.I)();
-       return (0, Km.jsxs)("div", {
-         className: "CreatorProductRowText",
-         children: [(0, Km.jsx)("div", {
-           className: "CreatorProductRowName",
-           children: null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : dm
-         }), null !== Um && "" !== Um.description && (0, Km.jsx)("div", {
-           className: "CreatorProductRowDescription",
-           children: Um.description
-         }), (0, Km.jsx)("div", {
- ... (6 more removed lines; see GitHub link above)
+       return null !== (null !== (mm = Xm.d.get("_spectatorHud")) && void 0 !== mm ? mm : null)
```

#### 25. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L502-L529` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L163-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L163-L164) · [Before (L502-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L502-L529)

```diff
-       let {
-         field: Hm,
-         kind: Um,
-         draft: dm,
-         assets: xm
-       } = mm;
-       const {
-         t: Am
-       } = (0, Bm.I)();
-       switch (Hm) {
-         case "name":
-           return (0, Km.jsx)(Km.Fragment, {
-             children: dm.name
-           });
-         case "description":
-           return (0, Km.jsx)(Km.Fragment, {
- ... (12 more removed lines; see GitHub link above)
+       return function() {
+         nm() || mm(...arguments)
```

#### 26. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L534-L606` → after: `L169-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L169-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L169-L173) · [Before (L534-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L534-L606)

```diff
-       let {
-         kind: Hm,
-         live: Um,
-         draft: dm,
-         assets: xm
-       } = mm;
-       const {
-         t: Dm
-       } = (0, Bm.I)();
-       return (0, Km.jsx)("dl", {
-         className: "CreatorProductDevChange",
-         children: (0, Tm.f)(Um, dm).map((mm => (0, Km.jsxs)(Am.Fragment, {
-           children: [(0, Km.jsx)("dt", {
-             children: Dm(`creatorMonetise:devNew_${mm}`)
-           }), (0, Km.jsx)("dd", {
-             children: (0, Km.jsx)(Sm, {
- ... (57 more removed lines; see GitHub link above)
+       const xm = Ym(mm),
+         Qm = [(0, am.n)("yourAttackHit", xm), (0, am.n)("damagedByOtherPlayer", xm), (0, am.n)("localGunHitmarker", mm)];
+       return () => {
+         for (const mm of Qm) mm()
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L609-L610` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L176-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L176-L179) · [Before (L609-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L609-L610)

```diff
-     function ym(mm, Hm, Um, dm) {
-       return !Hm || dm || Um && !mm.disabledByDeveloper ? Um && (0, Tm.b)(mm, !1) ? "owner" : null : "developer"
+     function Km(mm, xm) {
+       if (null === mm || void 0 === mm) return !1;
+       const Qm = Om();
+       return null === Qm ? xm(mm) : `${mm}` === `${Qm}`
```

#### 28. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L614-L637` → after: `L183-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L183-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L183-L192) · [Before (L614-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L614-L637)

```diff
-       let {
-         product: Hm,
-         seller: Um,
-         write: dm
-       } = mm;
-       const {
-         userContext: xm
-       } = (0, hm.e)(), {
-         busy: Am,
-         asking: Dm,
-         act: Bm,
-         ask: Pm
-       } = dm;
-       return null === Um ? null : (0, Km.jsx)(tm.b, {
-         product: Hm,
-         disabled: Am || Dm,
- ... (8 more removed lines; see GitHub link above)
+       let xm = Om();
+       return Xm.d.subscribe("_spectatorHud", (() => {
+         const Qm = Om();
+         Qm !== xm && (xm = Qm, mm(Qm))
+       }))
+     }
+   },
+   13624: (mm, xm, Qm) => {
+     function am(mm, xm) {
+       return 0 === mm.length ? 0 : mm[Math.min(mm.length - 1, Math.floor(xm * mm.length))]
```

#### 29. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L641-L755` → after: `L196-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L196-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L196-L201) · [Before (L641-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L641-L755)

```diff
-       let {
-         product: Hm,
-         count: Um,
-         isOwn: dm
-       } = mm;
-       const {
-         t: xm
-       } = (0, Bm.I)();
-       if (null === Hm.live) return null;
-       if ("product" === Hm.kind) return (0, Km.jsx)(Zm.i, {
-         schematicId: Hm.schematicId,
-         sku: Hm.sku,
-         name: Hm.live.name,
-         count: Um,
-         isOwn: dm
-       });
- ... (99 more removed lines; see GitHub link above)
+       return mm.toFixed(1)
+     }
+     Qm.d(xm, {
+       e: () => Xm,
+       g: () => am
+     })
```

#### 30. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L757` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L203) · [Before (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L757)

```diff
-   10654: (mm, Hm, Um) => {
+   13611: (mm, xm, Qm) => {
```

#### 31. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L759-L760` → after: `L205-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L205-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L205-L219) · [Before (L759-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L759-L760)

```diff
-       b: () => bm,
-       e: () => am
+       A: () => om,
+       D: () => Pm,
+       E: () => tm,
+       F: () => bm,
+       I: () => Nm,
+       J: () => sm,
+       K: () => Fm,
+       c: () => Um,
+       e: () => Dm,
+       i: () => Vm,
+       k: () => Jm,
+       o: () => Bm,
+       r: () => um,
+       v: () => wm,
+       z: () => Em
```

#### 32. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L762-L769` → after: `L221-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L221-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L221-L229) · [Before (L762-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L762-L769)

```diff
-     var dm = Um(1471),
-       xm = Um(1820),
-       Am = Um(1946),
-       Dm = Um(1376),
-       Bm = Um(10658),
-       Pm = Um(10622),
-       Lm = Um(10360),
-       Fm = Um(1361);
+     var am = Qm(23),
+       Xm = Qm(13619),
+       Om = Qm(13624),
+       nm = Qm(2338);
+     const gm = 40;
+     let Ym = !1,
+       cm = null,
+       Km = null,
+       ym = 0;
```

#### 33. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L771-L788` → after: `L231-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L231-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L231-L235) · [Before (L771-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L771-L788)

```diff
-     function hm(mm) {
-       let {
-         product: Hm,
-         disabled: Um,
-         act: xm
-       } = mm;
-       const {
-         t: Pm
-       } = (0, dm.I)(), {
-         userContext: hm
-       } = (0, Dm.e)(), bm = (0, Lm.k)();
-       return (0, Fm.jsx)(Am.d, {
-         disabled: Um || bm,
-         onClick: bm ? void 0 : () => {
-           xm((0, Bm.w)(hm, Hm, !0))
-         },
- ... (2 more removed lines; see GitHub link above)
+     function em() {
+       let mm = 0;
+       return xm => {
+         mm >= gm || (mm++, (0, nm.j)("frame", `${xm} at ${(0,Om.e)(performance.now())} ms${mm===gm?" (last of these lines)":""}`))
+       }
```

#### 34. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L791-L823` → after: `L238-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L238-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L238-L256) · [Before (L791-L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L791-L823)

```diff
-     function bm(mm) {
-       let {
-         product: Hm,
-         disabled: Um,
-         asDeveloper: xm,
-         askStop: Lm,
-         act: bm
-       } = mm;
-       const {
-         t: am
-       } = (0, dm.I)(), {
-         userContext: km
-       } = (0, Dm.e)();
-       return (0, Pm.p)(Hm, xm) ? (0, Fm.jsxs)("div", {
-         className: "CreatorProductSaleActions",
-         children: ["approved" === Hm.status && (0, Fm.jsx)(Am.Q, {
- ... (17 more removed lines; see GitHub link above)
+     function Fm() {
+       if (ym = 0, Ym) return;
+       Ym = !0, document.hidden && (cm = performance.now()), document.addEventListener("visibilitychange", (() => {
+         document.hidden ? (cm = performance.now(), Km = null) : Km = performance.now()
+       }));
+       const mm = em();
+       am.k.subscribe("cameraZoomSet", (xm => {
+         0 === ym && xm > 0 ? mm(`zoom left first person (to ${xm.toFixed(1)})`) : ym > 0 && 0 === xm && mm("zoom back to first person"), ym = xm
+       }));
+       const xm = em(),
+         Qm = {
+           requestEmoteWheelHoldOpen: "held key",
+           requestToggleEmoteWheel: "toggle",
+           requestEmoteWheelPadOpen: "pad",
+           requestEmoteRepeatLast: "pad tap, or the last emote"
+         };
+ ... (3 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L826-L859` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L259-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L259-L260) · [Before (L826-L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L826-L859)

```diff
-     function am(mm) {
-       let {
-         product: Hm,
-         saving: Um,
-         answer: dm,
-         act: Am,
-         onKeep: Pm
-       } = mm;
-       const {
-         userContext: Lm
-       } = (0, Dm.e)(), {
-         confirmText: hm,
-         cancelText: bm,
-         ...am
-       } = (0, Bm.r)(Hm, !1);
-       return (0, Fm.jsx)(xm.k, {
- ... (18 more removed lines; see GitHub link above)
+     function bm(mm, xm, Qm) {
+       (0, nm.o)("frame") && (0, nm.j)("frame", `${mm} prewarm ${xm} after ${Math.round(Qm)} ms, at ${(0,Om.e)(performance.now())} ms`)
```

#### 36. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L861-L934` → after: `L262-L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L262-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L262-L295) · [Before (L861-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L861-L934)

```diff
-   },
-   10672: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => jm,
-       i: () => tm
-     });
-     Um(10367);
-     var dm = Um(50),
-       xm = Um(1972),
-       Am = Um(1471),
-       Dm = Um(1319),
-       Bm = Um.n(Dm),
-       Pm = Um(10429),
-       Lm = Um(1844),
-       Fm = Um(1957),
-       hm = Um(1820),
- ... (58 more removed lines; see GitHub link above)
+ 
+     function Vm(mm, xm) {
+       (0, nm.o)("frame") && (0, nm.j)("frame", `chat effect prewarm scope ${mm}, worn in the room: [${xm.join(", ")}], at ${(0,Om.e)(performance.now())} ms`)
+     }
+ 
+     function Dm(mm, xm, Qm) {
+       if ((0, nm.o)("frame")) {
+         const am = "menu" === Qm ? "for the menu's tiles" : "for a player present";
+         (0, nm.j)("frame", `chat effect prewarm drew ${mm} ${am} after ${Math.round(xm)} ms, at ${(0,Om.e)(performance.now())} ms`)
+       }
+     }
+ 
+     function um(mm, xm, Qm) {
+       (0, nm.o)("frame") && (0, nm.j)("frame", `emote wheel drawn closed (opacity ${Qm}) ${mm} after ${Math.round(xm)} ms, at ${(0,Om.e)(performance.now())} ms`)
+     }
+ 
+ ... (18 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L938-L1022` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L299) · [Before (L938-L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L938-L1022)

```diff
-       let {
-         name: Um,
-         isOwn: xm,
-         getPage: Dm,
-         close: Bm
-       } = mm;
-       const {
-         t: bm
-       } = (0, Am.I)(), {
-         isUserContextUpdating: am
-       } = (0, Rm.e)(), [Im, Nm] = (0, dm.useState)(0), [sm, pm] = (0, lm.j)((async () => await Dm(null)), [Dm, Im], !am, "Failed to load a creator's sales"), [Qm, qm] = (0, dm.useState)(!1), [cm, Xm] = (0, dm.useState)(!1), tm = "loaded" === sm.status ? sm.data : null, jm = null  … [truncated]
-       return (0, Mm.jsx)(hm.k, {
-         close: Bm,
-         className: "CreatorSkuSalesPopup",
-         title: "creatorMonetise:salesOfTitle",
-         textOpts: {
- ... (69 more removed lines; see GitHub link above)
+       km.watching && (km.frames++, km.longestMs = Math.max(km.longestMs, mm), null !== (xm = rm) && void 0 !== xm && xm.tailOver && Im())
```

#### 38. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1026-L1041` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L307) · [Before (L1026-L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1026-L1041)

```diff
-       let {
-         schematicId: Hm,
-         sku: Um,
-         name: xm,
-         isOwn: Am,
-         close: Dm
-       } = mm;
-       const {
-         userContext: Bm
-       } = (0, Rm.e)(), Pm = (0, dm.useCallback)((mm => (0, Nm.y)(Bm, Hm, Um, mm)), [Bm, Hm, Um]);
-       return (0, Mm.jsx)(Qm, {
-         name: xm,
-         isOwn: Am,
-         getPage: Pm,
-         close: Dm
-       })
+       Sm = mm
```

#### 39. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1045-L1075` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L311) · [Before (L1045-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1045-L1075)

```diff
-       let {
-         schematicId: Hm,
-         name: Um,
-         onSold: xm,
-         close: Am
-       } = mm;
-       const {
-         userContext: Dm
-       } = (0, Rm.e)(), Bm = (0, dm.useCallback)((async mm => {
-         const Um = await (0, Nm.j)(Dm, Hm, mm);
-         return null === mm && (xm(Um.sold), (0, Im.d)(Dm, Hm, Um.sold)), {
-           sales: Um.sales.map((mm => {
-             var Hm;
-             return {
-               ...mm,
-               title: null !== (Hm = mm.productName) && void 0 !== Hm ? Hm : mm.sku
- ... (15 more removed lines; see GitHub link above)
+       return mm.join(",")
```

#### 40. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1078-L1103` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L316-L317) · [Before (L1078-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1078-L1103)

```diff
-     function Xm(mm) {
-       let {
-         count: Hm,
-         analyticsId: Um,
-         renderPopup: Dm
-       } = mm;
-       const {
-         t: Bm
-       } = (0, Am.I)(), [Pm, Lm] = (0, dm.useState)(!1);
-       return (0, Mm.jsxs)(Mm.Fragment, {
-         children: [null !== Hm && (0, Mm.jsx)("button", {
-           type: "button",
-           className: "CreatorProductRowCount StudioMonetiseLink",
-           ...(0, xm.getAnalyticsClickAttributes)({
-             id: Um
-           }),
- ... (10 more removed lines; see GitHub link above)
+     function Um() {
+       return hm
```

#### 41. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1107-L1124` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L321) · [Before (L1107-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1107-L1124)

```diff
-       let {
-         schematicId: Hm,
-         sku: Um,
-         name: dm,
-         count: xm,
-         isOwn: Am
-       } = mm;
-       return (0, Mm.jsx)(Xm, {
-         count: xm,
-         analyticsId: "studio_monetise.product_sales",
-         renderPopup: mm => (0, Mm.jsx)(qm, {
-           schematicId: Hm,
-           sku: Um,
-           name: dm,
-           isOwn: Am,
-           close: mm
- ... (2 more removed lines; see GitHub link above)
+       fm = mm
```

#### 42. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1127-L1145` → after: `L324-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L324-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L324-L329) · [Before (L1127-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1127-L1145)

```diff
-     function jm(mm) {
-       let {
-         schematicId: Hm,
-         name: Um,
-         count: xm
-       } = mm;
-       const [Am, Dm] = (0, dm.useState)(xm);
-       return (0, dm.useEffect)((() => {
-         Dm(xm)
-       }), [xm]), (0, Mm.jsx)(Xm, {
-         count: Am,
-         analyticsId: "studio_monetise.game_sales",
-         renderPopup: mm => (0, Mm.jsx)(cm, {
-           schematicId: Hm,
-           name: Um,
-           onSold: Dm,
- ... (3 more removed lines; see GitHub link above)
+     function wm(mm, xm) {
+       Tm = {
+         atMs: performance.now(),
+         by: mm,
+         slots: Gm(xm)
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1162-L1166` → after: `L332-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L332-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L332-L336) · [Before (L1162-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1162-L1166)

```diff
-     function Fm(mm) {
-       let {
-         product: Hm,
-         inReviewQueue: Um
-       } = mm;
+     function Im() {
+       var mm;
+       const xm = rm;
+       if (null === xm) return;
+       rm = null, null !== xm.timer && clearTimeout(xm.timer);
```

#### 44. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1168-L1176` → after: `L338-L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L338-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L338-L346) · [Before (L1168-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1168-L1176)

```diff
-         t: dm
-       } = (0, Am.I)();
-       return (0, Lm.jsx)("span", {
-         className: "CreatorProductBadges",
-         children: (0, Dm.i)(Hm, Um).map((mm => (0, Lm.jsx)("span", {
-           className: xm()("CreatorProductBadge", `CreatorProductBadge_${mm}`),
-           children: dm(`creatorMonetise:badge_${mm}`)
-         }, mm)))
-       })
+         longestMs: Qm,
+         frames: am
+       } = km;
+       km.watching = !1;
+       const Xm = performance.now(),
+         Ym = null !== (mm = xm.closedMs) && void 0 !== mm ? mm : Xm,
+         cm = `to ${Math.round(Xm-Ym)} ms after its close ${Math.round(Ym-xm.openedMs)} ms in`,
+         Km = 0 === am ? "no drawn frames counted" : `longest frame ${(0,Om.e)(Qm)} ms of ${am}`;
+       dm++, (0, nm.j)("frame", `${xm.text}; ${Km} ${cm}${dm===gm?" (last of these lines)":""}`)
```

#### 45. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1179-L1191` → after: `L349-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L349-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L349-L364) · [Before (L1179-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1179-L1191)

```diff
-     function hm(mm) {
-       let {
-         product: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, Am.I)();
-       return null === Hm.rejectionReason ? null : (0, Lm.jsx)("div", {
-         className: "CreatorProductRejection",
-         children: "" === Hm.rejectionReason ? Um("creatorMonetise:rejectedNoReason") : Um("creatorMonetise:rejectedBecause", {
-           reason: Hm.rejectionReason
-         })
-       })
+     function Em(mm, xm, Qm) {
+       var am;
+       if (hm = !0, null === (am = fm) || void 0 === am || am(null === Tm ? null : performance.now() - Tm.atMs), null !== rm && null === rm.closedMs) return;
+       if (Im(), !(0, nm.o)("frame") || dm >= gm) return;
+       const Ym = performance.now(),
+         ym = (0, Xm.b)(),
+         em = [`emote wheel opened (${mm}) at ${(0,Om.e)(Ym)} ms`];
+       null === Tm ? em.push("never drawn before", null === ym ? "no render loss" : "a render loss before") : em.push(`last drawn ${Math.round(Ym-Tm.atMs)} ms before (${Tm.by})`, Tm.slots === Gm(xm) ? "slots same" : "slots changed", null !== ym && ym >= Tm.atMs ? "a render loss si … [truncated]
+         return null === cm ? "page not hidden since the frame topic started" : null === Km ? `page hidden ${Math.round(mm-cm)} ms before, not shown since` : `page last hidden ${Math.round(mm-cm)} ms before (for ${Math.round(Km-cm)} ms)`
+       }(Ym), `backend ${Sm}`), rm = {
+         openedMs: Ym,
+         closedMs: null,
+         tailOver: !1,
+         text: em.join(", "),
+         timer: null
+       }, km.longestMs = 0, km.frames = 0, km.watching = !0
```

#### 46. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1195-L1225` → after: `L368-L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L368-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L368-L372) · [Before (L1195-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1195-L1225)

```diff
-       let {
-         product: Hm,
-         action: Um
-       } = mm;
-       const {
-         t: dm
-       } = (0, Am.I)(), xm = function(mm) {
-         return "approved" === mm.status ? null !== mm.draft ? null : (0, Dm.n)(mm) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, Dm.v)(mm) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === mm.status ? "creatorMonetis … [truncated]
-       }(Hm), bm = (0, Dm.v)(Hm);
-       return (0, Lm.jsxs)("div", {
-         className: "CreatorProductStatusLine",
-         children: [(0, Lm.jsx)(Fm, {
-           product: Hm,
-           inReviewQueue: !1
-         }), null !== xm && (0, Lm.jsxs)("span", {
-           className: "CreatorProductStatusLineText",
- ... (15 more removed lines; see GitHub link above)
+       hm = !1, wm("open", mm);
+       const xm = rm;
+       null !== xm && null === xm.closedMs && (xm.closedMs = performance.now(), xm.timer = setTimeout((() => {
+         xm.tailOver = !0, xm.timer = setTimeout(Im, Zm)
+       }), Am))
```

#### 47. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1228` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L375) · [Before (L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1228)

```diff
-   10404: (mm, Hm, Um) => {
+   42878: (mm, xm, Qm) => {
```

#### 48. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1230` → after: `L377-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L377-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L377-L388) · [Before (L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1230)

```diff
-       e: () => Pm
+       A: () => Dm,
+       D: () => bm,
+       H: () => Pm,
+       L: () => om,
+       O: () => km,
+       Q: () => Sm,
+       e: () => cm,
+       i: () => Vm,
+       l: () => Jm,
+       p: () => tm,
+       s: () => Zm,
+       w: () => Am
```

#### 49. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1232-L1237` → after: `L390-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L390-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L390-L399) · [Before (L1232-L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1232-L1237)

```diff
-     Um(10367);
-     var dm = Um(1471),
-       xm = Um(2325),
-       Am = Um(10360),
-       Dm = Um(1361);
-     const Bm = "help@bloxd.io";
+     var am = Qm(1858),
+       Xm = Qm(42883),
+       Om = Qm(23);
+     const nm = "clientGameCraftableMarksChanged",
+       gm = "clientGameCraftableLocksChanged",
+       Ym = "clientGameCraftableOrderChanged",
+       cm = "selectCraftable";
+     let Km = new Set,
+       ym = new Map,
+       em = new Map;
```

#### 50. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1239-L1255` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L401-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L401-L402) · [Before (L1239-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1239-L1255)

```diff
-     function Pm(mm) {
-       let {
-         translationKey: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, dm.I)(), Pm = (0, Am.k)(), [Lm, Fm] = (0, xm.d)(Um, Hm, "email");
-       return (0, Dm.jsxs)(Dm.Fragment, {
-         children: [Lm, Pm && (0, Dm.jsx)("span", {
-           className: "StudioMonetiseLink StudioMonetiseLinkOff",
-           children: Bm
-         }), !Pm && (0, Dm.jsx)("a", {
-           className: "StudioMonetiseLink",
-           href: `mailto:${Bm}`,
-           children: Bm
-         }), Fm]
- ... (1 more removed lines; see GitHub link above)
+     function Fm() {
+       return Km
```

#### 51. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1271-L1272` → after: `L406-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L406-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L406-L410) · [Before (L1271-L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1271-L1272)

```diff
-       const Hm = [];
-       for (let Um = 0; Um < mm.length; Um += xm.d) Hm.push(mm.slice(Um, Um + xm.d));
+       const xm = new Set(mm);
+       (0, Xm.e)(xm, Km) || (Km = xm, Om.k.LK(nm, Km))
+     }
+ 
+     function Vm() {
```

#### 52. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1275-L1280` → after: `L413-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L413-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L413-L419) · [Before (L1275-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1275-L1280)

```diff
-     const Fm = new WeakMap;
-     async function hm(mm, Hm, Um) {
-       var dm, xm;
-       const Am = Fm.get(mm),
-         Dm = await (null === Am || void 0 === Am || null === (dm = Am.get(Hm)) || void 0 === dm ? void 0 : dm.answer);
-       (null === Dm || void 0 === Dm || null === (xm = Dm.get(Hm)) || void 0 === xm ? void 0 : xm.sold) !== Um && (null === Am || void 0 === Am || Am.delete(Hm))
+ 
+     function Dm(mm) {
+       0 === mm.size && 0 === ym.size || (ym = new Map(mm), Om.k.LK(gm, ym))
+     }
+ 
+     function um() {
+       return em
```

#### 53. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1284-L1352` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L423) · [Before (L1284-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1284-L1352)

```diff
-       const {
-         userContext: Hm
-       } = (0, Am.e)(), [Um, xm] = (0, dm.useState)(new Map), [hm, bm] = (0, dm.useState)(new Map), am = mm.map((mm => {
-         let {
-           schematicId: Hm
-         } = mm;
-         return Hm
-       })).join(",");
-       return (0, dm.useEffect)((() => {
-         if ("" === am) return;
-         const mm = am.split(",");
-         let Um = !1;
-         for (const Bm of function(mm, Hm) {
-             var Um;
-             const dm = Date.now(),
-               xm = null !== (Um = Fm.get(mm)) && void 0 !== Um ? Um : new Map;
- ... (53 more removed lines; see GitHub link above)
+       mm.length === em.size && mm.every(((mm, xm) => em.get(mm) === xm)) || (em = new Map(mm.map(((mm, xm) => [mm, xm]))), Om.k.LK(Ym, em))
```

#### 54. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1354-L1387` → after: `L425-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L425-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L425-L439) · [Before (L1354-L1387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1354-L1387)

```diff
-   },
-   10658: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Rm,
-       h: () => bm,
-       k: () => Fm,
-       m: () => km,
-       p: () => Pm,
-       r: () => am,
-       s: () => Lm,
-       v: () => hm,
-       w: () => Bm
-     });
-     var dm = Um(1814),
-       xm = Um(10436),
-       Am = Um(10412);
- ... (18 more removed lines; see GitHub link above)
+ 
+     function tm(mm, xm, Qm, am) {
+       if (! function(mm, xm, Qm) {
+           return mm.size > 0 || xm.size > 0 || Qm.size > 0
+         }(xm, Qm, am)) return mm;
+       const Xm = mm => {
+         const am = Qm.get(mm.name);
+         var Xm;
+         return am ? null !== (Xm = am.stepsAway) && void 0 !== Xm ? Xm : 1 : xm.has(mm.name) ? -1 : 0
+       };
+       return [...mm].sort(((mm, xm) => Xm(mm) - Xm(xm) || ((mm, xm) => {
+         const Qm = am.get(mm.name),
+           Xm = am.get(xm.name);
+         return void 0 === Qm || void 0 === Xm ? (void 0 === Qm ? 1 : 0) - (void 0 === Xm ? 1 : 0) : Number(xm.haveIngredients) - Number(mm.haveIngredients) || Qm - Xm
+       })(mm, xm)))
```

#### 55. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1389-L1457` → after: `L441-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L441-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L441-L449) · [Before (L1389-L1457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1389-L1457)

```diff
-     async function Bm(mm, Hm, Um) {
-       return await Dm("turn on or off", Hm, (() => (0, Am.B)(mm, {
-         schematicId: Hm.schematicId,
-         sku: Hm.sku,
-         enabled: Um,
-         expectedVersion: Hm.version
-       })))
-     }
-     async function Pm(mm, Hm) {
-       return await Dm("delete", Hm, (() => (0, Am.e)(mm, {
-         schematicId: Hm.schematicId,
-         sku: Hm.sku,
-         expectedVersion: Hm.version,
-         submittedAt: Hm.submittedAt,
-         reviewedAt: Hm.reviewedAt
-       })))
- ... (53 more removed lines; see GitHub link above)
+ 
+     function Jm(mm, xm, Qm) {
+       const am = [...xm.keys()].sort(((mm, Qm) => xm.get(mm) - xm.get(Qm)));
+       return mm.forEach(((Xm, Om) => {
+         const nm = Qm(Xm);
+         xm.has(nm) || (am.splice(0 === Om ? 0 : am.indexOf(Qm(mm[Om - 1])) + 1, 0, nm), xm.set(nm, -1))
+       })), am.forEach(((mm, Qm) => {
+         xm.set(mm, Qm)
+       })), [...mm].sort(((mm, am) => xm.get(Qm(mm)) - xm.get(Qm(am))))
```

#### 56. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1461-L1473` → after: `L453-L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L453-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L453-L461) · [Before (L1461-L1473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1461-L1473)

```diff
-       var Um, dm;
-       return {
-         title: "creatorMonetise:stopTitle",
-         subtitle: `creatorMonetise:${Hm?"stopLineDev":"stopLine"}_${mm.kind}`,
-         textOpts: {
-           title: {
-             name: null !== (Um = null === (dm = mm.live) || void 0 === dm ? void 0 : dm.name) && void 0 !== Um ? Um : mm.sku
-           }
-         },
-         confirmText: "creatorMonetise:stop",
-         cancelText: "creatorMonetise:keepSelling",
-         tone: "destructive"
-       }
+       const Qm = {
+         variation: mm,
+         itemName: xm
+       };
+       Om.k.LK(cm, Qm)
+     }
+ 
+     function Zm() {
+       bm([]), Dm(new Map), Pm([])
```

#### 57. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1475-L1476` → after: `L463-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L463-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L463-L465) · [Before (L1475-L1476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1475-L1476)

```diff
-     async function km(mm) {
-       return !0 === await dm.NotificationProvider.showPromptPopup(am(mm, !0)).getResult()
+ 
+     function km() {
+       return (0, am.d)(nm, Fm)
```

#### 58. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1479-L1482` → after: `L468-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L468-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L468-L473) · [Before (L1479-L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1479-L1482)

```diff
-     function Rm(mm) {
-       dm.NotificationProvider.showAlertPopup({
-         title: mm
-       })
+     function om() {
+       return (0, am.d)(gm, Vm)
+     }
+ 
+     function Sm() {
+       return (0, am.d)(Ym, um)
```

#### 59. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1485` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L476) · [Before (L1485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1485)

```diff
-   10436: (mm, Hm, Um) => {
+   42797: (mm, xm, Qm) => {
```

#### 60. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1487-L1488` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L478-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L478-L479) · [Before (L1487-L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1487-L1488)

```diff
-       d: () => bm,
-       h: () => Bm,
+       b: () => am,
+       f: () => Xm,
```

#### 61. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1496` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L487) · [Before (L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1496)

```diff
-       x: () => Fm
+       z: () => Km
```

#### 62. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1498-L1515` → after: `L489-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L489-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L489-L492) · [Before (L1498-L1515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1498-L1515)

```diff
-     var dm = Um(10429),
-       xm = Um(10445),
-       Am = Um(10441),
-       Dm = Um(10622);
-     const Bm = {
-         nameMax: dm.t,
-         descriptionMax: dm.h,
-         productMin: dm.v.product.min.toLocaleString(),
-         productMax: dm.v.product.max.toLocaleString(),
-         membershipMin: dm.v.membership.min,
-         membershipMax: dm.v.membership.max,
-         skusMax: dm.p,
-         pendingMax: dm.i
-       },
-       Pm = {
-         product: "Gold Coin",
- ... (2 more removed lines; see GitHub link above)
+     const am = Math.PI / 2 - .001,
+       Xm = .0066 * Math.PI / 180,
+       Om = 2 * Math.PI,
+       nm = 1e-9;
```

#### 63. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1518-L1534` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L495) · [Before (L1518-L1534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1518-L1534)

```diff
-       var Um;
-       return null !== (Um = (0, Am.m)(Hm)) && void 0 !== Um ? Um : Pm[mm]
-     }
- 
-     function Fm(mm) {
-       return {
-         sku: "",
-         name: "",
-         description: "",
-         icon: Pm[mm],
-         price: String(dm.v[mm].min)
-       }
-     }
- 
-     function hm(mm) {
-       var Hm;
- ... (1 more removed lines; see GitHub link above)
+       xm.heading = mm.heading, xm.pitch = mm.pitch
```

#### 64. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1537-L1548` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L498-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L498-L500) · [Before (L1537-L1548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1537-L1548)

```diff
-     function bm(mm) {
-       const Hm = hm(mm);
-       return null === Hm ? {
-         ...Fm(mm.kind),
-         sku: mm.sku
-       } : {
-         sku: mm.sku,
-         name: Hm.name,
-         description: Hm.description,
-         icon: Hm.icon,
-         price: String(Hm.price)
-       }
+     function Ym(mm, xm) {
+       const Qm = xm - mm;
+       return Qm - Om * Math.floor((Qm + Math.PI) / Om)
```

#### 65. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1552` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L504-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L504-L506) · [Before (L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1552)

```diff
-       return mm.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, dm.z).replace(/_+$/, "")
+       if (!Number.isFinite(mm)) return mm;
+       const xm = mm - Om * Math.floor(mm / Om);
+       return xm < Om ? xm : 0
```

#### 66. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1555-L1557` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L509-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L509-L510) · [Before (L1555-L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1555-L1557)

```diff
-     function km(mm) {
-       const Hm = mm.replace(/\s/g, "");
-       return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(Hm) ? Number(Hm.replace(/[,.']/g, "")) : NaN
+     function Km(mm, xm) {
+       return mm + Ym(mm, xm)
```

#### 67. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1561-L1566` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L514) · [Before (L1561-L1566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1561-L1566)

```diff
-       return {
-         name: mm.name.trim(),
-         description: mm.description.trim(),
-         icon: mm.icon,
-         price: km(mm.price)
-       }
+       return Math.max(-am, Math.min(am, mm))
```

#### 68. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1570-L1578` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L518-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L518-L519) · [Before (L1570-L1578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1570-L1578)

```diff
-       const Am = {};
-       null !== Um && ((0, dm.E)(Hm.sku) ? Um.some((mm => mm.sku === Hm.sku)) && (Am.sku = "creatorMonetise:skuTaken") : Am.sku = "" === Hm.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
-       const Dm = Hm.name.trim();
-       "" === Dm ? Am.name = "creatorMonetise:nameMissing" : Dm.length > dm.t && (Am.name = "creatorMonetise:nameTooLong"), Hm.description.trim().length > dm.h && (Am.description = "creatorMonetise:descriptionTooLong");
-       const {
-         min: Bm,
-         max: Pm
-       } = dm.v[mm], Lm = km(Hm.price);
-       return Lm >= Bm && Lm <= Pm || (Am.price = `creatorMonetise:priceRange_${mm}`), (0, xm.o)(Hm.icon) || (Am.icon = "creatorMonetise:iconMissing"), Am
+       const am = Math.cos(xm);
+       return Qm[0] = am * Math.sin(mm), Qm[1] = -Math.sin(xm), Qm[2] = am * Math.cos(mm), Qm
```

#### 69. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1581-L1583` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L522-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L522-L524) · [Before (L1581-L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1581-L1583)

```diff
-     function Im(mm, Hm) {
-       const Um = hm(mm);
-       return null !== Um && 0 === (0, Dm.f)(Um, Hm).length
+     function Fm(mm, xm, Qm, am) {
+       const Xm = Math.sqrt(mm * mm + Qm * Qm);
+       return Xm < nm && Math.abs(xm) < nm || (Xm >= nm && (am.heading = Math.atan2(mm, Qm)), am.pitch = ym(Math.atan2(-xm, Xm) + 0)), am
```

#### 70. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1587` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L528) · [Before (L1587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1587)

```diff
-       return null !== mm && Im(mm, Rm(Hm))
+       return Fm(mm[0], mm[1], mm[2], xm)
```

#### 71. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1590-L1629` → after: `L531-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L531-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L531-L532) · [Before (L1590-L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1590-L1629)

```diff
-     function sm(mm) {
-       switch (mm.outcome) {
-         case "conflict":
-           return "creatorMonetise:saveConflict";
-         case "limit":
-           return `creatorMonetise:limit_${mm.limit}`;
-         case "notAllowed":
-           return "creatorMonetise:saveNotAllowed";
-         case "failed":
-           return "creatorMonetise:saveFailed"
-       }
-       return console.warn("Unknown creator product write outcome", mm), "creatorMonetise:saveFailed"
-     }
- 
-     function pm(mm, Hm) {
-       if ("invalid" === mm.outcome) switch (mm.problem) {
- ... (24 more removed lines; see GitHub link above)
+     function Vm(mm, xm, Qm) {
+       return Fm(xm[0] - mm[0], xm[1] - mm[1], xm[2] - mm[2], Qm)
```

#### 72. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1632` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L535) · [Before (L1632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1632)

```diff
-   10420: (mm, Hm, Um) => {
+   43094: (mm, xm, Qm) => {
```

#### 73. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1634-L1635` → after: `L537-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L537-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L537-L540) · [Before (L1634-L1635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1634-L1635)

```diff
-       b: () => Am,
-       d: () => xm
+       e: () => em,
+       f: () => cm,
+       g: () => ym,
+       h: () => Km
```

#### 74. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1637` → after: `L542-L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L542-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L542-L547) · [Before (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1637)

```diff
-     var dm = Um(10429);
+     var am = Qm(42797);
+     const Xm = -10 * Math.PI / 180,
+       Om = 80 * Math.PI / 180,
+       nm = 10 * Math.PI / 180;
+     let gm = 0,
+       Ym = 0;
```

#### 75. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1639-L1640` → after: `L549-L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L549-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L549-L551) · [Before (L1639-L1640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1639-L1640)

```diff
-     function xm(mm, Hm) {
-       return mm.some((mm => mm.sku === Hm.sku)) ? mm.map((mm => mm.sku === Hm.sku ? Hm : mm)) : [...mm, Hm]
+     function cm(mm, xm, Qm) {
+       const Xm = Qm * am.f;
+       gm += mm * Xm, Ym += xm * Xm
```

#### 76. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1644` → after: `L555-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L555-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L555-L604) · [Before (L1644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1644)

```diff
-       return mm.reduce(((mm, Hm) => mm + Hm.products.filter(dm.g).length), 0)
+       mm.dragHeading = gm, mm.dragPitch = Ym, gm = 0, Ym = 0
+     }
+ 
+     function ym() {
+       gm = 0, Ym = 0
+     }
+     class em {
+       constructor() {
+         this.yaw = 0, this.pitch = 0, this.framePitch = 0
+       }
+       update(mm) {
+         var xm, Qm;
+         const Xm = null !== (xm = mm.dragHeading) && void 0 !== xm ? xm : 0,
+           Om = null !== (Qm = mm.dragPitch) && void 0 !== Qm ? Qm : 0;
+         if (this.framePitch = 0, !Number.isFinite(Xm) || !Number.isFinite(Om) || 0 === Xm && 0 === Om) return;
+         this.yaw = (0, am.v)(0, this.yaw + Xm);
+ ... (34 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1647` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L607) · [Before (L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1647)

```diff
-   10441: (mm, Hm, Um) => {
+   43091: (mm, xm, Qm) => {
```

#### 78. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1653` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L614-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L614-L615) · [Before (L1653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1653)

```diff
-       m: () => Im
+       m: () => ym,
+       q: () => Ym
```

#### 79. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1655-L1658` → after: `L617-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L617-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L617-L620) · [Before (L1655-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1655-L1658)

```diff
-     var dm = Um(10445),
-       xm = Um(10451),
-       Am = Um(10294);
-     const Dm = 120;
+     const am = [0, 0, 1, 1],
+       Xm = [.42, 0, 1, 1],
+       Om = [0, 0, .58, 1],
+       nm = [.42, 0, .58, 1];
```

#### 80. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1661` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L623) · [Before (L1661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1661)

```diff
-       return mm.replace(/-/g, " ")
+       return Math.min(1, Math.max(0, mm))
```

#### 81. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1664-L1665` → after: `L626-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L626-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L626-L629) · [Before (L1664-L1665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1664-L1665)

```diff
-     function Pm(mm) {
-       return Bm(mm.toLowerCase()).replace(/\s+/g, " ").trim()
+     function Ym(mm, xm, Qm) {
+       const am = 1 - Qm,
+         Xm = Qm * Qm;
+       return 3 * (am * am) * Qm * mm + 3 * am * Xm * xm + Xm * Qm
```

#### 82. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1668-L1678` → after: `L632-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L632-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L632-L634) · [Before (L1668-L1678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1668-L1678)

```diff
-     function Lm(mm, Hm) {
-       const Um = [
-         [],
-         [],
-         []
-       ];
-       for (const dm of mm) {
-         const mm = Bm(dm.toLowerCase()),
-           xm = mm.indexOf(Hm); - 1 !== xm && Um[mm === Hm ? 0 : 0 === xm || " " === mm[xm - 1] ? 1 : 2].push(dm)
-       }
-       return Um
+     function cm(mm, xm, Qm) {
+       const am = 1 - Qm;
+       return 3 * (am * am) * mm + 6 * am * Qm * (xm - mm) + 3 * (Qm * Qm) * (1 - xm)
```

#### 83. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1682-L1686` → after: `L638-L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L638-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L638-L651) · [Before (L1682-L1686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1682-L1686)

```diff
-       if ("" === Hm) {
-         const Hm = "items" === mm ? (0, dm.e)() : xm.g;
-         return {
-           shown: "items" === mm ? Hm.slice(0, Dm) : Hm,
-           total: Hm.length
+       const Qm = gm(mm);
+       if (0 === Qm || 1 === Qm) return Qm;
+       const am = gm(xm[0]),
+         Xm = xm[1],
+         Om = gm(xm[2]),
+         nm = xm[3];
+       if (am === Xm && Om === nm) return Qm;
+       let Km = Qm,
+         ym = !1;
+       for (let em = 0; em < 8; em++) {
+         const mm = Ym(am, Om, Km) - Qm;
+         if (Math.abs(mm) < 1e-6) {
+           ym = !0;
+           break
```

#### 84. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1689-L1699` → after: `L657-L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L657-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L657-L665) · [Before (L1689-L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1689-L1699)

```diff
-       const Um = Lm((0, dm.e)(), Hm),
-         Am = Lm(xm.g, Hm),
-         Bm = [];
-       let Pm = Dm;
-       for (let dm = 0; dm < Um.length; dm++) {
-         const mm = Um[dm].slice(0, Pm);
-         Pm -= mm.length, Bm.push(...Am[dm], ...mm)
-       }
-       return {
-         shown: Bm,
-         total: Um.flat().length + Am.flat().length
+       if (!ym) {
+         let mm = 0,
+           xm = 1;
+         Km = Qm;
+         for (let Xm = 0; Xm < 12; Xm++) {
+           const Xm = Ym(am, Om, Km);
+           if (Math.abs(Xm - Qm) < 1e-6) break;
+           Qm > Xm ? mm = Km : xm = Km, Km = (mm + xm) / 2
+         }
```

#### 85. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1704` → after: `L671-L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L671-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L671-L682) · [Before (L1704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1704)

```diff
-       return Pm(mm).split(" ").map((mm => mm.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
+       switch (mm) {
+         case "linear":
+           return am;
+         case "easeIn":
+           return Xm;
+         case "easeOut":
+           return Om;
+         case "easeInOut":
+           return nm;
+         default:
+           return mm
+       }
```

#### 86. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1706` → after: `L684-L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L684-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L684-L719) · [Before (L1706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1706)

```diff
-     const bm = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter",  … [truncated]
+   },
+   42641: (mm, xm, Qm) => {
+     const am = JSON.parse('{"classicGame":{"loseItemsIfLogOutTip":"You will lose your items if you log out when less than 80hp and hit by a player within the last 8 seconds.","protectLandWithProtectorsTip":"Protect your land and chests with protectors - craft them from diamonds", … [truncated]
+     (0, Qm(1469).c)(am)
+   },
+   13619: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Om,
+       d: () => Xm
+     });
+     let am = null;
+ 
+     function Xm() {
+       am = performance.now()
+     }
+ 
+ ... (20 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1709-L1712` → after: `L722-L723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L722-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L722-L723) · [Before (L1709-L1712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1709-L1712)

```diff
-       const Hm = new Map;
-       for (const Um of mm) {
-         const mm = hm(Um).join(" ");
-         Hm.has(mm) || Hm.set(mm, Um)
+       return Xm = mm, () => {
+         Xm === mm && (Xm = null)
```

#### 88. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1719-L1734` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L728) · [Before (L1719-L1734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1719-L1734)

```diff
-       return km ??= {
-         items: am((0, dm.e)()),
-         symbols: am(xm.g.filter((mm => bm.has(mm))))
-       }, km
-     }
- 
-     function lm(mm, Hm) {
-       for (let Um = mm.length; Um > 0; Um--)
-         for (let dm = mm.length - Um; dm >= 0; dm--) {
-           const xm = mm.slice(dm, dm + Um),
-             Dm = xm[Um - 1];
-           for (const mm of new Set([(0, Am.i)(Dm), Dm])) {
-             const Um = Hm.get([...xm.slice(0, -1), mm].join(" "));
-             if (void 0 !== Um) return Um
-           }
-         }
+       return null !== Xm
```

#### 89. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1737-L1743` → after: `L731-L736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L731-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L731-L736) · [Before (L1737-L1743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1737-L1743)

```diff
-     function Im(mm) {
-       var Hm, Um;
-       const {
-         items: dm,
-         symbols: xm
-       } = Rm(), Am = hm(mm);
-       return null !== (Hm = null !== (Um = lm(Am, dm)) && void 0 !== Um ? Um : lm(Am, xm)) && void 0 !== Hm ? Hm : null
+     function gm(mm, xm, Qm, Om) {
+       const nm = function(mm, xm) {
+         return "randomCannon" === mm || "randomFirecracker" === mm ? "explosion" : mm.startsWith("gun") ? /_shot_|^headshot/.test(xm) ? "combat" : null : mm.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(xm) ? "combat" : /^(chestOpen|chestClose|doorOpen|d … [truncated]
+       }(mm, xm);
+       if (null === nm || !Xm) return;
+       Qm * Qm + Om * Om >= am && Xm(nm, Math.PI / 2 - Math.atan2(Om, Qm))
```

#### 90. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1746` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L739) · [Before (L1746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1746)

```diff
-   10622: (mm, Hm, Um) => {
+   13691: (mm, xm, Qm) => {
```

#### 91. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1748-L1749` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L741-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L741-L742) · [Before (L1748-L1749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1748-L1749)

```diff
-       b: () => Lm,
-       f: () => Rm,
+       d: () => Xm,
+       g: () => nm,
```

#### 92. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1751-L1757` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L744) · [Before (L1751-L1757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1751-L1757)

```diff
-       j: () => hm,
-       n: () => Am,
-       p: () => Fm,
-       q: () => Bm,
-       r: () => Dm,
-       v: () => Pm,
-       y: () => am
+       k: () => Ym
```

#### 93. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1759` → after: `L746-L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L746-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L746-L748) · [Before (L1759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1759)

```diff
-     var dm = Um(10429);
+     var am = Qm(23);
+     const Xm = "touchSprintChanged";
+     let Om = !0;
```

#### 94. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1761-L1763` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L750-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L750-L751) · [Before (L1761-L1763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1761-L1763)

```diff
-     function xm(mm, Hm) {
-       const Um = [];
-       return "disabled" === mm.status ? Um.push(mm.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === mm.status || "pendingReview" === mm.status && !Hm) && Um.push(mm.status), null === mm.draft || null === mm.live || Hm ? Am(mm) && Um.push("changeRejected … [truncated]
+     function nm() {
+       return Om
```

#### 95. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1767` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L755) · [Before (L1767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1767)

```diff
-       return ("approved" === mm.status || "disabled" === mm.status) && null !== mm.rejectionReason
+       mm !== Om && (Om = mm, am.k.LK(Xm, mm))
```

#### 96. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1770-L1771` → after: `L758-L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L758-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L758-L759) · [Before (L1770-L1771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1770-L1771)

```diff
-     function Dm(mm) {
-       return null !== mm.rejectionReason
+     function Ym(mm, xm) {
+       return null !== mm && null !== xm && mm > xm
```

#### 97. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1775` → after: `L772-L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L772-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L772-L776) · [Before (L1775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1775)

```diff
-       return "disabled" === mm.status && !mm.disabledByDeveloper
+       let {
+         action: xm,
+         flags: Qm
+       } = mm;
+       return "mid-fire" === xm && 0 !== (Qm & am.c.AltLeftClick)
```

#### 98. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1779` → after: `L781-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L781-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L781-L783) · [Before (L1779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1779)

```diff
-       return "disabled" === mm.status && mm.disabledByDeveloper
+       return nm.add(mm), () => {
+         nm.delete(mm)
+       }
```

#### 99. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1782-L1783` → after: `L786-L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L786-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L786-L796) · [Before (L1782-L1783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1782-L1783)

```diff
-     function Lm(mm, Hm) {
-       return Hm ? Pm(mm) : Bm(mm)
+     function Ym(mm) {
+       const xm = Xm.e[255 & mm];
+       if (void 0 === xm) return;
+       const Qm = mm >>> 8 & 255,
+         Om = {
+           action: xm,
+           down: 0 !== (Qm & am.c.Down),
+           flags: Qm,
+           press: mm >>> 16
+         };
+       for (const am of nm) am(Om)
```

#### 100. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1787` → after: `L817-L819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L817-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L817-L819) · [Before (L1787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1787)

```diff
-       return "approved" === mm.status || Lm(mm, Hm) || Hm && Bm(mm)
+       if (cm = 0 !== mm || 0 !== xm, (0, nm.c)() && cm) return !1;
+       const Qm = (0, Om.q)(Xm.i.Joystick, 0, mm, xm, 0);
+       return Qm && (Km[0] = mm, Km[1] = xm), Qm
```

#### 101. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1790-L1791` → after: `L822-L823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L822-L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L822-L823) · [Before (L1790-L1791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1790-L1791)

```diff
-     function hm(mm) {
-       return (0, dm.g)(mm) || Fm(mm, !0)
+     function em() {
+       return cm
```

#### 102. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1794-L1797` → after: `L826-L832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L826-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L826-L832) · [Before (L1794-L1797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1794-L1797)

```diff
-       rejected: 0,
-       pendingReview: 1,
-       approved: 2,
-       disabled: 3
+       Action1: 1,
+       Action2: 2,
+       Action3: 3,
+       Attack: 4,
+       Use: 5,
+       Interact: 6,
+       Boost: 7
```

#### 103. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1801-L1807` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L836) · [Before (L1801-L1807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1801-L1807)

```diff
-       return [...mm].sort(((mm, Hm) => {
-         const Um = Dm(mm) ? 0 : 1,
-           xm = Dm(Hm) ? 0 : 1,
-           Am = (0, dm.g)(mm) ? 0 : 1,
-           Bm = (0, dm.g)(Hm) ? 0 : 1;
-         return Um - xm || bm[mm.status] - bm[Hm.status] || Am - Bm || (mm.sku < Hm.sku ? -1 : mm.sku > Hm.sku ? 1 : 0)
-       }))
+       return mm.classList.contains("TouchKeyHit") && Dm() ? null : mm.firstElementChild
```

#### 104. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1816-L1870` → after: `L839-L842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L839-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L839-L842) · [Before (L1816-L1870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1816-L1870)

```diff
-     function Rm(mm, Hm) {
-       return km.filter((Um => mm[Um] !== Hm[Um]))
-     }
-   },
-   10412: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       A: () => hm,
-       B: () => Lm,
-       D: () => Pm,
-       F: () => Qm,
-       I: () => qm,
-       M: () => Mm,
-       N: () => km,
-       e: () => Fm,
-       i: () => Km,
-       j: () => Nm,
- ... (39 more removed lines; see GitHub link above)
+     function Vm(mm) {
+       return mm.classList.contains("TouchKeyHit") && !mm.classList.contains("CanvasZone") ? {
+         whole: !Dm(),
+         keyBox: null
```

#### 105. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1872-L1881` → after: `L844-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L844-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L844-L845) · [Before (L1872-L1881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1872-L1881)

```diff
-         cursor: Hm,
-         schematicId: Um
-       }, {
-         retries: 2
-       });
-       if ("ok" !== dm.outcome) throw new Error(`Creator products on sale answered ${dm.outcome}`);
-       return {
-         items: dm.items,
-         gamesWithMore: dm.gamesWithMore,
-         cursor: dm.cursor
+         whole: !1,
+         keyBox: um(bm(mm))
```

#### 106. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1885-L1971` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L849-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L849-L850) · [Before (L1885-L1971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1885-L1971)

```diff
-     function km(mm) {
-       const {
-         userContext: Hm,
-         isUserContextUpdating: Um
-       } = (0, Am.e)();
-       return (0, Dm.g)((async () => {
-         const Um = await xm.d.makeSocialApiRequest("/social/creator-sales/summary", Hm, {
-           schematicId: mm
-         }, {
-           retries: 2
-         });
-         if ("ok" !== Um.outcome) throw new Error(`Creator sales summary answered ${Um.outcome}`);
-         return Um.summary
-       }), [Hm, mm], !Um, "Failed to load creator sales")
-     }
-     async function Rm(mm, Hm, Um) {
- ... (71 more removed lines; see GitHub link above)
+     function Dm() {
+       return document.documentElement.classList.contains(gm.p)
```

#### 107. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1975-L2021` → after: `L854-L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L854-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L854-L856) · [Before (L1975-L2021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L1975-L2021)

```diff
-       const {
-         userContext: Hm,
-         isUserContextUpdating: Um
-       } = (0, Am.e)(), [xm, Pm] = (0, Dm.j)((async () => await Km(Hm, mm)), [Hm, mm], !Um, "Failed to load creator products", {
-         keepOnReload: Hm => Hm.schematicId === mm
-       });
-       return {
-         state: xm,
-         onProduct: (0, dm.useCallback)((mm => {
-           Pm((Hm => ({
-             ...Hm,
-             products: (0, Bm.d)(Hm.products, mm)
-           })))
-         }), [Pm]),
-         onDeleted: (0, dm.useCallback)((mm => {
-           Pm((Hm => {
- ... (31 more removed lines; see GitHub link above)
+       return !(mm instanceof HTMLElement) || mm.offsetWidth <= 0 || mm.offsetHeight <= 0 ? null : {
+         width: mm.offsetWidth,
+         height: mm.offsetHeight
```

#### 108. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2032-L2044` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L861-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L861-L862) · [Before (L2032-L2044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2032-L2044)

```diff
-       const Um = new Date(Hm).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
-       return (0, dm.h)(mm, "creatorPayout:salesTitle", Hm, {
-         day: "numeric",
-         month: "short",
-         year: Um,
-         hour: "2-digit",
-         minute: "2-digit"
-       })
-     }
-   },
-   10646: (mm, Hm, Um) => {
-     function dm(mm, Hm, Um, dm) {
-       return Um && dm ? mm("creatorPayout:buyerYou") : null !== Hm && void 0 !== Hm ? Hm : mm("creatorPayout:buyerDeleted")
+       const Qm = mm => Math.min(65535, Math.round(4 * mm));
+       return (Qm(mm) | Qm(xm) << 16) >>> 0
```

#### 109. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2073-L2078` → after: `L866-L869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L866-L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L866-L869) · [Before (L2073-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2073-L2078)

```diff
-       let Hm = Am[mm];
-       const Um = mm.split(" ");
-       if (Um.splice(Um.length - 2, 2), Um.length > 0) {
-         const mm = Um.join(" "),
-           dm = xm[mm];
-         dm && (Hm = dm)
+       return {
+         x: mm.left + mm.width / 2,
+         y: mm.top + mm.height / 2,
+         radius: Math.min(mm.width, mm.height) / 2
```

#### 110. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2082-L2109` → after: `L872-L874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L872-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L872-L874) · [Before (L2082-L2109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2082-L2109)

```diff
-     Um.d(Hm, {
-       d: () => Am,
-       g: () => dm
-     });
-     const xm = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
- ... (12 more removed lines; see GitHub link above)
+     const Jm = new class {
+       constructor(mm) {
+         this.write = mm, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
```

#### 111. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2111-L2232` → after: `L876-L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L876-L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L876-L908) · [Before (L2111-L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2111-L2232)

```diff
-   },
-   10612: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm
-     });
-     const dm = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
- ... (106 more removed lines; see GitHub link above)
+       set(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         xm ? this.elements.set(mm, {
+           element: xm,
+           hidden: Qm
+         }) : this.elements.delete(mm), this.measureOne(mm)
+       }
+       measure() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           left: this.canvasLeft,
+           top: this.canvasTop
+         };
+         this.canvasLeft = mm.left, this.canvasTop = mm.top;
+         for (const xm of this.elements.keys()) this.measureOne(xm)
+       }
+       hitZone(mm, xm) {
+ ... (17 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2234-L2243` → after: `L910-L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L910-L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L910-L930) · [Before (L2234-L2243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2234-L2243)

```diff
-       },
-       "skyblock:forged:gold-moonstone-gold": {
-         name: "Midas Moon",
-         lore: "Mobs it fells seem to rattle with coins.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .92,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2,
-           bossBane: .6
+         return Qm
+       }
+       measureOne(mm) {
+         const xm = this.shown(mm);
+         if (!xm) return void this.write(Xm.i.TouchZone, mm, 0, 0, 0);
+         const {
+           rect: Qm,
+           element: am
+         } = xm, Om = tm(Qm);
+         this.write(Xm.i.TouchZone, mm, Om.x - this.canvasLeft, Om.y - this.canvasTop, Pm(Qm.width, Qm.height));
+         const nm = um(bm(am));
+         this.write(Xm.i.TouchZone, 256 | mm, 0, 0, nm ? Pm(nm.width, nm.height) : 0)
+       }
+       shown(mm) {
+         const xm = this.elements.get(mm),
+           Qm = am.e.get("worldPanelHud");
+ ... (5 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2274` → after: `L933-L936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L933-L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L933-L936) · [Before (L2274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2274)

```diff
-     }
+     }(Om.q);
+     (0, Ym.n)(gm.g, (() => {
+       Jm.measure()
+     }))
```

#### 114. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2276` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L938) · [Before (L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2276)

```diff
-   10445: (mm, Hm, Um) => {
+   39737: (mm, xm, Qm) => {
```

#### 115. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2280-L2282` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L944) · [Before (L2280-L2282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2280-L2282)

```diff
-       k: () => km,
-       m: () => hm,
-       o: () => bm
+       l: () => Ym
```

#### 116. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2284-L2290` → after: `L946-L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L946-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L946-L1021) · [Before (L2284-L2290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2284-L2290)

```diff
-     var dm = Um(10451),
-       xm = Um(10461),
-       Am = Um(10457),
-       Dm = Um(135);
-     const Bm = new Set(["Air", "Unloaded", "temp"]),
-       Pm = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
-       Lm = new Set(dm.g);
+     var am = Qm(135);
+     const Xm = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
+       Om = {
+         Damage: {
+           translationKey: "enchantments:damageDescription"
+         },
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
+         },
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
+         },
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
+         },
+         Health: {
+ ... (60 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2294` → after: `L1025-L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1025-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L1025-L1027) · [Before (L2294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2294)

```diff
-       return !Bm.has(mm) && !Pm.test(mm) && (null === (Hm = (0, Dm.c)(xm.e, mm)) || void 0 === Hm ? void 0 : Hm.name) === mm
+       return null !== (xm = Om[mm]) && void 0 !== xm ? xm : {
+         translationKey: ""
+       }
```

#### 118. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2298` → after: `L1083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L1083) · [Before (L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2298)

```diff
-       return Lm.has(mm)
+       return Xm.includes(mm)
```

#### 119. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2302` → after: `L1087-L1088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1087-L1088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L1087-L1088) · [Before (L2302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2302)

```diff
-       return Fm(mm) || hm(mm)
+       var xm;
+       return !0 === (null === mm || void 0 === mm || null === (xm = mm.customAttributes) || void 0 === xm ? void 0 : xm.cannotEnchant)
```

#### 120. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2307` → after: `L1092-L1118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1092-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L1092-L1118) · [Before (L2307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2307)

```diff
-       return am.includes(mm)
+       const xm = Math.sin(mm / 80),
+         Qm = mm => {
+           if (mm <= 0) return 0;
+           if (mm > 1) return 1;
+           let xm = 0;
+           const Qm = [1, 7, 21, 35, 35, 21, 7, 1];
+           for (let am = 0; am < Qm.length; am++) {
+             xm += (am % 2 === 0 ? 1 : -1) * Qm[am] * Math.pow(mm, 2 + am) / (2 + am)
+           }
+           return 72 * xm
+         },
+         am = .3 - .78 * xm,
+         Xm = .5 - .78 * xm,
+         Om = .6 - .7 * xm,
+         nm = .8 - .6 * xm;
+       let gm = Qm(am),
+ ... (11 more added lines; see GitHub link above)
```

#### 121. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2311-L2312` → after: `L1121-L1144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1121-L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L1121-L1144) · [Before (L2311-L2312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2311-L2312)

```diff
-     function lm() {
-       return null === Rm && (xm.d.finish(), Rm = Object.keys(xm.e).filter(Fm).sort(((mm, Hm) => Number(void 0 === xm.e[mm].type) - Number(void 0 === xm.e[Hm].type)))), Rm
+     function ym(mm) {
+       const {
+         commonProb: xm,
+         uncommonProb: Qm,
+         rareProb: am,
+         epicProb: Xm,
+         legendaryProb: Om
+       } = Km(mm);
+       return [{
+         item: "Tier 1",
+         weight: xm
+       }, {
+         item: "Tier 2",
+         weight: Qm
+       }, {
+         item: "Tier 3",
+ ... (8 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2315-L2317` → after: `L1147-L1155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1147-L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L1147-L1155) · [Before (L2315-L2317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2315-L2317)

```diff
-     function Im(mm) {
-       var Hm, Um;
-       return ("GrayscaleArmour" === (null === (Hm = (0, Dm.c)(xm.e, mm)) || void 0 === Hm ? void 0 : Hm.type) || Object.hasOwn(Am.d, mm)) && null !== (Um = (0, Am.g)(mm)) && void 0 !== Um ? Um : null
+     function em(mm, xm) {
+       const {
+         min: Qm,
+         max: Xm
+       } = gm[mm][xm], Om = am.c.sampleUniformIntDistribution(Qm, Xm, "includeMax");
+       return {
+         ...Km(Om),
+         level: Om
+       }
```

#### 123. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2320` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L1158) · [Before (L2320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2320)

```diff
-   10429: (mm, Hm, Um) => {
+   43041: (mm, xm, Qm) => {
```

#### 124. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2328-L2329` → after: `L1163-L1164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1163-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L1163-L1164) · [Before (L2328-L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2328-L2329)

```diff
-       i: () => hm,
-       l: () => Lm,
+       k: () => Om,
+       o: () => cm,
```

#### 125. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2331-L2381` → after: `L1166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L1166) · [Before (L2331-L2381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2331-L2381)

```diff
-       t: () => Dm,
-       v: () => Pm,
-       z: () => dm
-     });
-     const dm = 32,
-       xm = new RegExp(`^[a-z0-9_]{1,${dm}}$`);
- 
-     function Am(mm) {
-       return "string" === typeof mm && xm.test(mm)
-     }
-     const Dm = 40,
-       Bm = 200,
-       Pm = {
-         product: {
-           min: 250,
-           max: 1e4
- ... (35 more removed lines; see GitHub link above)
+       q: () => gm
```

#### 126. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2383-L2385` → after: `L1168-L1189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1168-L1189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/128.js#L1168-L1189) · [Before (L2383-L2385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/128.js#L2383-L2385)

```diff
-     var dm = Um(10508);
-     const xm = "Air",
-       Am = new dm.h(xm, 0, "", (0, dm.t)(""))
+     let am = function(mm) {
+         return mm[mm.DEFAULT = 0] = "DEFAULT", mm[mm.BOAT = 1] = "BOAT", mm[mm.GLIDER = 2] = "GLIDER", mm[mm.BALLOON = 3] = "BALLOON", mm[mm.SLEEPING = 4] = "SLEEPING", mm[mm.RIDING_MOB = 5] = "RIDING_MOB", mm[mm.CAR = 6] = "CAR", mm[mm.HOVERCRAFT = 7] = "HOVERCRAFT", mm
+       }({}),
+       Xm = function(mm) {
+         return mm[mm.WOOD = 0] = "WOOD", mm[mm.OBSIDIAN = 1] = "OBSIDIAN", mm[mm.SPEED = 2] = "SPEED", mm
+       }({}),
+       Om = function(mm) {
+         return mm[mm.WOOD = 0] = "WOOD", mm[mm.IRON = 1] = "IRON", mm[mm.GOLD = 2] = "GOLD", mm[mm.DIAMOND = 3] = "DIAMOND", mm
+       }({}),
+       nm = function(mm) {
+         return mm[mm.YELLOW = 0] = "YELLOW", mm[mm.WHITE = 1] = "WHITE", mm[mm.RED = 2] = "RED", mm[mm.PURPLE = 3] = "PURPLE", mm[mm.PINK = 4] = "PINK", mm[mm.ORANGE = 5] = "ORANGE", mm[mm.MAGENTA = 6] = "MAGENTA", mm[mm.LIME = 7] = "LIME", mm[mm.LIGHT_GRAY = 8] = "LIGHT_GRAY", m … [truncated]
+       }({}),
+       gm = function(mm) {
+         return mm[mm.ROTATION_1 = 0] = "ROTATION_1", mm[mm.ROTATION_2 = 1] = "ROTATION_2", mm[mm.ROTATION_3 = 2] = "ROTATION_3", mm[mm.ROTATION_4 = 3] = "ROTATION_4", mm
+       }({}),
+       Ym = function(mm) {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (146 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [129, 712];
+ export const ids = [129];
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L4)

```diff
-   55703: (mm, Hm, Um) => {
+   10361: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L6) · [Before (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L6-L12)

```diff
-       c: () => am,
-       f: () => bm,
-       i: () => hm,
-       j: () => Lm,
-       l: () => Dm,
-       n: () => Fm,
-       p: () => Bm
+       b: () => em
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L14-L34` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L8-L16) · [Before (L14-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L14-L34)

```diff
-     var dm = Um(50),
-       xm = Um(55668),
-       Am = Um(55678);
-     const Dm = new class {
-       constructor() {
-         this.status = null, this.listeners = new Set, this.statusRequest = new xm.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (mm => {
-           this.setStatus(mm)
-         }), (() => {
-           this.setStatus(null)
-         })), this.getStatus = () => this.status, this.subscribe = mm => (this.listeners.add(mm), () => {
-           this.listeners.delete(mm)
-         })
-       }
-       setStatus(mm) {
-         this.status = mm;
-         for (const Hm of this.listeners) Hm()
- ... (5 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(1469),
+       Om = Qm(1949),
+       nm = Qm(1807),
+       gm = Qm(1934),
+       Ym = Qm(8695),
+       cm = Qm(1394),
+       Km = Qm(7984),
+       ym = Qm(1375);
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L36-L40` → after: `L18-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L18-L118) · [Before (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L36-L40)

```diff
-     function Bm() {
-       const [mm, Hm] = (0, dm.useState)(Dm.getStatus);
-       return (0, dm.useEffect)((() => (Hm(Dm.getStatus()), Dm.subscribe((() => {
-         Hm(Dm.getStatus())
-       })))), []), mm
+     function em(mm) {
+       let {
+         close: xm,
+         mode: Qm
+       } = mm;
+       const {
+         t: em,
+         selectedLanguage: Fm
+       } = (0, Xm.A)(), {
+         userContext: bm
+       } = (0, cm.d)(), [Vm, Dm] = (0, am.useState)(null), [um, Pm] = (0, am.useState)(0), [tm, Jm] = (0, am.useState)(null), [Am, Zm] = (0, am.useState)(!1), [km, om] = (0, am.useState)(null), Sm = "ok" === (null === Vm || void 0 === Vm ? void 0 : Vm.outcome) ? Vm.agreement.versi … [truncated]
+         Jm(Sm)
+       }), [Sm]), sm = () => {
+         Pm((mm => mm + 1))
+       }, Gm = "refused" === (null === km || void 0 === km ? void 0 : km.kind) ? "ok" === (null === Vm || void 0 === Vm ? void 0 : Vm.outcome) && (Vm.agreement.version === km.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : km && "creatorMonetise:a … [truncated]
+       (0, am.useEffect)((() => {
+ ... (85 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L43-L45` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L130-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L130-L135) · [Before (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L43-L45)

```diff
-     function Pm(mm, Hm) {
-       const Um = (0, Am.T)(mm.resetsAt, Hm);
-       return null === Um ? "" : ` ${Um}.`
+     function nm(mm, xm, Qm) {
+       return "deletionPending" === Qm.reason ? mm("creatorMonetise:heldDeletionPending") : null === Qm.until ? mm("creatorMonetise:heldBanned") : mm("creatorMonetise:heldBannedUntil", {
+         date: (0, am.f)(xm, "creatorMonetise:heldBannedUntil", Qm.until, {
+           dateStyle: "medium"
+         })
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L49-L61` → after: `L139-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L139-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L139-L154) · [Before (L49-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L49-L61)

```diff
-       var Hm;
-       let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       switch (mm.availability) {
-         case "guest":
-           return "Sign in and play for a week to use Bot.xd.";
-         case "tooNew":
-           return `Bot.xd unlocks in ${(0,Am.i)((null!==(Hm=mm.availableFrom)&&void 0!==Hm?Hm:Um)-Um)}.`;
-         case "noUsageLeft":
-           return `You've used this week's Bot.xd usage.${Pm(mm,Um)}`;
-         case "ok":
-         case "unavailable":
-           return null
-       }
+       let {
+         status: xm
+       } = mm;
+       const {
+         t: Qm,
+         selectedLanguage: gm
+       } = (0, am.A)();
+       return null === xm.revokedAt && null !== xm.hold ? (0, Om.jsx)("div", {
+         className: "StudioPageMessage",
+         children: nm(Qm, gm.code, xm.hold)
+       }) : (null === xm.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", xm.dbId), (0, Om.jsx)("div", {
+         className: "StudioPageMessage",
+         children: (0, Om.jsx)(Xm.e, {
+           translationKey: "creatorMonetise:revokedLine"
+         })
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L65-L77` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L207-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L207-L210) · [Before (L65-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L65-L77)

```diff
-       var Hm;
-       let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       switch (mm.availability) {
-         case "guest":
-           return !0;
-         case "tooNew":
-           return (null !== (Hm = mm.availableFrom) && void 0 !== Hm ? Hm : 0) > Um;
-         case "noUsageLeft":
-           return mm.resetsAt > Um;
-         case "ok":
-         case "unavailable":
-           return !1
-       }
+       let {
+         kind: xm
+       } = mm;
+       return "product" === xm ? (0, Xm.jsx)(am.l, {}) : (0, Xm.jsx)(am.g, {})
```

#### 9. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L81` → after: `L214-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L214-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L214-L223) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L81)

```diff
-       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${Pm(mm,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
+       let {
+         kind: xm,
+         price: Qm
+       } = mm;
+       return (0, Xm.jsxs)("span", {
+         className: "CreatorProductPrice",
+         children: [(0, Xm.jsx)(Om, {
+           kind: xm
+         }), Qm.toLocaleString()]
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L84-L85` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L251-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L251-L255) · [Before (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L84-L85)

```diff
-     function bm(mm) {
-       return "guest" === (null === mm || void 0 === mm ? void 0 : mm.availability) ? "Log in to use Bot.xd." : null
+     function km(mm, xm) {
+       const Qm = Math.floor((Date.now() - xm) / em.e);
+       return Qm < 1 ? mm("creatorMonetise:memberJoinedToday") : mm(1 === Qm ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
+         count: Qm
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L89-L91` → after: `L295-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L295-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L295-L340) · [Before (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L89-L91)

```diff
-       var Hm, Um;
-       const dm = null === mm ? "" : null !== (Hm = Lm(mm)) && void 0 !== Hm ? Hm : "ok" === mm.availability ? (0, Am.B)(mm) : "";
-       return null !== (Um = bm(mm)) && void 0 !== Um ? Um : `Bloxd's own AI. ${dm}`.trim()
+       let {
+         close: xm,
+         membershipName: Qm,
+         isOwn: am,
+         firstLoad: Xm,
+         load: nm
+       } = mm;
+       const {
+         t: Ym
+       } = (0, gm.A)(), [cm, ym] = (0, Om.useState)(0), em = (0, Pm.f)((() => 0 === cm ? Xm : nm()), [cm], !0, "Failed to load a membership's members"), Fm = "loaded" === em.status && em.data.length > 0 ? em.data : null;
+       return (0, Zm.jsxs)(Vm.i, {
+         close: xm,
+         className: "CreatorMembersPopup",
+         title: "creatorMonetise:membersTitle",
+         textOpts: {
+           title: {
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L150` → after: `L344-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L344-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L344-L378) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L150)

```diff
-       return mm > 36e5
+       var xm, Qm;
+       let {
+         product: am,
+         label: Xm,
+         isOwn: nm
+       } = mm;
+       const {
+         userContext: gm
+       } = (0, ym.d)(), [Ym, cm] = (0, Om.useState)(null), {
+         schematicId: Km,
+         sku: em
+       } = am, bm = (0, Om.useCallback)((() => (0, Jm.p)(gm, Km, em)), [gm, Km, em]), Vm = (0, Om.useCallback)((() => {
+         cm(null)
+       }), []);
+       return (0, Zm.jsxs)(Zm.Fragment, {
+         children: [(0, Zm.jsx)("button", {
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L153-L156` → after: `L387-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L387-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L387-L413) · [Before (L153-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L153-L156)

```diff
-     function Dm(mm, Hm) {
-       var Um;
-       const dm = null === (Um = mm.headers.get(Hm)) || void 0 === Um ? void 0 : Um.trim();
-       return void 0 !== dm && /^\d+$/.test(dm) ? Number(dm) : null
+     function Um(mm) {
+       let {
+         product: xm,
+         write: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, gm.A)(), {
+         userContext: Xm
+       } = (0, ym.d)(), {
+         busy: Om,
+         asking: nm,
+         act: cm,
+         ask: em
+       } = Qm;
+       return (0, Zm.jsxs)(Km.V, {
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L160-L162` → after: `L417-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L417-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L417-L439) · [Before (L160-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L160-L162)

```diff
-       var Hm;
-       const Um = null !== (Hm = Dm(mm, "retry-after")) && void 0 !== Hm ? Hm : Dm(mm, "ratelimit-reset");
-       return null === Um ? null : 1e3 * Um
+       let {
+         product: xm,
+         draft: Qm,
+         write: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, gm.A)(), {
+         userContext: Om
+       } = (0, ym.d)(), {
+         busy: nm,
+         asking: cm,
+         act: em
+       } = am;
+       return (0, Zm.jsxs)(Km._, {
+         disabled: nm || cm,
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L165-L166` → after: `L442-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L442-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L442-L471) · [Before (L165-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L165-L166)

```diff
-     function Pm(mm, Hm) {
-       return `${function(mm){var Hm;if("string"===typeof mm)return mm;if(429!==mm.status)return`http-${mm.status}`;if(Am(null!==(Hm=Bm(mm))&&void 0!==Hm?Hm:0))return"yearly-limit";const Um=Dm(mm,"retry-after");return null===Um?"busy":`busy-ra${Um}`}(Hm)}__${mm.replace(/[^A-Za-z0- … [truncated]
+     function wm(mm) {
+       let {
+         product: xm,
+         write: Qm,
+         onEdit: am
+       } = mm;
+       const {
+         t: Om
+       } = (0, gm.A)(), cm = (0, hm.p)(), ym = "rejected" === xm.status ? xm.draft : null;
+       return (0, Zm.jsxs)("div", {
+         className: Xm()("CreatorProductRowOwner", {
+           CreatorProductRowOwnerRejected: null !== ym
+         }),
+         children: [(0, nm.c)(xm) && (0, Zm.jsx)(Um, {
+           product: xm,
+           write: Qm
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L168-L188` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L473) · [Before (L168-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L168-L188)

```diff
-     new class {
-       constructor(mm) {
-         this.loadReporter = mm, this.reportedCodes = new Set
-       }
-       report(mm, Hm) {
-         const Um = Pm(mm, Hm);
-         "undefined" === typeof window || this.reportedCodes.has(Um) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(Um), this.loadReporter().then((Hm => {
-           let {
-             reportCappedWasmFailure: dm
-           } = Hm;
-           dm("ai_helper_failed", `World Code AI: ${mm} failed`, Um)
-         })).catch((mm => {
-           console.error("World Code AI: couldn't report a failure", mm)
-         })))
-       }
-     }((() => Um.e(304).then((() => Um(42327)))));
- ... (5 more removed lines; see GitHub link above)
+     var Im = Qm(10607);
```

#### 17. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L192-L200` → after: `L477-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L477-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L477-L498) · [Before (L192-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L192-L200)

```diff
-       return {
-         format: null !== (Hm = mm.callFormat) && void 0 !== Hm ? Hm : "simple",
-         nativeTools: !0 === mm.nativeTools
-       }
-     }
-     class Rm extends Error {
-       constructor(mm, Hm) {
-         super(`World Code AI ${mm}`), this.reason = mm, this.why = Hm
-       }
+       let {
+         listing: Qm,
+         sku: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, gm.A)();
+       return (0, Zm.jsxs)("div", {
+         className: "CreatorProductRowText",
+         children: [(0, Zm.jsx)("div", {
+           className: "CreatorProductRowName",
+           children: null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : am
+         }), null !== Qm && "" !== Qm.description && (0, Zm.jsx)("div", {
+           className: "CreatorProductRowDescription",
+           children: Qm.description
+         }), (0, Zm.jsx)("div", {
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L205-L217` → after: `L512-L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L512-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L512-L529) · [Before (L205-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L205-L217)

```diff
-         case "busy":
-           return "Bot.xd is busy right now.";
-         case "tooLarge":
-         case "failed":
-           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
-         case "timeout":
-           return "Bot.xd was thinking for too long and timed out.";
-         case "turnedAway":
-           return "Bot.xd was unable to answer.";
-         case "unavailable":
-           return "Bot.xd (free) can't answer for now.";
-         case "checkUnavailable":
-           return "The safety check isn't available right now."
+         case "name":
+           return (0, Zm.jsx)(Zm.Fragment, {
+             children: am.name
+           });
+         case "description":
+           return (0, Zm.jsx)(Zm.Fragment, {
+             children: "" === am.description ? Om("creatorMonetise:devNoDescription") : am.description
+           });
+         case "icon":
+           return (0, Zm.jsx)(dm.e, {
+             name: am.icon,
+             assets: Xm
+           });
+         case "price":
+           return (0, Zm.jsx)(tm.e, {
+             kind: Qm,
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L221-L227` → after: `L533-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L533-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L533-L557) · [Before (L221-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L221-L227)

```diff
-     function Im(mm, Hm) {
-       var Um, dm, xm, Am, Dm;
-       const Bm = mm[null !== (Um = Hm.index) && void 0 !== Um ? Um : 0] ??= {
-         name: "",
-         args: ""
-       };
-       Bm.name += null !== (dm = null === (xm = Hm.function) || void 0 === xm ? void 0 : xm.name) && void 0 !== dm ? dm : "", Bm.args += null !== (Am = null === (Dm = Hm.function) || void 0 === Dm ? void 0 : Dm.arguments) && void 0 !== Am ? Am : ""
+     function pm(mm) {
+       let {
+         kind: xm,
+         live: Qm,
+         draft: am,
+         assets: Xm
+       } = mm;
+       const {
+         t: nm
+       } = (0, gm.A)();
+       return (0, Zm.jsx)("dl", {
+         className: "CreatorProductDevChange",
+         children: (0, Im.g)(Qm, am).map((mm => (0, Zm.jsxs)(Om.Fragment, {
+           children: [(0, Zm.jsx)("dt", {
+             children: nm(`creatorMonetise:devNew_${mm}`)
+           }), (0, Zm.jsx)("dd", {
+ ... (9 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L231` → after: `L561-L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L561-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L561-L606) · [Before (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L231)

```diff
-       return "mcp" === mm ? "simple" : mm
+       let {
+         product: xm,
+         assets: Qm,
+         write: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, gm.A)(), {
+         userContext: Om
+       } = (0, ym.d)(), {
+         busy: cm,
+         asking: em,
+         act: Fm,
+         ask: bm
+       } = am;
+       return (0, nm.h)(xm) ? (0, Zm.jsxs)("div", {
+ ... (30 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L235-L236` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L610) · [Before (L235-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L235-L236)

```diff
-       let xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-       return pm(mm, Hm, Um, Nm(dm), xm).answer
+       return !xm || am || Qm && !mm.disabledByDeveloper ? Qm && (0, Im.e)(mm, !1) ? "owner" : null : "developer"
```

#### 22. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L239-L277` → after: `L613-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L613-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L613-L637) · [Before (L239-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L239-L277)

```diff
-     function pm(mm, Hm, Um, xm, Am) {
-       const Dm = Um.flatMap((mm => {
-         const Hm = (0, bm.h)(mm.name, mm.args);
-         return null === Hm ? [] : [(0, am.j)((0, dm.b)(xm), Hm.name, Hm.args)]
-       }));
-       let Bm = !1;
-       return 0 !== Dm.length || 0 !== (0, bm.l)(mm, xm).length || mm.includes("```") || (Dm.push(...Am ? [] : (0, bm.c)(Hm, xm, Lm.r)), Bm = Dm.length > 0), {
-         answer: [mm, ...Dm].join("\n\n").trim(),
-         hasCallsFromReasoning: Bm
-       }
-     }
-     async function Mm(mm, Hm) {
-       const Um = mm.getReader(),
-         dm = new TextDecoder;
-       let xm = "";
-       for (;;) {
- ... (23 more removed lines; see GitHub link above)
+     function im(mm) {
+       let {
+         product: xm,
+         seller: Qm,
+         write: am
+       } = mm;
+       const {
+         userContext: Xm
+       } = (0, ym.d)(), {
+         busy: Om,
+         asking: nm,
+         act: gm,
+         ask: Ym
+       } = am;
+       return null === Qm ? null : (0, Zm.jsx)(rm.b, {
+         product: xm,
+ ... (9 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L281-L288` → after: `L641-L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L641-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L641-L668) · [Before (L281-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L281-L288)

```diff
-       return mm.map((mm => ({
-         type: "function",
-         function: {
-           name: mm.name,
-           description: mm.description,
-           parameters: mm.inputSchema
-         }
-       })))
+       let {
+         product: xm,
+         count: Qm,
+         isOwn: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, gm.A)();
+       if (null === xm.live) return null;
+       if ("product" === xm.kind) return (0, Zm.jsx)(sm.g, {
+         schematicId: xm.schematicId,
+         sku: xm.sku,
+         name: xm.live.name,
+         count: Qm,
+         isOwn: am
+       });
+ ... (12 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L290-L294` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L670) · [Before (L290-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L290-L294)

```diff
- 
-     function Qm(mm, Hm, Um, dm, xm) {
-       var Am;
-       let Dm = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Bm = Hm;
+     const jm = (0, Om.memo)((function(mm) {
```

#### 25. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L296-L318` → after: `L672-L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L672-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L672-L755) · [Before (L296-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L296-L318)

```diff
-       mm.nativeTools && Dm && (Bm = null !== (Pm = function(mm) {
-         const Hm = mm.trimStart(),
-           Um = Fm.exec(Hm),
-           dm = hm.exec(Hm);
-         if (null === Um || null !== dm && dm.index < Um.index) return null;
-         const xm = Hm.slice(Um.index + Um[0].length);
-         return "" === xm.trim() ? null : xm
-       }(Bm)) && void 0 !== Pm ? Pm : Bm);
-       Bm = Bm.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
-       const Lm = pm(Bm, Um, dm, null !== (Am = mm.callFormat) && void 0 !== Am ? Am : "simple", xm);
-       return "" === Lm.answer ? null : {
-         model: mm.name,
-         answer: Lm.answer,
-         reasoning: Um,
-         isCutShort: xm,
-         hasCallsFromReasoning: Lm.hasCallsFromReasoning
- ... (7 more removed lines; see GitHub link above)
+       let {
+         product: Qm,
+         count: am,
+         assets: gm,
+         isDeveloper: Ym,
+         onEdit: Km,
+         onProduct: ym,
+         onDeleted: em,
+         inReviewQueue: Fm = !1
+       } = mm;
+       const bm = (0, hm.p)(),
+         Vm = function(mm, xm) {
+           const [Qm, am] = (0, Om.useState)(!1), [Xm, nm] = (0, Om.useState)(!1);
+           return {
+             busy: Qm,
+             asking: Xm,
+ ... (68 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L320` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L757) · [Before (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L320)

```diff
-   55662: (mm, Hm, Um) => {
+   10628: (mm, xm, Qm) => {
```

#### 27. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L322` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L759-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L759-L760) · [Before (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L322)

```diff
-       b: () => Fm
+       b: () => em,
+       e: () => Fm
```

#### 28. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L324-L330` → after: `L762-L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L762-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L762-L769) · [Before (L324-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L324-L330)

```diff
-     var dm = Um(55676),
-       xm = Um(55668);
-     const Am = 15e3,
-       Dm = dm.b;
-     let Bm = [],
-       Pm = 0,
-       Lm = null;
+     var am = Qm(1469),
+       Xm = Qm(1807),
+       Om = Qm(1934),
+       nm = Qm(1394),
+       gm = Qm(10637),
+       Ym = Qm(10607),
+       cm = Qm(10316),
+       Km = Qm(1375);
```

#### 29. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L332-L333` → after: `L771-L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L771-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L771-L788) · [Before (L332-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L332-L333)

```diff
-     function Fm() {
-       Pm += 1, hm()
+     function ym(mm) {
+       let {
+         product: xm,
+         disabled: Qm,
+         act: Xm
+       } = mm;
+       const {
+         t: Ym
+       } = (0, am.A)(), {
+         userContext: ym
+       } = (0, nm.d)(), em = (0, cm.p)();
+       return (0, Km.jsx)(Om.f, {
+         disabled: Qm || em,
+         onClick: em ? void 0 : () => {
+           Xm((0, gm.w)(ym, xm, !0))
+         },
+ ... (2 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L336-L353` → after: `L791-L823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L791-L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L791-L823) · [Before (L336-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L336-L353)

```diff
-     function hm() {
-       Lm ??= setTimeout((() => {
-         bm()
-       }), Am)
-     }
-     async function bm() {
-       null !== Lm && (clearTimeout(Lm), Lm = null);
-       const mm = Bm.slice(0, Dm);
-       Bm = Bm.slice(Dm), Bm.length > 0 && (Lm = setTimeout((() => {
-         bm()
-       }), Am));
-       const Hm = Pm;
-       if (Pm = 0, 0 !== mm.length || 0 !== Hm) try {
-         await (0, xm.postToGameServer)("/ai-helper/usage", {
-           calls: mm,
-           pastes: Hm
- ... (2 more removed lines; see GitHub link above)
+     function em(mm) {
+       let {
+         product: xm,
+         disabled: Qm,
+         asDeveloper: Xm,
+         askStop: cm,
+         act: em
+       } = mm;
+       const {
+         t: Fm
+       } = (0, am.A)(), {
+         userContext: bm
+       } = (0, nm.d)();
+       return (0, Ym.t)(xm, Xm) ? (0, Km.jsxs)("div", {
+         className: "CreatorProductSaleActions",
+         children: ["approved" === xm.status && (0, Km.jsx)(Om.V, {
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L355-L374` → after: `L825-L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L825-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L825-L858) · [Before (L355-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L355-L374)

```diff
-   },
-   55668: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       ServerBotStatusRequest: () => Am,
-       postToGameServer: () => xm
-     });
-     var dm = Um(17);
-     async function xm(mm, Hm, dm) {
-       const [{
-         clientSideServerUrls: xm
-       }, {
-         postJsonWithMetricsCookiesAndJsonResponse: Am
-       }, {
-         gameBridge: Dm
-       }] = await Promise.all([Promise.resolve().then((() => Um(1478))), Promise.resolve().then((() => Um(1385))), Promise.resolve().then((() => Um(2704)))]), Bm = Dm.latest("connectedGame").websocketUrl;
-       if (!Bm) throw new Error("AI Helper: not connected to a game server");
- ... (4 more removed lines; see GitHub link above)
+ 
+     function Fm(mm) {
+       let {
+         product: xm,
+         saving: Qm,
+         answer: am,
+         act: Om,
+         onKeep: Ym
+       } = mm;
+       const {
+         userContext: cm
+       } = (0, nm.d)(), {
+         confirmText: ym,
+         cancelText: em,
+         ...Fm
+       } = (0, gm.p)(xm, !1);
+ ... (18 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L399` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L862) · [Before (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L399)

```diff
-   55678: (mm, Hm, Um) => {
+   10648: (mm, xm, Qm) => {
```

#### 33. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L401-L419` → after: `L864-L865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L864-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L864-L865) · [Before (L401-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L401-L419)

```diff
-       B: () => nm,
-       F: () => Fm,
-       I: () => Pm,
-       L: () => tm,
-       P: () => Tm,
-       S: () => cm,
-       T: () => om,
-       X: () => Mm,
-       Z: () => Cm,
-       bb: () => lm,
-       db: () => Im,
-       e: () => km,
-       i: () => zm,
-       k: () => am,
-       m: () => um,
-       n: () => em,
- ... (3 more removed lines; see GitHub link above)
+       c: () => dm,
+       g: () => rm
```

#### 34. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L421-L438` → after: `L867-L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L867-L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L867-L893) · [Before (L421-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L421-L438)

```diff
-     var dm = Um(50),
-       xm = Um(151),
-       Am = Um(55681),
-       Dm = Um(5853),
-       Bm = Um(55668);
-     const Pm = "Super Bot.xd",
-       Lm = {
-         ovh: {
-           name: Pm,
-           temperature: .6,
-           nativeTools: !0,
-           callFormat: "qwenXml"
-         },
-         deepseek: {
-           name: Pm,
-           temperature: 1,
- ... (2 more removed lines; see GitHub link above)
+     Qm(10323);
+     var am = Qm(54),
+       Xm = Qm(1969),
+       Om = Qm(1469),
+       nm = Qm(1349),
+       gm = Qm.n(nm),
+       Ym = Qm(10392),
+       cm = Qm(1835),
+       Km = Qm(1949),
+       ym = Qm(1807),
+       em = Qm(4998),
+       Fm = Qm(1523),
+       bm = Qm(1934),
+       Vm = Qm(1394),
+       Dm = Qm(10141),
+       um = Qm(10612),
+ ... (11 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L440-L452` → after: `L895-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L895-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L895-L934) · [Before (L440-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L440-L452)

```diff
-         openai: {
-           name: Pm,
-           temperature: 1,
-           nativeTools: !0,
-           callFormat: "deepseek"
-         }
-       };
- 
-     function Fm(mm) {
-       return Lm[null !== mm && void 0 !== mm ? mm : "ovh"]
-     }
-     const hm = "bloxdAiHelperSuperBot",
-       bm = "bloxdAiHelperDeepSeekNotice";
+         isOwn: nm
+       } = mm;
+       const {
+         t: Ym,
+         selectedLanguage: cm
+       } = (0, Om.A)(), Km = (0, Jm.b)(Ym, Qm.buyerName, Qm.byCreator, nm);
+       return (0, Am.jsxs)(Fm.e, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: "CreatorPayoutLine",
+         children: [(0, Am.jsxs)("span", {
+           className: "CreatorPayoutLineText",
+           children: [(0, Am.jsx)("span", {
+             className: "CreatorPayoutLineTitle",
+             children: null !== xm && void 0 !== xm ? xm : Km
+ ... (24 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L455-L537` → after: `L937-L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L937-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L937-L1020) · [Before (L455-L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L455-L537)

```diff
-       if ("deepseek" !== mm) return !0;
-       try {
-         return "undefined" !== typeof window && "1" === window.localStorage.getItem(bm)
-       } catch {
-         return !1
-       }
-     }
- 
-     function km() {
-       try {
-         window.localStorage.setItem(bm, "1")
-       } catch {}
-     }
- 
-     function Rm() {
-       try {
- ... (67 more removed lines; see GitHub link above)
+       var xm;
+       let {
+         name: Qm,
+         isOwn: Xm,
+         getPage: nm,
+         close: gm
+       } = mm;
+       const {
+         t: em
+       } = (0, Om.A)(), {
+         isUserContextUpdating: Fm
+       } = (0, Vm.d)(), [um, Pm] = (0, am.useState)(0), [tm, Jm] = (0, Dm.g)((async () => await nm(null)), [nm, um], !Fm, "Failed to load a creator's sales"), [km, om] = (0, am.useState)(!1), [Sm, Tm] = (0, am.useState)(!1), rm = "loaded" === tm.status ? tm.data : null, dm = null  … [truncated]
+       return (0, Am.jsx)(ym.i, {
+         close: gm,
+         className: "CreatorSkuSalesPopup",
+         title: "creatorMonetise:salesOfTitle",
+ ... (68 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L539-L576` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1022) · [Before (L539-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L539-L576)

```diff
-       }
-       refresh(mm) {
-         return this.statusRequest.run(mm)
-       }
-       update(mm) {
-         this.state = {
-           ...this.state,
-           ...mm
-         };
-         try {
-           window.sessionStorage.setItem(hm, this.state.picked ? "1" : "0")
-         } catch {}
-         for (const Hm of this.listeners) Hm()
-       }
-     };
- 
- ... (22 more removed lines; see GitHub link above)
+       })
```

#### 38. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L586-L587` → after: `L1027-L1031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1027-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1027-L1031) · [Before (L586-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L586-L587)

```diff
-         canBuySuperRank: dm,
-         holdsSuperGems: xm
+         schematicId: xm,
+         sku: Qm,
+         name: Xm,
+         isOwn: Om,
+         close: nm
```

#### 39. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L589-L600` → after: `L1033-L1041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1033-L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1033-L1041) · [Before (L589-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L589-L600)

```diff
-       return (!1 !== dm || !0 === xm) && (null !== (Um = null === mm || void 0 === mm ? void 0 : mm.usagePointsPerGem) && void 0 !== Um ? Um : 0) > 0
-     }
- 
-     function Km(mm, Hm) {
-       return Mm(mm, Hm) && ("noUsageLeft" === mm.availability || "guest" === mm.availability || "tooNew" === mm.availability)
-     }
- 
-     function Qm(mm, Hm) {
-       return "ok" === mm.availability || Km(mm, {
-         ...Hm,
-         holdsSuperGems: !1 !== Hm.holdsSuperGems
-       }) || !1 !== Hm.canBuySuperRank && pm(mm)
+       const {
+         userContext: gm
+       } = (0, Vm.d)(), Ym = (0, am.useCallback)((mm => (0, Pm.A)(gm, xm, Qm, mm)), [gm, xm, Qm]);
+       return (0, Am.jsx)(km, {
+         name: Xm,
+         isOwn: Om,
+         getPage: Ym,
+         close: nm
+       })
```

#### 40. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L604` → after: `L1045-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1045-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1045-L1075) · [Before (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L604)

```diff
-       return Km(mm.status, mm) || !0 === mm.canBuySuperRank && pm(mm.status)
+       let {
+         schematicId: xm,
+         name: Qm,
+         onSold: Xm,
+         close: Om
+       } = mm;
+       const {
+         userContext: nm
+       } = (0, Vm.d)(), gm = (0, am.useCallback)((async mm => {
+         const Qm = await (0, Pm.j)(nm, xm, mm);
+         return null === mm && (Xm(Qm.sold), (0, um.e)(nm, xm, Qm.sold)), {
+           sales: Qm.sales.map((mm => {
+             var xm;
+             return {
+               ...mm,
+               title: null !== (xm = mm.productName) && void 0 !== xm ? xm : mm.sku
+ ... (15 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L608` → after: `L1079-L1103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1079-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1079-L1103) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L608)

```diff
-       return qm(mm) ? null : sm(mm.status)
+       let {
+         count: xm,
+         analyticsId: Qm,
+         renderPopup: nm
+       } = mm;
+       const {
+         t: gm
+       } = (0, Om.A)(), [Ym, cm] = (0, am.useState)(!1);
+       return (0, Am.jsxs)(Am.Fragment, {
+         children: [null !== xm && (0, Am.jsx)("button", {
+           type: "button",
+           className: "CreatorProductRowCount StudioMonetiseLink",
+           ...(0, Xm.getAnalyticsClickAttributes)({
+             id: Qm
+           }),
+           onClick: () => {
+ ... (9 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L612-L613` → after: `L1107-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1107-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1107-L1124) · [Before (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L612-L613)

```diff
-       const Hm = Km(mm.status, mm) ? null : sm(mm.status);
-       return null !== Hm && void 0 !== Hm ? Hm : `Bloxd's better AI. ${mm.status?nm(mm.status):""}`.trim()
+       let {
+         schematicId: xm,
+         sku: Qm,
+         name: am,
+         count: Xm,
+         isOwn: Om
+       } = mm;
+       return (0, Am.jsx)(Tm, {
+         count: Xm,
+         analyticsId: "studio_monetise.product_sales",
+         renderPopup: mm => (0, Am.jsx)(om, {
+           schematicId: xm,
+           sku: Qm,
+           name: am,
+           isOwn: Om,
+           close: mm
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L617` → after: `L1128-L1145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1128-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1128-L1145) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L617)

```diff
-       return null === mm.status || null === cm(mm) ? mm.picked ? "Try again to ask Super Bot.xd." : "Pick Super Bot.xd in the AI model menu, then try again." : mm.status.isSuper || "unavailable" === mm.status.availability ? "Use your own API key to keep going." : "Get Hyper Rank  … [truncated]
+       let {
+         schematicId: xm,
+         name: Qm,
+         count: Xm
+       } = mm;
+       const [Om, nm] = (0, am.useState)(Xm);
+       return (0, am.useEffect)((() => {
+         nm(Xm)
+       }), [Xm]), (0, Am.jsx)(Tm, {
+         count: Om,
+         analyticsId: "studio_monetise.game_sales",
+         renderPopup: mm => (0, Am.jsx)(Sm, {
+           schematicId: xm,
+           name: Qm,
+           onSold: nm,
+           close: mm
+ ... (2 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L621` → after: `L1163-L1176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1163-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1163-L1176) · [Before (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L621)

```diff
-       return mm.picked && null === cm(mm)
+       let {
+         product: xm,
+         inReviewQueue: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, Om.A)();
+       return (0, cm.jsx)("span", {
+         className: "CreatorProductBadges",
+         children: (0, nm.j)(xm, Qm).map((mm => (0, cm.jsx)("span", {
+           className: Xm()("CreatorProductBadge", `CreatorProductBadge_${mm}`),
+           children: am(`creatorMonetise:badge_${mm}`)
+         }, mm)))
+       })
```

#### 45. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L625` → after: `L1180-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1180-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1180-L1191) · [Before (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L625)

```diff
-       return mm.picked && qm(mm)
+       let {
+         product: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Om.A)();
+       return null === xm.rejectionReason ? null : (0, cm.jsx)("div", {
+         className: "CreatorProductRejection",
+         children: "" === xm.rejectionReason ? Qm("creatorMonetise:rejectedNoReason") : Qm("creatorMonetise:rejectedBecause", {
+           reason: xm.rejectionReason
+         })
+       })
```
